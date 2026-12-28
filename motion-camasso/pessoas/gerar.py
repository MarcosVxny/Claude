"""Gera tecnico.glb e cliente.glb a partir da biblioteca MakeHuman (malha, peles, cabelos e roupas CC0).

uso: python3 gerar.py <pasta makehuman/data do repositório atual> <pasta data do pacote makehuman-data 1.1.1> <saída>
"""
import io, json, os, re, struct, sys
import numpy as np
from PIL import Image, ImageFilter

MH, OLD, OUT = sys.argv[1:4]
HERE = os.path.dirname(os.path.abspath(__file__))


def load_npz(path):
    z = np.load(path)
    names = bytes(z['fgstr'].tobytes()).split(b'\0') if False else None
    s, idx = z['fgstr'].tobytes(), list(z['fgidx'])
    groups = [s[a:b].decode() for a, b in zip(idx, idx[1:] + [len(s)])]
    return dict(co=z['coord'].astype(float), uv=z['texco'].astype(float), f=z['fvert'].astype(int), fuv=z['fuvs'].astype(int), g=z['group'], groups=groups)


BASE = load_npz(f'{OLD}/3dobjs/base.npz')
RIG = json.load(open(f'{MH}/rigs/default.mhskel'))
WEIGHTS = json.load(open(f'{MH}/rigs/default_weights.mhw'))['weights']
DROP = re.compile(r'^(toe|tongue|levator|oculi|orbicularis|oris|risorius|temporalis|special|breast)')


def target(name):
    d = np.zeros_like(BASE['co'])
    for line in open(f'{MH}/targets/{name}.target'):
        p = line.split()
        if len(p) == 4 and p[0].isdigit():
            d[int(p[0])] = [float(x) for x in p[1:]]
    return d


def mix(spec):
    return sum(w * target(n) for n, w in spec.items())


def load_clo(path):
    rows, scale, dele, mode = [], {}, [], None
    for line in open(path):
        p = line.split()
        if not p or p[0].startswith('#'):
            continue
        if p[0] in ('x_scale', 'y_scale', 'z_scale'):
            scale[p[0][0]] = (int(p[1]), int(p[2]), float(p[3]))
        elif p[0] == 'verts':
            mode = 'v'
        elif p[0] == 'delete_verts':
            mode = 'd'
        elif mode == 'v' and re.match(r'^-?\d', p[0]):
            rows.append([float(x) for x in p] if len(p) > 1 else [float(p[0])] * 3 + [1, 0, 0, 0, 0, 0])
        elif mode == 'd' and re.match(r'^\d', p[0]):
            i = 0
            while i < len(p):
                if i + 2 < len(p) and p[i + 1] == '-':
                    dele += range(int(p[i]), int(p[i + 2]) + 1); i += 3
                else:
                    dele.append(int(p[i])); i += 1
    r = np.array(rows)
    return dict(ref=r[:, :3].astype(int), w=r[:, 3:6], off=r[:, 6:9], scale=scale, dele=dele)


def fit(clo, co):
    s = np.array([abs(co[clo['scale'][a][0], k] - co[clo['scale'][a][1], k]) / clo['scale'][a][2] for k, a in enumerate('xyz')])
    return np.einsum('ij,ijk->ik', clo['w'], co[clo['ref']]) + clo['off'] * s


def normals(co, f):
    n = np.zeros_like(co)
    fn = np.cross(co[f[:, 2]] - co[f[:, 0]], co[f[:, 3]] - co[f[:, 1]])
    for k in range(4):
        np.add.at(n, f[:, k], fn)
    return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)


