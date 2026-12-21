# ------------------------------------------------------------------------------
# Remote Terraform State S3 Bucket (supports Terraform >= 1.10 native lockfile)
# ------------------------------------------------------------------------------
resource "aws_s3_bucket" "tfstate" {
  bucket = var.state_bucket_name

  lifecycle {
    prevent_destroy = true
  }
}

resource "aws_s3_bucket_versioning" "tfstate" {
  bucket = aws_s3_bucket.tfstate.id

  versioning_configuration {
    status = "Enabled"
  }
}

resource "aws_s3_bucket_server_side_encryption_configuration" "tfstate" {
  bucket = aws_s3_bucket.tfstate.id

  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
  }
}

resource "aws_s3_bucket_public_access_block" "tfstate" {
  bucket = aws_s3_bucket.tfstate.id

  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

resource "aws_s3_bucket_lifecycle_configuration" "tfstate" {
  bucket = aws_s3_bucket.tfstate.id

  rule {
    id     = "abort-incomplete-multipart-uploads"
    status = "Enabled"

    filter {}

    abort_incomplete_multipart_upload {
      days_after_initiation = 7
    }
  }
}

# ------------------------------------------------------------------------------
# GitHub Actions OIDC Identity Provider
# ------------------------------------------------------------------------------
resource "aws_iam_openid_connect_provider" "github" {
  url             = "https://token.actions.githubusercontent.com"
  client_id_list  = ["sts.amazonaws.com"]
  thumbprint_list = var.github_oidc_thumbprints
}

# ------------------------------------------------------------------------------
# Shared Route 53 Public Hosted Zone (air-robotics.ai)
# ------------------------------------------------------------------------------
resource "aws_route53_zone" "primary" {
  name    = var.domain_name
  comment = "Managed by Terraform for Air Robotics (${var.domain_name})"
}

# ------------------------------------------------------------------------------
# Google Workspace Email DNS (MX, SPF, and optional DKIM)
# ------------------------------------------------------------------------------
resource "aws_route53_record" "google_workspace_mx" {
  zone_id = aws_route53_zone.primary.zone_id
  name    = var.domain_name
  type    = "MX"
  ttl     = 300
  records = ["1 smtp.google.com."]
}

resource "aws_route53_record" "root_txt" {
  zone_id = aws_route53_zone.primary.zone_id
  name    = var.domain_name
  type    = "TXT"
  ttl     = 300
  records = concat(
    ["v=spf1 include:_spf.google.com ~all"],
    var.additional_root_txt_records,
  )
}

resource "aws_route53_record" "google_workspace_dkim" {
  count   = var.google_dkim_txt_value != "" ? 1 : 0
  zone_id = aws_route53_zone.primary.zone_id
  name    = "${var.google_dkim_selector}._domainkey.${var.domain_name}"
  type    = "TXT"
  ttl     = 300
  records = [join("\"\"", regexall(".{1,255}", var.google_dkim_txt_value))]
}
