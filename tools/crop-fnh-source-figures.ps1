param([int]$Dpi = 220)

$ErrorActionPreference = "Stop"
$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$sourceRoot = Join-Path $repoRoot "tmp\fnh-supplied-source\FNH"
$renderRoot = Join-Path $repoRoot "tmp\fnh-source-render"
$outputRoot = Join-Path $repoRoot "public\fnh\past-paper-figures"
$manifestPath = Join-Path $repoRoot "src\fnh\data\fnhHistoricalSourceFigureManifest.json"

if (-not (Test-Path -LiteralPath $sourceRoot)) {
  throw "Source PDFs are missing. Extract the supplied FNH.zip to tmp\fnh-supplied-source first."
}
$pdftoppm = (Get-Command pdftoppm -ErrorAction Stop).Source
$manifest = Get-Content -LiteralPath $manifestPath -Raw | ConvertFrom-Json
New-Item -ItemType Directory -Force -Path $renderRoot,$outputRoot | Out-Null
Add-Type -AssemblyName System.Drawing

$pages = $manifest | Group-Object { "P$($_.paper)-$($_.year)-$($_.page)" }
foreach ($pageGroup in $pages) {
  $entry = $pageGroup.Group[0]
  $paperLabel = "Paper_$($entry.paper)"
  $pdfName = "CSEC_FNH_${paperLabel}_-_May_June_$($entry.year).pdf"
  $pdfPath = Join-Path $sourceRoot $pdfName
  if (-not (Test-Path -LiteralPath $pdfPath)) {
    throw "Missing source paper for $($entry.year) Paper $($entry.paper): $pdfName"
  }
  $pageImage = Join-Path $renderRoot "fnh-$($entry.year)-p$($entry.paper)-page-$($entry.page)-$($Dpi)dpi.png"
  if (-not (Test-Path -LiteralPath $pageImage)) {
    & $pdftoppm -f ([int]$entry.page) -l ([int]$entry.page) -singlefile -r $Dpi -png $pdfPath ($pageImage -replace '\.png$','') | Out-Null
    if ($LASTEXITCODE -ne 0 -or -not (Test-Path -LiteralPath $pageImage)) {
      throw "Could not render $pdfName, page $($entry.page)."
    }
  }
}

foreach ($entry in $manifest) {
  $pageImage = Join-Path $renderRoot "fnh-$($entry.year)-p$($entry.paper)-page-$($entry.page)-$($Dpi)dpi.png"
  $bitmap = [System.Drawing.Bitmap]::FromFile($pageImage)
  try {
    $x = [int][Math]::Floor($bitmap.Width * [double]$entry.rect[0])
    $y = [int][Math]::Floor($bitmap.Height * [double]$entry.rect[1])
    $width = [int][Math]::Ceiling($bitmap.Width * [double]$entry.rect[2])
    $height = [int][Math]::Ceiling($bitmap.Height * [double]$entry.rect[3])
    if ($x -lt 0 -or $y -lt 0 -or $width -lt 1 -or $height -lt 1 -or $x+$width -gt $bitmap.Width -or $y+$height -gt $bitmap.Height) {
      throw "Crop bounds are outside the rendered page for $($entry.id)."
    }
    $crop = $bitmap.Clone([System.Drawing.Rectangle]::new($x,$y,$width,$height),$bitmap.PixelFormat)
    try {
      $filename = "fnh-p$($entry.paper)-$($entry.year)-$($entry.id).png"
      $crop.Save((Join-Path $outputRoot $filename),[System.Drawing.Imaging.ImageFormat]::Png)
    } finally { $crop.Dispose() }
  } finally { $bitmap.Dispose() }
}

Write-Output "Cropped $($manifest.Count) figures from $($pages.Count) supplied source pages at $Dpi dpi."
