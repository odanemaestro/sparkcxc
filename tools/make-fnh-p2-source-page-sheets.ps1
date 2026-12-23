param([int]$Dpi = 45)
$ErrorActionPreference = "Stop"
$root = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$source = Join-Path $root "tmp/fnh-supplied-source/FNH"
$render = Join-Path $root "tmp/fnh-p2-page-render"
$output = Join-Path $root "tmp/fnh-p2-page-contact"
New-Item -ItemType Directory -Force -Path $render,$output | Out-Null
$pdftoppm = (Get-Command pdftoppm -ErrorAction Stop).Source
Add-Type -AssemblyName System.Drawing
foreach ($year in @(2008,2010,2011,2012,2013,2014,2015,2021,2024,2026)) {
  $pdf = Join-Path $source "CSEC_FNH_Paper_2_-_May_June_$year.pdf"
  $info = & pdfinfo $pdf
  $pageLine = $info | Where-Object { $_ -match '^Pages:' } | Select-Object -First 1
  $count = [int](($pageLine -split ':')[1].Trim())
  $tiles = [System.Collections.Generic.List[string]]::new()
  for ($page = 1; $page -le $count; $page++) {
    $imagePath = Join-Path $render "p2-$year-page-$page.png"
    if (-not (Test-Path $imagePath)) {
      & $pdftoppm -f $page -l $page -singlefile -r $Dpi -png $pdf ($imagePath -replace '\.png$','') | Out-Null
      if ($LASTEXITCODE -ne 0) { throw "Could not render $year P2 page $page" }
    }
    $tiles.Add($imagePath)
  }
  $cols=4; $cw=250; $ch=340; $rows=[Math]::Ceiling($count/$cols)
  $sheet=[System.Drawing.Bitmap]::new($cols*$cw,$rows*$ch); $g=[System.Drawing.Graphics]::FromImage($sheet)
  $g.Clear([System.Drawing.Color]::White); $font=[System.Drawing.Font]::new("Arial",12)
  try {
    for($i=0;$i -lt $tiles.Count;$i++) {
      $im=[System.Drawing.Image]::FromFile($tiles[$i]); $x=($i%$cols)*$cw; $y=[Math]::Floor($i/$cols)*$ch
      try { $scale=[Math]::Min(($cw-10)/$im.Width,($ch-34)/$im.Height); $w=[int]($im.Width*$scale); $h=[int]($im.Height*$scale); $g.DrawImage($im,$x+5,$y+3,$w,$h) }
      finally { $im.Dispose() }
      $g.DrawString("$year Paper 2 · PDF page $($i+1)",$font,[System.Drawing.Brushes]::Black,$x+5,$y+$ch-27)
    }
    $sheet.Save((Join-Path $output "p2-$year.jpg"),[System.Drawing.Imaging.ImageFormat]::Jpeg)
  } finally { $font.Dispose(); $g.Dispose(); $sheet.Dispose() }
}
Write-Output "Created Paper 2 source page sheets in $output"
