$ErrorActionPreference = 'Stop'

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$sectionsPath = Join-Path $projectRoot 'components\Sections.jsx'
$logoPath = Join-Path $projectRoot 'public\img\logo.png'

if (-not (Test-Path -LiteralPath $sectionsPath)) {
    throw "Could not find components\Sections.jsx. Extract this package into the project root."
}
if (-not (Test-Path -LiteralPath $logoPath)) {
    throw "Could not find public\img\logo.png. Extract the full ZIP into the project root."
}

$content = [System.IO.File]::ReadAllText($sectionsPath)
$updated = $content.Replace('/img/logo.webp', '/img/logo.png')

if ($updated -eq $content) {
    if ($content.Contains('/img/logo.png')) {
        Write-Host 'The transparent logo is already configured.' -ForegroundColor Cyan
        exit 0
    }
    throw "No /img/logo.webp reference was found in components\Sections.jsx. No source file was changed."
}

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($sectionsPath, $updated, $utf8NoBom)
Write-Host 'SUCCESS: Transparent logo installed and header/footer references updated.' -ForegroundColor Green
Write-Host 'Other components and slider changes were left untouched.' -ForegroundColor Cyan
