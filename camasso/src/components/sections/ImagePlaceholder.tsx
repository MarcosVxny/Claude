import { ImageIcon } from "lucide-react";

/**
 * Imagem da seção. Enquanto `src` estiver vazio, mostra um bloco cinza com o nome da imagem
 * que precisa ser atribuída. Para ativar: preencha o campo `image` correspondente em data.ts.
 */
export function ImagePlaceholder({
  src,
  alt,
  label,
  className = "",
}: {
  src?: string;
  alt: string;
  label: string;
  className?: string;
}) {
  if (src) {
    return <img src={src} alt={alt} loading="lazy" className={`size-full object-cover ${className}`} />;
  }
  return (
    <div
      role="img"
      aria-label={`Espaço reservado para imagem: ${label}`}
      className={`flex size-full flex-col items-center justify-center gap-2 bg-[#c9cfcd] text-[#5b6563] ${className}`}
    >
      <ImageIcon size={28} strokeWidth={1.5} />
      <span className="px-4 text-center text-[12px] font-medium uppercase tracking-[0.08em]">{label}</span>
    </div>
  );
}
