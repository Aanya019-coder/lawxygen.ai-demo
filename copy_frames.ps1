for ($i = 1; $i -le 40; $i++) {
    $srcNum = $i.ToString("000")
    $destNum = $i - 1
    $src = "..\ezgif-frame-$srcNum.jpg"
    $dest = "public\frames\frame_$destNum.jpg"
    if (Test-Path $src) {
        Copy-Item $src $dest -Force
    } else {
        Write-Host "File not found: $src"
    }
}
