variable "aws_region" {
  description = "Primary AWS region for shared Terraform state and resources."
  type        = string
  default     = "us-east-1"
}

variable "domain_name" {
  description = "Root domain name for the Route 53 public hosted zone."
  type        = string
  default     = "air-robotics.ai"
}

variable "state_bucket_name" {
  description = "Globally unique S3 bucket name for Terraform remote state."
  type        = string
  default     = "air-robotics-website-tfstate"
}

variable "github_oidc_thumbprints" {
  description = "Root CA thumbprints for GitHub Actions OIDC provider."
  type        = list(string)
  default = [
    "6938fd4d98bab03faadb97b34396831e3780aea1",
    "1c58a3a8518e8759bf075b76b750d4f2df264fcd",
  ]
}

variable "google_dkim_selector" {
  description = "Google Workspace DKIM selector prefix (e.g. air -> air._domainkey)."
  type        = string
  default     = "air"
}

variable "google_dkim_txt_value" {
  description = "Google Workspace DKIM TXT value (v=DKIM1; k=rsa; p=...). Public key safe to commit."
  type        = string
  default     = "v=DKIM1; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAqcszZ+aLp1Bl4V3RRgPmLsDX4/JiQlKEjY8L5aPgIJMB1JqAWhHTD5WT3V4GDwojiwwYC9Geqek0Fqzn09/sWYbnlfOrNV2Akb6OwA7JfXhKSt+gck7htmwYH+YTkWBdxPHhXWwZwPNc8arSfGKljchI/9iZHMGUq3KRWcUQS21cbxw9uGDDcH0jjbbWuotZ07KQDoqg/zR1+iLTOFLf0NoWYPZSqSw7lW6ag2I301cZecM/m5HawSwowVWduxhLqI+d0c0aPF7RuEi5LGW4vA63w5uP3EUtbY+Gi4oCl3OuibPACHoOxI45mBNS3B//6LFEkHzU/jwe7V5ti7KP+wIDAQAB"
}

variable "additional_root_txt_records" {
  description = "Optional extra root TXT records (e.g. google-site-verification=...)."
  type        = list(string)
  default     = []
}
