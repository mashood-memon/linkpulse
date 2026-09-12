variable "env" {
  description = "Environment name"
  type        = string
}

variable "vpc_id" {
  description = "VPC ID where RDS will be deployed"
  type        = string
}

variable "database_subnet_group_name" {
  description = "Database subnet group name"
  type        = string
}

variable "eks_cluster_security_group_id" {
  description = "Security Group ID of the EKS cluster (to allow DB access)"
  type        = string
}
