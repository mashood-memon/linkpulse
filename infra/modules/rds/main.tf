# Security Group for the Database
module "security_group" {
  source  = "terraform-aws-modules/security-group/aws"
  version = "~> 5.0"

  name        = "linkpulse-${var.env}-rds-sg"
  description = "Security group for PostgreSQL RDS"
  vpc_id      = var.vpc_id

  # Ingress rule: allow traffic from EKS cluster nodes
  ingress_with_source_security_group_id = [
    {
      from_port                = 5432
      to_port                  = 5432
      protocol                 = "tcp"
      description              = "PostgreSQL access from within EKS cluster"
      source_security_group_id = var.eks_cluster_security_group_id
    },
  ]
}

module "db" {
  source  = "terraform-aws-modules/rds/aws"
  version = "~> 6.0"

  identifier = "linkpulse-${var.env}"

  engine               = "postgres"
  engine_version       = "16"
  family               = "postgres16" # DB parameter group
  major_engine_version = "16"         # DB option group
  instance_class       = "db.t3.micro"

  allocated_storage     = 20
  max_allocated_storage = 100

  db_name  = "linkpulse"
  username = "postgres"
  port     = 5432

  # Let AWS handle the password (creates a secret in Secrets Manager)
  manage_master_user_password = true

  multi_az               = false # Single AZ for cost-saving demo
  db_subnet_group_name   = var.database_subnet_group_name
  vpc_security_group_ids = [module.security_group.security_group_id]

  maintenance_window = "Mon:00:00-Mon:03:00"
  backup_window      = "03:00-06:00"

  # Disable backups and protection for easy teardown in demo
  backup_retention_period = 0
  skip_final_snapshot     = true
  deletion_protection     = false
}
