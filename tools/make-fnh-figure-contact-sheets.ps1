param([int]$Columns = 3, [int]$CellWidth = 360, [int]$CellHeight = 230)
$ErrorActionPreference = "Stop"
$root = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$manifest = Get-Content (Join-Path $root "src/fnh/data/fnhHistoricalSourceFigureManifest.json") -Raw | ConvertFrom-Json
$output = Join-Path $root "tmp/fnh-source-figure-contact"
New-Item -ItemType Directory -Force -Path $output | Out-Null
Add-Type -AssemblyName System.Drawing
$itemsPerSheet = 18
for ($start = 0; $start -lt $manifest.Count; $start += $itemsPerSheet) {
  $set = @($manifest | Select-Object -Skip $start -First $itemsPerSheet)
  $rows = [Math]::Ceiling($set.Count / $Columns)
  $sheet = [System.Drawing.Bitmap]::new($Columns * $CellWidth, $rows * $CellHeight)
  $graphics = [System.Drawing.Graphics]::FromImage($sheet)
  $graphics.Clear([System.Drawing.Color]::White)
  $font = [System.Drawing.Font]::new("Arial", 11)
  try {
    for ($i = 0; $i -lt $set.Count; $i++) {
      $entry = $set[$i]
      $path = Join-Path $root "public/fnh/past-paper-figures/fnh-p$($entry.paper)-$($entry.year)-$($entry.id).png"
      $x = ($i % $Columns) * $CellWidth
      $y = [Math]::Floor($i / $Columns) * $CellHeight
      if (Test-Path $path) {
        $image = [System.Drawing.Image]::FromFile($path)
        try {
          $maxWidth = $CellWidth - 12; $maxHeight = $CellHeight - 38
          $scale = [Math]::Min($maxWidth / $image.Width, $maxHeight / $image.Height)
          $w = [int]($image.Width * $scale); $h = [int]($image.Height * $scale)
          $graphics.DrawImage($image, $x + 6, $y + 4, $w, $h)
        } finally { $image.Dispose() }
      } else { $graphics.DrawString("MISSING IMAGE", $font, [System.Drawing.Brushes]::Red, $x + 8, $y + 8) }
      $graphics.DrawString("P$($entry.paper) $($entry.year) · $($entry.id)", $font, [System.Drawing.Brushes]::Black, $x + 6, $y + $CellHeight - 26)
    }
    $sheet.Save((Join-Path $output ("figures-{0}.jpg" -f [int]($start / $itemsPerSheet))), [System.Drawing.Imaging.ImageFormat]::Jpeg)
  } finally { $font.Dispose(); $graphics.Dispose(); $sheet.Dispose() }
}
Write-Output "Created review sheets in $output"