class GLB:
    def __init__(self):
        self.bin = bytearray(); self.j = dict(asset={'version': '2.0'}, scene=0, scenes=[{'nodes': []}], nodes=[], meshes=[], materials=[], textures=[], images=[], samplers=[{'wrapS': 10497, 'wrapT': 10497}], accessors=[], bufferViews=[], skins=[])

    def view(self, data):
        while len(self.bin) % 4: self.bin.append(0)
        self.j['bufferViews'].append(dict(buffer=0, byteOffset=len(self.bin), byteLength=len(data))); self.bin += data
        return len(self.j['bufferViews']) - 1

    def acc(self, a, ctype, kind, minmax=False):
        d = dict(bufferView=self.view(a.tobytes()), componentType=ctype, count=len(a), type=kind)
        if minmax: d.update(min=a.min(0).tolist(), max=a.max(0).tolist())
        self.j['accessors'].append(d); return len(self.j['accessors']) - 1

    def tex(self, im, q=88):
        b = io.BytesIO(); alpha = im.mode == 'RGBA'
        im.save(b, 'WEBP', quality=q, alpha_quality=90) if alpha else im.convert('RGB').save(b, 'JPEG', quality=q)
        self.j['images'].append(dict(bufferView=self.view(b.getvalue()), mimeType='image/webp' if alpha else 'image/jpeg'))
        self.j['textures'].append(dict(sampler=0, source=len(self.j['images']) - 1)); return len(self.j['textures']) - 1

    def mat(self, name, im, normal=None, rough=.8, alpha=None):
        m = dict(name=name, pbrMetallicRoughness=dict(baseColorTexture={'index': self.tex(im)}, metallicFactor=0, roughnessFactor=rough))
        if normal is not None: m['normalTexture'] = {'index': self.tex(normal, 85)}
        if alpha: m.update(alphaMode='MASK' if alpha == 'mask' else 'BLEND', doubleSided=True)
        if alpha == 'mask': m['alphaCutoff'] = .4
        self.j['materials'].append(m); return len(self.j['materials']) - 1

    def save(self, path):
        js = json.dumps(dict(self.j, buffers=[{'byteLength': len(self.bin)}])).encode()
        js += b' ' * (-len(js) % 4); self.bin += b'\0' * (-len(self.bin) % 4)
        with open(path, 'wb') as f:
            f.write(struct.pack('<4sII', b'glTF', 2, 28 + len(js) + len(self.bin)) + struct.pack('<I4s', len(js), b'JSON') + js + struct.pack('<I4s', len(self.bin), b'BIN\0') + self.bin)


def image(path, size, mode='RGB'):
    return Image.open(path).convert(mode).resize((size, size), Image.LANCZOS)


def raster(uv, tri, size, fn):
    """chama fn(xs, ys, baricêntricas, triângulo) para cada triângulo no espaço da textura"""
    for t in tri:
        p = np.c_[uv[t, 0] * size, (1 - uv[t, 1]) * size]
        x0, y0 = np.maximum(np.floor(p.min(0)).astype(int) - 1, 0); x1, y1 = np.minimum(np.ceil(p.max(0)).astype(int) + 1, size - 1)
        if x1 < x0 or y1 < y0: continue
        X, Y = np.meshgrid(np.arange(x0, x1 + 1), np.arange(y0, y1 + 1))
        d = (p[1, 1] - p[2, 1]) * (p[0, 0] - p[2, 0]) + (p[2, 0] - p[1, 0]) * (p[0, 1] - p[2, 1])
        if abs(d) < 1e-9: continue
        a = ((p[1, 1] - p[2, 1]) * (X - p[2, 0]) + (p[2, 0] - p[1, 0]) * (Y - p[2, 1])) / d
        b = ((p[2, 1] - p[0, 1]) * (X - p[2, 0]) + (p[0, 0] - p[2, 0]) * (Y - p[2, 1])) / d
        ok = (a > -.06) & (b > -.06) & (a + b < 1.06)
        fn(X[ok], Y[ok], np.c_[a[ok], b[ok], 1 - a[ok] - b[ok]], t)


def components(f, n):
    lab = np.arange(n)
    while True:
        m = lab[f].min(1); new = lab.copy()
        for k in range(4): np.minimum.at(new, f[:, k], m)
        new = new[new]
        if (new == lab).all(): return lab
        lab = new


