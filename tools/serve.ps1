# Emirex Games web sitesi - yerel statik sunucu (yalnızca geliştirme; yalnızca 127.0.0.1).
# Kullanım: powershell -ExecutionPolicy Bypass -File tools\serve.ps1 [-Port 8099]
param([int]$Port = 8099)

$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$types = @{
  '.html' = 'text/html; charset=utf-8'; '.css' = 'text/css; charset=utf-8'; '.js' = 'text/javascript; charset=utf-8'
  '.txt' = 'text/plain; charset=utf-8'; '.svg' = 'image/svg+xml'; '.png' = 'image/png'; '.ico' = 'image/x-icon'
  '.json' = 'application/json'; '.xml' = 'application/xml'; '.webmanifest' = 'application/manifest+json'
}
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://127.0.0.1:$Port/")
$listener.Start()
Write-Host "Emirex site: http://127.0.0.1:$Port/  (kök: $root)"
try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $res = $ctx.Response
    try {
      $rel = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath).TrimStart('/')
      $path = [IO.Path]::GetFullPath((Join-Path $root $rel))
      if (-not $path.StartsWith($root, [StringComparison]::OrdinalIgnoreCase)) { $res.StatusCode = 403; $res.Close(); continue }
      if (Test-Path $path -PathType Container) {
        if (-not $ctx.Request.Url.AbsolutePath.EndsWith('/')) {
          $res.StatusCode = 301; $res.RedirectLocation = $ctx.Request.Url.AbsolutePath + '/'; $res.Close(); continue
        }
        $path = Join-Path $path 'index.html'
      }
      $status = 200
      if (-not (Test-Path $path -PathType Leaf)) { $path = Join-Path $root '404.html'; $status = 404 }
      $bytes = [IO.File]::ReadAllBytes($path)
      $ext = [IO.Path]::GetExtension($path).ToLowerInvariant()
      $res.StatusCode = $status
      $res.ContentType = $(if ($types.ContainsKey($ext)) { $types[$ext] } else { 'application/octet-stream' })
      $res.Headers.Add('Cache-Control', 'no-store')
      $res.OutputStream.Write($bytes, 0, $bytes.Length)
      Write-Host "$status $($ctx.Request.Url.AbsolutePath)"
    } catch { $res.StatusCode = 500; Write-Host "500 $($_.Exception.Message)" }
    finally { $res.Close() }
  }
} finally { $listener.Stop() }
