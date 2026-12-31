# Correção dos endereços antigos do camasso.com.br
# Baixa o .htaccess atual, guarda uma cópia, coloca o bloco no topo, sobe e testa.
# Se a home ou alguma página principal falhar, devolve o arquivo original sozinho.
# A senha é pedida na hora e não fica gravada em lugar nenhum.
param(
  [switch]$Desfazer,
  [string]$Ftp = 'ftp://ftp.camasso.com.br/public_html',
  [string]$Usuario = 'centercamasso1',
  [string]$Site = 'https://www.camasso.com.br'
)
$ErrorActionPreference = 'Stop'
$OutputEncoding = New-Object System.Text.UTF8Encoding($false)
$pasta = Split-Path -Parent $MyInvocation.MyCommand.Path
$latin = [System.Text.Encoding]::GetEncoding(28591)
$carimbo = Get-Date -Format 'yyyy-MM-dd_HHmmss'
$copia = Join-Path $pasta "copia-htaccess_$carimbo.txt"
$novo = Join-Path $pasta "novo-htaccess_$carimbo.txt"
$confere = Join-Path $pasta "confere_$carimbo.tmp"

function Parar($msg) { Write-Host ''; Write-Host "PAROU: $msg" -ForegroundColor Red; exit 1 }

$seg = Read-Host 'Senha do FTP' -AsSecureString
$ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($seg)
$senha = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr)
[Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr)
if (-not $senha) { Parar 'a senha ficou vazia. Nada foi mexido no site.' }
$login = ($Usuario + ':' + $senha).Replace('\', '\\').Replace('"', '\"')
$cfg = 'user = "' + $login + '"'

# --ssl usa conexão segura quando o servidor oferece
function Baixar($destino) {
  $cfg | & curl.exe -sS --ssl -k --connect-timeout 20 -m 90 -K - -o $destino "$Ftp/.htaccess"
  return ($LASTEXITCODE -eq 0)
}
function Subir($origem) {
  $cfg | & curl.exe -sS --ssl -k --connect-timeout 20 -m 90 -K - -T $origem "$Ftp/.htaccess"
  return ($LASTEXITCODE -eq 0)
}
function Iguais($a, $b) {
  return [Convert]::ToBase64String([IO.File]::ReadAllBytes($a)) -eq [Convert]::ToBase64String([IO.File]::ReadAllBytes($b))
}
function Responde($caminho) {
  $r = & curl.exe -s -o $confere -m 30 -w '%{http_code}|%{redirect_url}' "$Site$caminho"
  if (Test-Path $confere) { Remove-Item $confere }
  return "$r"
}
function PrincipaisAbrem {
  foreach ($p in '/', '/suporte', '/pulseiras', '/catalogos') {
    $r = Responde $p
    if (-not $r.StartsWith('200|')) { Write-Host "  $p respondeu $r" -ForegroundColor Red; return $false }
  }
  return $true
}

Write-Host '1. Baixando o .htaccess atual...'
if (-not (Baixar $copia)) { Parar 'não consegui baixar o .htaccess (senha errada ou FTP fora do ar). Nada foi mexido no site.' }
if (-not (Test-Path $copia) -or (Get-Item $copia).Length -eq 0) { Parar 'o .htaccess veio vazio. Nada foi mexido no site.' }
Write-Host "   Cópia guardada em $copia"

$atual = $latin.GetString([IO.File]::ReadAllBytes($copia))
if ($atual -notmatch '(?i)Rewrite') { Parar 'o arquivo baixado não parece o .htaccess do site. Nada foi mexido.' }
if (-not (PrincipaisAbrem)) { Parar 'o site já não está abrindo direito antes da mudança. Nada foi mexido.' }

# Tira o bloco se ele já existir: rodar duas vezes não duplica
$limpo = [regex]::Replace($atual, '(?s)# >>> CAMASSO enderecos antigos - inicio.*?# <<< CAMASSO enderecos antigos - fim\r?\n?', '')
$bloco = $latin.GetString([IO.File]::ReadAllBytes((Join-Path $pasta 'bloco-htaccess.txt')))
if ($atual -notmatch "`r`n") { $bloco = $bloco.Replace("`r`n", "`n") }
if ($Desfazer) { $texto = $limpo } else { $texto = $bloco + $limpo }
[IO.File]::WriteAllBytes($novo, $latin.GetBytes($texto))

function Voltar($motivo) {
  Write-Host "   $motivo Devolvendo o arquivo original..." -ForegroundColor Yellow
  $ok = (Subir $copia) -and (Baixar $confere) -and (Iguais $copia $confere)
  if (Test-Path $confere) { Remove-Item $confere }
  if ($ok) { Parar 'a mudança foi desfeita e o site voltou a ser como estava.' }
  Parar "NÃO consegui devolver o original. Suba à mão o arquivo $copia com o nome .htaccess na pasta public_html."
}

Write-Host '2. Subindo o arquivo novo...'
if (-not (Subir $novo)) { Voltar 'O envio falhou.' }
if (-not (Baixar $confere) -or -not (Iguais $novo $confere)) { Voltar 'O arquivo no servidor não ficou igual ao enviado.' }
Remove-Item $confere

Write-Host '3. Testando o site...'
if (-not (PrincipaisAbrem)) { Voltar 'Uma página principal não abriu.' }
Write-Host '   Páginas principais abrindo.'
if ($Desfazer) { Write-Host ''; Write-Host 'PRONTO: o bloco foi retirado.' -ForegroundColor Green; exit 0 }

$ruins = 0; $total = 0
foreach ($l in [IO.File]::ReadAllLines((Join-Path $pasta 'lista-de-enderecos.csv')) | Select-Object -Skip 1) {
  if (-not $l) { continue }
  $de, $para = $l.Split(';'); $total++
  $r = Responde $de
  if ($r -ne "301|https://www.camasso.com.br$para") { $ruins++; Write-Host "   FALTA $de -> respondeu $r" -ForegroundColor Yellow }
}
Write-Host ''
if ($ruins -eq 0) { Write-Host "PRONTO: os $total endereços antigos já levam à página certa." -ForegroundColor Green }
else { Write-Host "O site está no ar, mas $ruins de $total endereços ainda não mudaram. Mande esta tela para conferir." -ForegroundColor Yellow }