def build(cfg):
    co = BASE['co'] + mix(cfg['targets'])
    morphs = {k: mix(v) for k, v in cfg['morphs'].items()}
    joint = lambda n: co[RIG['joints'][n]].mean(0)
    keep = [b for b in RIG['bones'] if not DROP.match(b)]
    def up(b):
        while b and DROP.match(b): b = RIG['bones'][b]['parent']
        return b
    order = []
    def visit(b):
        order.append(b)
        for c in keep:
            if up(RIG['bones'][c]['parent']) == b: visit(c)
    for b in keep:
        if not up(RIG['bones'][b]['parent']): visit(b)
    bi = {b: i for i, b in enumerate(order)}
    W = np.zeros((len(co), len(order)))
    for b, l in WEIGHTS.items():
        a = np.array(l) if l else np.zeros((0, 2))
        W[a[:, 0].astype(int), bi[up(b)]] += a[:, 1]
    W[W.sum(1) == 0, bi['head']] = 1
    ground = co[BASE['f'][BASE['g'] == BASE['groups'].index('body')]].reshape(-1, 3)[:, 1].min()

    parts, hidden = [], set()
    for p in cfg['parts']:
        d = f"{OLD}/{p['dir']}"; nm = p.get('name') or os.path.basename(p['dir'])
        clo = load_clo(f'{d}/{nm}.mhclo'); m = load_npz(f'{d}/{nm}.npz'); hidden |= set(clo['dele'])
        w = np.einsum('ij,ijk->ik', np.clip(clo['w'], 0, None), W[clo['ref']])
        if p['kind'] == 'shoes':
            y = fit(clo, co)[:, 1]; ok = (y[m['f']] < y.min() + 1.15).all(1); m = dict(m, f=m['f'][ok], fuv=m['fuv'][ok])
        parts.append(dict(p, d=d, nm=nm, co=fit(clo, co), m=m, W=w, mo={k: fit(clo, co + v) - fit(clo, co) for k, v in morphs.items()}))
    hid = np.zeros(len(co), bool); hid[list(hidden)] = True
    if cfg.get('polo'):  # manga curta: o braço abaixo da barra volta a aparecer
        arm = along_arm(co, joint); fore = W[:, [i for b, i in bi.items() if re.match('upperarm|lowerarm|wrist', b)]].sum(1)
        hid &= ~((arm > SLEEVE - .22) & (fore > .5))
    body = BASE['g'] == BASE['groups'].index('body'); body &= ~hid[BASE['f']].all(1)
    parts.insert(0, dict(kind='skin', nm='skin', co=co, m=dict(BASE, f=BASE['f'][body], fuv=BASE['fuv'][body]), W=W, mo=morphs))
    low = min((p['co'][p['m']['f'].ravel(), 1].min() for p in parts), default=ground)

    g = GLB(); S = .1
    heads = {b: (joint(RIG['bones'][b]['head']) - [0, low, 0]) * S for b in order}
    for b in order:
        pa = up(RIG['bones'][b]['parent'])
        g.j['nodes'].append(dict(name=b, translation=(heads[b] - (heads[pa] if pa else 0)).tolist(), extras={'tail': ((joint(RIG['bones'][b]['tail']) - [0, low, 0]) * S).round(5).tolist()}))
        if pa: g.j['nodes'][bi[pa]].setdefault('children', []).append(bi[b])
        else: g.j['scenes'][0]['nodes'].append(bi[b])
    ibm = np.tile(np.eye(4, dtype='<f4'), (len(order), 1, 1))
    for b in order: ibm[bi[b], 3, :3] = -heads[b]
    g.j['skins'].append(dict(joints=list(range(len(order))), inverseBindMatrices=g.acc(ibm.reshape(-1, 16), 5126, 'MAT4')))

    for p in parts:
        m = p['m']; f, fuv = m['f'], m['fuv']
        n = normals(p['co'], f)
        key = np.c_[f.ravel(), fuv.ravel()]; uniq, inv = np.unique(key, axis=0, return_inverse=True); inv = inv.reshape(-1, 4)
        tri = np.concatenate([inv[:, [0, 1, 2]], inv[:, [0, 2, 3]]]); v, t = uniq[:, 0], uniq[:, 1]
        tri = tri[(tri[:, 0] != tri[:, 1]) & (tri[:, 1] != tri[:, 2]) & (tri[:, 0] != tri[:, 2])]
        if p['kind'] == 'cloth':
            armb = [i for b, i in bi.items() if re.match('upperarm|lowerarm', b)]
            if cfg.get('polo'): p['co'] = flat_back(p['co'], n, low); n = normals(p['co'], f)
            p['arm'] = along_arm(p['co'], joint)
            loose = np.clip(p['arm'], 0, 1) * (p['W'][:, armb].sum(1) > .5) * .09 if cfg.get('polo') else 0
            p['co'] = p['co'] + n * (.05 + np.asarray(loose)).reshape(-1, 1); p['arm'] = p['arm'][v]
        if p['kind'] == 'skin' and cfg.get('polo'):  # recolhe a pele sob a camisa, fora do decote e dos braços
            y = (p['co'][:, 1] - low) * S; inn = np.clip((abs(p['co'][:, 0]) - .55) / .4, 0, 1) * np.clip((1.47 - y) / .04, 0, 1) * (y > .9) * (p['W'][:, [i for b, i in bi.items() if re.match('upperarm|lowerarm|wrist|finger|metacarpal', b)]].sum(1) < .3)
            p['co'] = p['co'] - n * (.13 * inn)[:, None]
        # folga para a pele não atravessar o tecido
        P = (p['co'][v] - [0, low, 0]) * S; uv = m['uv'][t]
        w = p['W'][v]; top = np.argsort(-w, 1)[:, :4]; tw = np.take_along_axis(w, top, 1); tw /= tw.sum(1, keepdims=True)
        p.update(v=v, tri=tri, uv=uv, P=P, N=n[v], comp=components(fuv, len(m['uv']))[t])
        mat = cfg['paint'](g, p)
        prim = dict(attributes=dict(POSITION=g.acc(P.astype('<f4'), 5126, 'VEC3', True), NORMAL=g.acc(n[v].astype('<f4'), 5126, 'VEC3'), TEXCOORD_0=g.acc(np.c_[uv[:, 0], 1 - uv[:, 1]].astype('<f4'), 5126, 'VEC2'), JOINTS_0=g.acc(top.astype('<u2'), 5123, 'VEC4'), WEIGHTS_0=g.acc(tw.astype('<f4'), 5126, 'VEC4')), indices=g.acc(tri.astype('<u4').ravel(), 5125, 'SCALAR'), material=mat)
        me = dict(name=p['kind'], primitives=[prim])
        if p['kind'] in ('skin', 'brow', 'lash', 'teeth'):
            prim['targets'] = [dict(POSITION=g.acc((d[v] * S).astype('<f4'), 5126, 'VEC3', True), NORMAL=g.acc((normals(p['co'] + d, f)[v] - n[v]).astype('<f4'), 5126, 'VEC3')) for d in p['mo'].values()]
            me.update(weights=[0] * len(p['mo']), extras={'targetNames': list(p['mo'])})
        g.j['meshes'].append(me)
        g.j['nodes'].append(dict(name=p['kind'], mesh=len(g.j['meshes']) - 1, skin=0)); g.j['scenes'][0]['nodes'].append(len(g.j['nodes']) - 1)
    g.save(f"{OUT}/{cfg['name']}.glb")
    print(cfg['name'], 'altura', round((co[body_v(co), 1].max() - low) * S, 3), 'ossos', len(order), 'tri', sum(len(p['tri']) for p in parts), 'KB', os.path.getsize(f"{OUT}/{cfg['name']}.glb") // 1024)


def body_v(co):
    return np.unique(BASE['f'][BASE['g'] == BASE['groups'].index('body')])


def tint(im, rgb, contrast=1.0):
    """recolore mantendo as dobras do tecido"""
    a = np.asarray(im.convert('L')).astype(float); k = (a / np.median(a)) ** contrast
    return np.clip(k[..., None] * np.array(rgb), 0, 255)


def mask_of(p, comps, size):
    m = np.zeros((size, size), bool); sel = np.isin(p['comp'][p['tri'][:, 0]], comps)
    raster(p['uv'], p['tri'][sel], size, lambda x, y, b, t: m.__setitem__((y, x), True)); return m


def logo_on(img, p, comps, cx, cy, w, front):
    """aplica o logo por projeção frontal (ou nas costas) sobre a malha"""
    size = img.shape[0]; L = np.asarray(Image.open(f'{HERE}/../src/marca/logo-camasso.png').convert('RGBA')).astype(float)
    grey = (L[..., :3].max(-1) - L[..., :3].min(-1)) < 40; L[grey, :3] = 255; L[~grey, :3] = [150, 240, 180]
    h = w * L.shape[0] / L.shape[1]; side = 1 if front else -1
    tri = p['tri']; c = p['P'][tri].mean(1); nz = p['N'][tri].mean(1)[:, 2] * side
    sel = np.isin(p['comp'][tri[:, 0]], comps) & (nz > .2) & (abs(c[:, 0] - cx) < w) & (abs(c[:, 1] - cy) < h + .04)
    def fn(x, y, b, t):
        q = b @ p['P'][t]; u = (side * (q[:, 0] - cx) / w + .5); v = .5 - (q[:, 1] - cy) / h
        ok = (u >= 0) & (u < 1) & (v >= 0) & (v < 1)
        s = L[(v[ok] * L.shape[0]).astype(int), (u[ok] * L.shape[1]).astype(int)]; a = s[:, 3:] / 255 * .95
        img[y[ok], x[ok]] = img[y[ok], x[ok]] * (1 - a) + s[:, :3] * a
    raster(p['uv'], tri[sel], size, fn)


def tex(p, suffix, size, mode='RGB'):
    return image(f"{p['d']}/{p['nm']}_{suffix}.png", size, mode)


def groom(img, p, amount):
    """barba curta aparada e couro cabeludo escuro sob o cabelo, pintados pela posição no rosto"""
    size = img.shape[0]; P = p['P']; ref = np.full((len(BASE['co']), 3), np.nan); ref[p['v']] = P; have = ~np.isnan(ref[:, 0])
    d = lambda n: (lambda q: q / q.max())(np.linalg.norm(target(n), axis=1))
    lip = d('mouth/mouth-lowerlip-volume-incr') + d('mouth/mouth-upperlip-volume-incr'); lip = np.clip(lip * 3.2, 0, 1)
    m = ref[(lip > .5) & have]; my, mz, mw = m[:, 1].mean(), m[:, 2].max(), abs(m[:, 0]).max(); lv = lip[p['v']]
    eye = ref[(d('eyes/l-eye-scale-incr') > .3) & have]; ey = eye[:, 1].mean(); chin = ref[(d('chin/chin-prominent-incr') > .6) & have][:, 1].min()
    rng = np.random.default_rng(5); grain = np.asarray(Image.fromarray((rng.random((size, size)) * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(.5))).astype(float)
    grain = np.clip((grain - 128) / 110 + .5, 0, 1); step = lambda x, a, b: np.clip((x - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((x - a) / (b - a), 0, 1))
    mask = np.zeros((size, size)); scalp = np.zeros((size, size))
    def fn(x, y, b, t):
        q = b @ P[t]; ax, h, back = abs(q[:, 0]), q[:, 1], mz - q[:, 2]
        top = my - .008 + .85 * np.clip(back - .028, 0, .035) + .55 * np.clip(back - .063, 0, .1)     # linha da bochecha, subindo até a costeleta
        cheek = step(top - h, -.008, .014) * step(ax, mw * .6, mw * 1.25); under = step(my - .012 - h, 0, .008)
        lipup = step(h, my - .004, my + .004) * step(my + .019 - h, 0, .009) * step(mw * 1.12 - ax, 0, .006) * (1 - .3 * step(.004 - ax, 0, .004))
        side = .8 * step(mw * 1.5 - ax, 0, .012) * step(ax, mw * .85, mw * 1.1) * step(my + .014 - h, 0, .014)
        k = np.maximum.reduce([cheek, under, lipup, side]) * step(h, chin - .012, chin + .014 + .1 * np.clip(back - .04, 0, .1)) * step(.128 - back, 0, .02) * (1 - np.clip(b @ lv[t], 0, 1))
        mask[y, x] = np.maximum(mask[y, x], k)
        scalp[y, x] = np.maximum(scalp[y, x], step(h, ey - .02, ey + .03) * step(back, .06, .1))
    tri = p['tri']; raster(p['uv'], tri[P[tri].mean(1)[:, 1] > chin - .05], size, fn)
    lum = img.mean(-1); scalp *= np.clip((172 - lum) / 45, 0, 1)
    k = (mask * amount * (.62 + .38 * grain))[..., None]; img[:] = img * (1 - k) + np.array([44, 34, 29]) * k
    k = (np.asarray(Image.fromarray((scalp * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(3))) / 255 * .8)[..., None]; img[:] = img * (1 - k) + np.array([38, 30, 26]) * k


def common(cfg):
    def paint(g, p):
        k = p['kind']
        if k == 'skin':
            a = sum(w * np.asarray(image(f'{OLD}/skins/textures/{n}.png', cfg.get('res', 2048))).astype(float) for n, w in cfg['skin'].items())
            a *= cfg.get('skinmul', 1)
            if cfg.get('beard'): groom(a, p, cfg['beard'])
            return g.mat('skin', Image.fromarray(np.clip(a, 0, 255).astype('uint8')), rough=.52)
        if k == 'eye': 
            a = np.asarray(image(f"{OLD}/eyes/materials/{cfg['eye']}_eye.png", 512, 'RGBA')).astype(float); a[..., :3] *= cfg['eyemul']
            return g.mat('eye', Image.fromarray(np.clip(a, 0, 255).astype('uint8'), 'RGBA'), rough=.08, alpha='blend')
        if k == 'teeth': return g.mat('teeth', Image.fromarray((np.asarray(image(f'{OLD}/teeth/materials/teeth.png', 512)) * [1, .95, .86]).astype('uint8')), rough=.3)
        if k in ('brow', 'lash'):
            im = Image.open(f"{p['d']}/{p['nm']}.png").convert('RGBA').resize((512, 512), Image.LANCZOS); return g.mat(k, im, rough=.9, alpha='blend')
        if k == 'hair':
            im = np.asarray(tex(p, 'diffuse', 1024, 'RGBA')).astype(float); im[..., :3] *= cfg.get('hairmul', [1, 1, 1])
            return g.mat('hair', Image.fromarray(np.clip(im, 0, 255).astype('uint8'), 'RGBA'), rough=.6, alpha='mask')
        if k == 'shoes': return g.mat('shoes', tex(p, 'diffuse', 512), rough=.5)
        size = cfg.get('res', 2048); img = np.asarray(tex(p, 'diffuse', size)).astype(float).copy()
        img = cfg['cloth'](img, p, size)
        try: img[..., :3] *= (np.asarray(tex(p, 'ao', size, 'L')).astype(float) / 255)[..., None] ** .7
        except FileNotFoundError: pass
        return g.mat('cloth', Image.fromarray(np.clip(img, 0, 255).astype('uint8')), tex(p, 'normal', 1024), rough=.88, alpha='mask' if img.shape[2] == 4 else None)
    cfg['paint'] = paint
    return cfg


U = 'expression/units/caucasian/'
MORPHS = dict(
    blink={U + 'eye-left-closure': 1, U + 'eye-right-closure': 1},
    brow={U + 'eyebrows-left-up': .6, U + 'eyebrows-right-up': .6},
)


def upper(p, y):  # peças de roupa cujo ponto mais baixo fica acima de y
    return [c for c in np.unique(p['comp']) if p['P'][p['comp'] == c, 1].min() > y]


SLEEVE = .74  # fim da manga da polo: 0 = ombro, 1 = cotovelo


def along_arm(co, joint):
    """posição ao longo do braço (0 = ombro, 1 = cotovelo) de cada vértice"""
    out = np.zeros(len(co))
    for k, s in (('L', 1), ('R', -1)):
        a, b = (joint(RIG['bones'][f'{n}.{k}']['head']) for n in ('upperarm01', 'lowerarm01'))
        m = co[:, 0] * s > 0; out[m] = ((co[m] - a) @ (b - a)) / ((b - a) @ (b - a))
    return out


def flat_back(co, n, low):
    """preenche o sulco da coluna na área do logo das costas, para ele não dobrar no meio"""
    co = co.copy(); y = (co[:, 1] - low) / 10; x = co[:, 0]; back = (n[:, 2] < -.2) & (abs(x) < 1.9); z = co[:, 2].copy()
    for i in np.where(back & (abs(y - 1.3) < .2))[0]:
        near = back & (abs(y - y[i]) < .05); c = np.polyfit(x[near], z[near], 2)
        k = np.clip((.2 - abs(y[i] - 1.3)) / .08, 0, 1) * np.clip((1.9 - abs(x[i])) / .4, 0, 1)
        co[i, 2] += k * (np.polyval(c, x[i]) - .06 - z[i])
    return co


def cloth_tech(img, p, size):
    """camisa social da biblioteca transformada em polo preta: manga curta, malha piquê e logo"""
    top = upper(p, .75); legs = mask_of(p, [c for c in np.unique(p['comp']) if c not in top], size)
    legs = np.asarray(Image.fromarray(legs).filter(ImageFilter.MaxFilter(15)))
    yy, xx = np.mgrid[:size, :size]; pique = 1 + .1 * (((xx // 3 + yy // 3) % 2) - .5)
    out = np.repeat((np.array([27, 28, 31]) * pique[..., None])[..., :], 1, 2); out[legs] = img[legs] * .62
    alpha = np.full((size, size), 255.)
    sleeves = [c for c in top if abs(p['P'][p['comp'] == c, 0]).min() > .1]
    def hem(x, y, b, t):
        k = b @ p['arm'][t]; alpha[y[k > SLEEVE], x[k > SLEEVE]] = 0
        rib = (k > SLEEVE - .13) & (k <= SLEEVE); out[y[rib], x[rib]] = np.where((k[rib] * 160 % 2 < 1)[:, None], 21, 40)
    raster(p['uv'], p['tri'][np.isin(p['comp'][p['tri'][:, 0]], sleeves)], size, hem)
    # abertura da polo com dois botões
    def placket(x, y, b, t):
        q = b @ p['P'][t]; u, h = q[:, 0], q[:, 1]
        line = ((abs(abs(u) - .017) < .0011) & (h > 1.352)) | ((abs(h - 1.353) < .0012) & (abs(u) < .017)); out[y[line], x[line]] = 58
        for c in (1.422, 1.382): d = np.hypot(u - .002, h - c) < .0055; out[y[d], x[d]] = 104
    tri = p['tri']; c = p['P'][tri].mean(1)
    raster(p['uv'], tri[np.isin(p['comp'][tri[:, 0]], top) & (abs(c[:, 0]) < .05) & (abs(c[:, 1] - 1.39) < .07) & (p['N'][tri].mean(1)[:, 2] > .2)], size, placket)
    alpha = np.asarray(Image.fromarray(alpha.astype('uint8')).filter(ImageFilter.MinFilter(7)).filter(ImageFilter.GaussianBlur(1.5)))
    logo_on(out, p, top, .095, 1.31, .1, True); logo_on(out, p, top, 0, 1.3, .27, False)
    return np.dstack([out, alpha])


def cloth_client(img, p, size):
    top = upper(p, .75); m = np.asarray(Image.fromarray(mask_of(p, top, size)).filter(ImageFilter.MaxFilter(15)))
    knit = np.random.default_rng(3).normal(1, .035, (size, size, 1))
    out = img * .72; out[m] = (np.array([232, 170, 62]) * knit)[m]
    return out


TECH = common(dict(name='tecnico', polo=True, beard=.6, skin={'young_lightskinned_male_diffuse2': .84, 'young_darkskinned_male_diffuse': .16}, skinmul=[1.02, .97, .92], eye='brown', eyemul=[.8, .84, .8], cloth=cloth_tech, morphs=MORPHS, hairmul=[1.4, 1.08, .84],
    targets={'macrodetails/caucasian-male-young': .85, 'macrodetails/african-male-young': .15, 'macrodetails/universal-male-young-averagemuscle-averageweight': .88, 'macrodetails/universal-male-young-maxmuscle-averageweight': .12,
             'macrodetails/proportions/male-young-averagemuscle-averageweight-idealproportions': .35,
             'forehead/forehead-scale-vert-decr': .3, 'mouth/mouth-angles-up': .3, U + 'eyebrows-left-inner-up': .35, U + 'eyebrows-right-inner-up': .35, 'nose/nose-width1-decr': .2, 'nose/nose-hump-decr': .3, 'nose/nose-point-up': .2,
             'cheek/l-cheek-bones-incr': .3, 'cheek/r-cheek-bones-incr': .3, 'mouth/mouth-lowerlip-volume-incr': .25, 'mouth/mouth-upperlip-volume-incr': .15, 'chin/chin-prominent-incr': .25, 'chin/chin-width-incr': .2, 'chin/chin-bones-incr': .25,
             'head/head-fat-decr': .2, 'eyes/l-eye-scale-incr': .08, 'eyes/r-eye-scale-incr': .08, 'torso/torso-scale-horiz-decr': .35, 'neck/neck-scale-horiz-incr': .2},
    parts=[dict(kind='cloth', dir='clothes/male_casualsuit01'), dict(kind='hair', dir='hair/short01'), dict(kind='shoes', dir='clothes/shoes03'), dict(kind='brow', dir='eyebrows/eyebrow001'), dict(kind='lash', dir='eyelashes/eyelashes01'), dict(kind='eye', dir='eyes/high-poly'), dict(kind='teeth', dir='teeth/teeth_base')]))
CLIENT = common(dict(name='cliente', res=1024, skin={'young_lightskinned_female_diffuse3': 1}, skinmul=[.9, .84, .78], eye='brownlight', eyemul=[.62, .56, .5], cloth=cloth_client, morphs=MORPHS, hairmul=[.85, .66, .5],
    targets={'macrodetails/caucasian-female-young': 1, 'macrodetails/universal-female-young-averagemuscle-averageweight': 1,
             'nose/nose-scale-vert-decr': .2, 'nose/nose-width1-decr': .3, 'torso/torso-scale-horiz-decr': .3, 'mouth/mouth-angles-up': .6, U + 'mouth-corner-puller': .15, U + 'eyebrows-left-inner-up': 1.1, U + 'eyebrows-right-inner-up': 1.1, 'eyes/l-eye-scale-incr': .25, 'eyes/r-eye-scale-incr': .25, 'head/head-oval': .3},
    parts=[dict(kind='cloth', dir='clothes/female_casualsuit01'), dict(kind='hair', dir='hair/long01'), dict(kind='shoes', dir='clothes/shoes05'), dict(kind='brow', dir='eyebrows/eyebrow011'), dict(kind='lash', dir='eyelashes/eyelashes02'), dict(kind='eye', dir='eyes/high-poly'), dict(kind='teeth', dir='teeth/teeth_base')]))

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for c in (TECH, CLIENT): build(c)
