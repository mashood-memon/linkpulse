variable "environment" {
  type        = string
  description = "The deployment environment (e.g., staging, prod)"
  default     = "staging"
}

variable "region" {
  type        = string
  description = "AWS region"
  default     = "us-east-1"
}
