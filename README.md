# 💎 Zaverat Jewellers – Cloud E-Commerce Application (AWS)

## 📌 Project Title
Zaverat Jewellers Cloud-Based E-Commerce System

---

## 📖 Project Overview

Zaverat Jewellers is a premium jewellery e-commerce platform developed using Amazon Web Services (AWS).  

The project demonstrates how a traditional jewellery business can migrate to a scalable and secure cloud-based infrastructure using serverless architecture.

This application is designed and deployed using AWS Free Tier services.

---

## 🎯 Business Objective

The objective of this project is:

- To build an online jewellery store
- To increase business reach through digital presence
- To manage products and orders securely in cloud
- To create a professional brand image

---

## 🏗️ Cloud Architecture

The application follows a serverless cloud architecture:

- Amazon S3 – Static website hosting
- Amazon CloudFront – Content delivery & HTTPS
- AWS Lambda – Backend business logic
- Amazon API Gateway – REST API management
- Amazon DynamoDB – NoSQL database
- Amazon Cognito – Authentication & authorization

---

## 🔁 Application Workflow

1. User accesses website via CloudFront.
2. Static files are served from S3.
3. Frontend sends API request to API Gateway.
4. API Gateway triggers Lambda functions.
5. Lambda interacts with DynamoDB.
6. Data is returned as JSON response.
7. Website dynamically displays products & orders.

---

## 🛠️ AWS Services Used

- Amazon S3
- Amazon CloudFront
- AWS Lambda
- Amazon API Gateway
- Amazon DynamoDB
- Amazon Cognito
- IAM Roles & Policies

---

## 📂 Project Structure
zaverat-jewellers-cloud-ecommerce-aws/
│
├── 1_documentation/
├── 2_frontend/
├── 3_backend/
├── 4_database/
├── 5_architecture/
└── README.md

---

## 💡 Key Features

✔ Dynamic product listing  
✔ Order placement system  
✔ Serverless backend  
✔ Secure REST APIs  
✔ Cloud-based NoSQL database  
✔ CDN-enabled global access  
✔ Free Tier optimized deployment  

---

## 🔐 Security Implementation

- Cognito-based API authorization
- IAM role-based Lambda permissions
- Secure S3 bucket policies
- HTTPS distribution using CloudFront

---

## 💰 Cost Optimization

All services used are within AWS Free Tier limits.  
Resources can be deleted after project completion to avoid billing.

---

## 👨‍💻 Developed By

Name: [Your Name]  
Course: Cloud Computing  
Project Type: Practical CIE  
Year: 2026  

---

## 📌 Conclusion

This project demonstrates practical implementation of cloud computing concepts using AWS services to build a scalable and secure e-commerce platform for Zaverat Jewellers.