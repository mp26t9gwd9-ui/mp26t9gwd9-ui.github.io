# Emirex Games web sitesi - sayfa üretici (bağımlılık yok, yalnızca PowerShell).
# src/pages/*.html gövdelerini ortak başlık/altbilgiyle sarar ve kökteki klasörlere index.html olarak yazar.
# Kullanım: powershell -ExecutionPolicy Bypass -File tools\build.ps1 [-Base "/"]
#   -Base: yalnızca 404.html için mutlak kök. Özel alan adı ya da <kullanıcı>.github.io => "/";
#          proje deposu (kullanici.github.io/repo/) => "/repo/".
param([string]$Base = "/")

$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$src = Join-Path $root 'src'
$utf8 = New-Object System.Text.UTF8Encoding($false)
$layout = [IO.File]::ReadAllText((Join-Path $src 'layout.html'), $utf8)

# kaynak dosya adı => çıktı yolu
$map = [ordered]@{
  'index.html'             = 'index.html'
  'games.html'             = 'games/index.html'
  'privacy.html'           = 'privacy/index.html'
  'gravity99-privacy.html' = 'gravity99/privacy/index.html'
  'terms.html'             = 'terms/index.html'
  'contact.html'           = 'contact/index.html'
  'data-deletion.html'     = 'data-deletion/index.html'
  '404.html'               = '404.html'
}
$navKeys = 'home', 'games', 'privacy', 'terms', 'contact', 'deletion'

foreach ($name in $map.Keys) {
  $text = [IO.File]::ReadAllText((Join-Path $src "pages/$name"), $utf8)
  $meta = @{}
  foreach ($m in [regex]::Matches($text, '<!--\s*(\w+):\s*(.*?)\s*-->')) { $meta[$m.Groups[1].Value] = $m.Groups[2].Value }
  $body = [regex]::Replace($text, '<!--\s*\w+:.*?-->\r?\n?', '')
  $out = $map[$name]
  $depth = ($out.Split('/').Count - 1)
  $rootRel = if ($name -eq '404.html') { $Base } elseif ($depth -eq 0) { './' } else { ('../' * $depth) }

  $page = $layout.Replace('{{BODY}}', $body)
  $page = $page.Replace('{{TITLE}}', $meta['title']).Replace('{{DESC}}', $meta['desc'])
  foreach ($k in $navKeys) {
    $page = $page.Replace("{{CUR_$k}}", $(if ($meta['nav'] -eq $k) { ' aria-current="page"' } else { '' }))
  }
  $page = $page.Replace('{{ROOT}}', $rootRel)
  $dest = Join-Path $root $out
  New-Item -ItemType Directory -Force (Split-Path $dest) | Out-Null
  [IO.File]::WriteAllText($dest, $page, $utf8)
  Write-Host "built: $out"
}
