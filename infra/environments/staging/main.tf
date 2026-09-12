provider "aws" {
  region = var.region
}

module "vpc" {
  source = "../../modules/vpc"
  env    = var.environment
  cidr   = "10.0.0.0/16"
}

module "eks" {
  source     = "../../modules/eks"
  env        = var.environment
  vpc_id     = module.vpc.vpc_id
  subnet_ids = module.vpc.private_subnet_ids
}

module "rds" {
  source                        = "../../modules/rds"
  env                           = var.environment
  vpc_id                        = module.vpc.vpc_id
  database_subnet_group_name    = module.vpc.database_subnet_group_name
  eks_cluster_security_group_id = module.eks.cluster_security_group_id
}
