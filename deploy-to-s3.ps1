# Deploy Next.js static export to S3
# Usage: .\deploy-to-s3.ps1

$BucketName = "4482721SH"
$OutDir = "out"
$Region = "us-east-1"

Write-Host "Darius Cubed Website Deployment" -ForegroundColor Cyan
Write-Host "=" * 50

# Check if AWS Tools for PowerShell is installed
if (-not (Get-Module -ListAvailable -Name AWS.Tools.S3)) {
    Write-Host "AWS Tools for PowerShell is not installed." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "To install, run:" -ForegroundColor Yellow
    Write-Host "Install-Module -Name AWS.Tools.S3 -Force -AllowClobber" -ForegroundColor Green
    Write-Host ""
    Write-Host "Or install AWS CLI instead:" -ForegroundColor Yellow
    Write-Host "winget install Amazon.AWSCLI" -ForegroundColor Green
    exit 1
}

# Import the module
Import-Module AWS.Tools.S3

# Check if out directory exists
if (-not (Test-Path $OutDir)) {
    Write-Host "Error: '$OutDir' directory not found" -ForegroundColor Red
    Write-Host "Please run 'npm run build' first" -ForegroundColor Yellow
    exit 1
}

Write-Host "Starting upload to S3 bucket: $BucketName" -ForegroundColor Cyan
Write-Host "Uploading files from: $OutDir" -ForegroundColor Cyan
Write-Host ""

$uploadedCount = 0
$errorCount = 0

# Get all files in the out directory
$files = Get-ChildItem -Path $OutDir -Recurse -File

foreach ($file in $files) {
    $relativePath = $file.FullName.Substring((Get-Item $OutDir).FullName.Length + 1)
    $s3Key = $relativePath.Replace("\", "/")

    # Determine content type
    $contentType = switch ($file.Extension) {
        ".html" { "text/html" }
        ".htm"  { "text/html" }
        ".css"  { "text/css" }
        ".js"   { "application/javascript" }
        ".json" { "application/json" }
        ".png"  { "image/png" }
        ".jpg"  { "image/jpeg" }
        ".jpeg" { "image/jpeg" }
        ".gif"  { "image/gif" }
        ".svg"  { "image/svg+xml" }
        ".ico"  { "image/x-icon" }
        ".webp" { "image/webp" }
        ".woff" { "font/woff" }
        ".woff2" { "font/woff2" }
        ".ttf"  { "font/ttf" }
        ".eot"  { "application/vnd.ms-fontobject" }
        default { "application/octet-stream" }
    }

    try {
        Write-S3Object `
            -BucketName $BucketName `
            -File $file.FullName `
            -Key $s3Key `
            -ContentType $contentType `
            -Region $Region

        Write-Host "✓ Uploaded: $s3Key" -ForegroundColor Green
        $uploadedCount++
    }
    catch {
        Write-Host "✗ Error uploading $s3Key : $_" -ForegroundColor Red
        $errorCount++
    }
}

Write-Host ""
Write-Host "=" * 50
Write-Host "Upload complete!" -ForegroundColor Cyan
Write-Host "Successfully uploaded: $uploadedCount files" -ForegroundColor Green
if ($errorCount -gt 0) {
    Write-Host "Errors: $errorCount files" -ForegroundColor Red
}
Write-Host "=" * 50
Write-Host ""
Write-Host "Your website should be available at:" -ForegroundColor Cyan
Write-Host "http://$BucketName.s3-website-$Region.amazonaws.com" -ForegroundColor Green
