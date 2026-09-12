terraform {
  backend "s3" {
    # Replace <YOUR_BUCKET_NAME> with the actual globally unique S3 bucket name you create
    bucket         = "linkpulse-tfstate-a4b3c9"
    key            = "staging/terraform.tfstate"
    region         = "us-east-1"
    
    # Replace <YOUR_DYNAMODB_TABLE_NAME> with the DynamoDB table name you create
    dynamodb_table = "linkpulse-tfstate-lock"
    encrypt        = true
  }
}
