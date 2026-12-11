$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$dreamIconDirectory = Join-Path (Split-Path -Parent $PSScriptRoot) 'icons'
New-Item -ItemType Directory -Path $dreamIconDirectory -Force | Out-Null
foreach ($dreamSize in @(180,192,512)) {
    $dreamBitmap = New-Object System.Drawing.Bitmap -ArgumentList $dreamSize,$dreamSize
    $dreamGraphics = [System.Drawing.Graphics]::FromImage($dreamBitmap)
    $dreamGraphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $dreamGraphics.Clear([System.Drawing.ColorTranslator]::FromHtml('#183e36'))
    $dreamScale = [single]($dreamSize / 512.0)
    $dreamGraphics.ScaleTransform($dreamScale,$dreamScale)
    $dreamPen = New-Object System.Drawing.Pen -ArgumentList ([System.Drawing.ColorTranslator]::FromHtml('#f2ead4')),9
    $dreamPen.StartCap = $dreamPen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
    $dreamRoof = [System.Drawing.PointF[]]@((New-Object System.Drawing.PointF -ArgumentList 148,196),(New-Object System.Drawing.PointF -ArgumentList 256,142),(New-Object System.Drawing.PointF -ArgumentList 364,196))
    $dreamGraphics.DrawLines($dreamPen,$dreamRoof)
    $dreamGraphics.DrawLine($dreamPen,148,210,364,210)
    foreach ($dreamX in @(170,227,285,342)) { $dreamGraphics.DrawLine($dreamPen,$dreamX,230,$dreamX,350) }
    $dreamGraphics.DrawLine($dreamPen,148,371,364,371)
    $dreamFont = New-Object System.Drawing.Font -ArgumentList 'Segoe UI',40,([System.Drawing.FontStyle]::Regular),([System.Drawing.GraphicsUnit]::Pixel)
    $dreamBrush = New-Object System.Drawing.SolidBrush -ArgumentList ([System.Drawing.ColorTranslator]::FromHtml('#e4b65f'))
    $dreamFormat = New-Object System.Drawing.StringFormat
    $dreamFormat.Alignment = [System.Drawing.StringAlignment]::Center
    $dreamGraphics.DrawString('DREAM',$dreamFont,$dreamBrush,([single]256),([single]392),$dreamFormat)
    $dreamName = if ($dreamSize -eq 180) { 'apple-touch-icon.png' } else { "icon-$dreamSize.png" }
    $dreamBitmap.Save((Join-Path $dreamIconDirectory $dreamName),[System.Drawing.Imaging.ImageFormat]::Png)
    $dreamFormat.Dispose(); $dreamBrush.Dispose(); $dreamFont.Dispose(); $dreamPen.Dispose(); $dreamGraphics.Dispose(); $dreamBitmap.Dispose()
}
Copy-Item -LiteralPath (Join-Path $dreamIconDirectory 'icon-512.png') -Destination (Join-Path $dreamIconDirectory 'icon-maskable-512.png') -Force
Write-Output 'Generated 180, 192 and 512 px icons, with a mask-safe composition.'
