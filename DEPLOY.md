# Deployment Guide for Darius Cubed Website

## Build Status
✅ Project has been successfully built! The static files are in the `out` directory.

## Deployment to S3 Bucket: 4482721SH

### Option 1: Using AWS CLI (Recommended)

#### Install AWS CLI
```powershell
winget install Amazon.AWSCLI
```

#### Configure AWS Credentials
```bash
aws configure
```

#### Deploy to S3
```bash
cd "C:\Projects\Website 2\logo-particles-v0-aws (1)"
aws s3 sync out/ s3://4482721SH --delete
```

### Option 2: Using PowerShell Script

#### Install AWS Tools for PowerShell
```powershell
Install-Module -Name AWS.Tools.S3 -Force -AllowClobber
```

#### Configure AWS Credentials
```powershell
Set-AWSCredential -AccessKey YOUR_ACCESS_KEY -SecretKey YOUR_SECRET_KEY -StoreAs default
```

#### Run Deployment Script
```powershell
cd "C:\Projects\Website 2\logo-particles-v0-aws (1)"
.\deploy-to-s3.ps1
```

### Option 3: Using AWS S3 Console (Manual)

1. Go to AWS S3 Console: https://s3.console.aws.amazon.com/
2. Navigate to bucket `4482721SH`
3. Delete old files (optional)
4. Click "Upload"
5. Upload all files from the `out` directory
6. Make sure to maintain the folder structure

### Option 4: Quick AWS CLI Command (After Installation & Configuration)

```bash
cd "C:\Projects\Website 2\logo-particles-v0-aws (1)"
aws s3 sync out/ s3://4482721SH --acl public-read --delete
```

## Post-Deployment

After deployment, your website will be available at:
- http://4482721SH.s3-website-us-east-1.amazonaws.com

Or your custom domain if configured with CloudFront/Route53.

## Files Ready for Deployment

The following files have been built and are ready in the `out` directory:

- `/` - Landing page with particle logo animation
- `/main-site` - Main site home page with glowing scrolling banner
- `/main-site/our-story` - Company story with animated background
- `/main-site/team` - Team page with animated background
- `/main-site/how-we-operate` - Operating principles with animated background
- `/main-site/portfolio` - Portfolio with globe visualization and animated background
- `/main-site/contact` - Contact form

## Recent Updates

✅ Hero page: Added "Investing in" header with glowing neon scrolling banner
✅ Background animations: Copied "Our Story" animation to "How We Operate"
✅ Background animations: Copied "Team" animation to "Portfolio"
✅ Logo: Clean isometric cube design with gold text
✅ All pages compiled successfully

## Build Command

To rebuild if needed:
```bash
npm run build
```

## Important Notes

- The project is configured for static export (`output: 'export'` in next.config.mjs)
- All images are unoptimized for S3 hosting
- TypeScript build errors are ignored for faster builds
- Make sure S3 bucket is configured for static website hosting
- Ensure proper CORS settings if needed
- Set appropriate bucket policies for public access
