# Voice-Vault (text-to-speech)

VoiceVault is a full-stack serverless web application that converts text files into audio files using AWS cloud services. Users upload text files through a web interface, which are automatically processed and converted into audio files stored securely in the cloud and made available for download. The AWS infrastructure for this project was provisioned and managed using Terraform, ensuring reproducible, scalable, and secure deployments.

Live Demo: https://d4qejj20t2b30.cloudfront.net/

## Features

- Upload text files through a web interface
- Automatic text-to-audio conversion using AWS Lambda
- Secure storage using separate S3 input and output buckets
- Download generated audio files via pre-signed URLs
- Time-limited (1-hour) access to private resources for improved security
- Scalable, fully serverless architecture

## Tech Stack

**Frontend:** React, Vite, JavaScript

**Backend + Cloud:**

- Terraform
- AWS Lambda
- Amazon S3 (Input & Output Buckets)
- Amazon API Gateway
- AWS IAM
- AWS CloudFront
- AWS CloudWatch

## System Architecture

<img src='./src/assets/images/voicevault_diagram.png' title='Architecture Diagram' alt='architecture-diagram' />

## Security

- Pre-signed URLs are used for uploads and downloads
- URLs expire after 1 hour, limiting access to private S3 resources
- IAM roles enforce least-privilege access
- No AWS credentials are exposed on the client side

## Deployment

- Frontend deployed on AWS S3
- Content delivered via AWS CloudFront for low-latency access
- Backend implemented using AWS Lambda and API Gateway
- Logging and monitoring handled with AWS CloudWatch

## What I Learned

- Designing event-driven serverless architectures
- Implementing secure file uploads and downloads using S3 pre-signed URLs
- Integrating React frontends with AWS API Gateway
- Automating file processing with S3-triggered Lambda functions
- Managing cloud permissions, logging, and monitoring with IAM and CloudWatch
- Provisioning and managing cloud infrastructure with Terraform

## Future Improvements

- Support for additional file formats
- Use AI to convert different types of lecture notes into natural speech scripts
- User authentication and file history
- Metadata storage using DynamoDB
- UI/UX enhancements

## License

[MIT](https://github.com/something0412/voice-vault/blob/main/LICENSE)
