$ErrorActionPreference = "Stop"

$root = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot "site"))
$rootPrefix = $root.TrimEnd([System.IO.Path]::DirectorySeparatorChar) + [System.IO.Path]::DirectorySeparatorChar
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://127.0.0.1:8080/")

$contentTypes = @{
  ".css" = "text/css; charset=utf-8"
  ".html" = "text/html; charset=utf-8"
  ".ico" = "image/x-icon"
  ".jpeg" = "image/jpeg"
  ".jpg" = "image/jpeg"
  ".js" = "text/javascript; charset=utf-8"
  ".png" = "image/png"
  ".svg" = "image/svg+xml"
}

try {
  $listener.Start()
  Write-Host "BENDJICAM est accessible sur http://127.0.0.1:8080/"
  Write-Host "Appuyez sur Ctrl+C pour arrêter le serveur."

  while ($listener.IsListening) {
    $context = $listener.GetContext()
    $response = $context.Response

    try {
      if ($context.Request.HttpMethod -notin @("GET", "HEAD")) {
        $response.StatusCode = 405
        $response.Headers.Add("Allow", "GET, HEAD")
        continue
      }

      $requestPath = [System.Uri]::UnescapeDataString($context.Request.Url.AbsolutePath)
      if ($requestPath -eq "/") {
        $response.StatusCode = 302
        $response.RedirectLocation = "/index.html"
        continue
      }

      $relativePath = $requestPath.TrimStart("/") -replace "/", [System.IO.Path]::DirectorySeparatorChar
      $filePath = [System.IO.Path]::GetFullPath([System.IO.Path]::Combine($root, $relativePath))
      if (-not $filePath.StartsWith($rootPrefix, [System.StringComparison]::OrdinalIgnoreCase)) {
        $response.StatusCode = 404
        continue
      }

      if (-not (Test-Path -LiteralPath $filePath -PathType Leaf)) {
        $response.StatusCode = 404
        continue
      }

      $extension = [System.IO.Path]::GetExtension($filePath).ToLowerInvariant()
      if ($contentTypes.ContainsKey($extension)) {
        $response.ContentType = $contentTypes[$extension]
      } else {
        $response.StatusCode = 404
        continue
      }

      $response.Headers.Add("X-Content-Type-Options", "nosniff")
      $response.Headers.Add("Cache-Control", "no-store")
      $response.ContentLength64 = (Get-Item -LiteralPath $filePath).Length

      if ($context.Request.HttpMethod -eq "GET") {
        $stream = [System.IO.File]::OpenRead($filePath)
        try {
          $stream.CopyTo($response.OutputStream)
        } finally {
          $stream.Dispose()
        }
      }
    } catch {
      Write-Warning $_.Exception.Message
      $response.StatusCode = 500
    } finally {
      $response.Close()
    }
  }
} finally {
  if ($listener.IsListening) {
    $listener.Stop()
  }
  $listener.Close()
}
