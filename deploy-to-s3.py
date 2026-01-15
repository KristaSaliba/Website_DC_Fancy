#!/usr/bin/env python3
"""
Deploy Next.js static export to S3 bucket
Usage: python deploy-to-s3.py
"""

import os
import mimetypes
from pathlib import Path

try:
    import boto3
    from botocore.exceptions import ClientError
except ImportError:
    print("Error: boto3 is not installed.")
    print("Install it with: pip install boto3")
    exit(1)

# Configuration
BUCKET_NAME = "4482721SH"
OUT_DIR = "out"

def get_content_type(file_path):
    """Determine the content type of a file"""
    content_type, _ = mimetypes.guess_type(file_path)
    if content_type is None:
        return 'application/octet-stream'
    return content_type

def upload_directory_to_s3(local_directory, bucket_name):
    """Upload all files from a directory to S3"""
    s3_client = boto3.client('s3')

    local_path = Path(local_directory)

    if not local_path.exists():
        print(f"Error: Directory '{local_directory}' does not exist")
        return False

    print(f"Starting upload to S3 bucket: {bucket_name}")
    print(f"Uploading files from: {local_directory}")

    uploaded_count = 0
    error_count = 0

    for file_path in local_path.rglob('*'):
        if file_path.is_file():
            # Calculate the S3 key (path in bucket)
            relative_path = file_path.relative_to(local_path)
            s3_key = str(relative_path).replace('\\', '/')

            # Get content type
            content_type = get_content_type(str(file_path))

            try:
                # Upload file
                extra_args = {'ContentType': content_type}

                # Add cache control for different file types
                if file_path.suffix in ['.html', '.htm']:
                    extra_args['CacheControl'] = 'no-cache'
                elif file_path.suffix in ['.js', '.css', '.json']:
                    extra_args['CacheControl'] = 'public, max-age=31536000, immutable'
                elif file_path.suffix in ['.jpg', '.jpeg', '.png', '.gif', '.svg', '.ico', '.webp']:
                    extra_args['CacheControl'] = 'public, max-age=31536000, immutable'

                s3_client.upload_file(
                    str(file_path),
                    bucket_name,
                    s3_key,
                    ExtraArgs=extra_args
                )

                print(f"✓ Uploaded: {s3_key}")
                uploaded_count += 1

            except ClientError as e:
                print(f"✗ Error uploading {s3_key}: {e}")
                error_count += 1
            except Exception as e:
                print(f"✗ Unexpected error uploading {s3_key}: {e}")
                error_count += 1

    print(f"\n{'='*50}")
    print(f"Upload complete!")
    print(f"Successfully uploaded: {uploaded_count} files")
    if error_count > 0:
        print(f"Errors: {error_count} files")
    print(f"{'='*50}")

    return error_count == 0

def main():
    """Main deployment function"""
    print("Darius Cubed Website Deployment")
    print("="*50)

    # Check if out directory exists
    if not os.path.exists(OUT_DIR):
        print(f"Error: '{OUT_DIR}' directory not found")
        print("Please run 'npm run build' first")
        return

    # Upload to S3
    success = upload_directory_to_s3(OUT_DIR, BUCKET_NAME)

    if success:
        print("\n✓ Deployment successful!")
        print(f"Your website should be available at:")
        print(f"http://{BUCKET_NAME}.s3-website-us-east-1.amazonaws.com")
    else:
        print("\n✗ Deployment completed with errors")

if __name__ == "__main__":
    main()
