# Teste chaque sitemap declare dans public/sitemap.xml (+ ceux de la Search Console) :
# status, content-type, temps de reponse et racine XML. Usage : pwsh scripts/check-sitemaps.ps1 [-Site https://matrix-hub.app]
param([string]$Site = 'https://matrix-hub.app')

$index = "$Site/sitemap.xml"
$urls = @($index, "$Site/sitemap-dofus-pages-2.xml", "$Site/sitemap-gta6.xml", "$Site/functions/sitemapGta6")
$content = (Invoke-WebRequest -Uri $index -UseBasicParsing).Content
$urls += [regex]::Matches($content, '<loc>([^<]+)</loc>') | ForEach-Object { $_.Groups[1].Value.Replace('&amp;', '&') }

$failed = 0
foreach ($url in ($urls | Select-Object -Unique)) {
  $watch = [Diagnostics.Stopwatch]::StartNew()
  try {
    $response = Invoke-WebRequest -Uri $url -UseBasicParsing -UserAgent 'Googlebot/2.1' -TimeoutSec 30
    $status = $response.StatusCode
    $type = $response.Headers['Content-Type']
    $root = if ($response.Content -match '<(urlset|sitemapindex)\b') { $Matches[1] } else { 'NO-XML-ROOT' }
  } catch {
    $status = if ($_.Exception.Response) { [int]$_.Exception.Response.StatusCode } else { 'ERR' }
    $type = ''; $root = 'FAIL'
  }
  $ok = $status -eq 200 -and "$type" -match 'xml' -and $root -ne 'NO-XML-ROOT'
  if (-not $ok) { $failed++ }
  '{0} {1} {2} {3}ms <{4}> {5}' -f $(if ($ok) { 'OK  ' } else { 'FAIL' }), $status, $type, $watch.ElapsedMilliseconds, $root, $url
}
exit $failed
