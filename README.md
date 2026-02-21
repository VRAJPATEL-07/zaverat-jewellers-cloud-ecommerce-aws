# 💎 Zaverat Jewellers – AWS Cloud E-Commerce Website

## 📌 Project Overview

Zaverat Jewellers is a premium cloud-based jewellery e-commerce website developed using Amazon Web Services (AWS).

The project demonstrates how a traditional jewellery business can transition into a scalable and secure online platform using modern cloud technologies.

This application is fully serverless and optimized for AWS Free Tier usage.

---

## 🎯 Business Objective

The primary objective of Zaverat Jewellers is:

- To establish a strong online presence
- To increase customer reach beyond physical store limits
- To enhance brand reputation with a professional digital platform
- To securely manage products and customer orders using cloud infrastructure

---

## 🏗️ Architecture Overview

The application follows a serverless architecture:

- Static Website Hosting using Amazon S3
- Global Content Delivery using Amazon CloudFront
- Backend processing using AWS Lambda
- REST APIs using Amazon API Gateway
- NoSQL Database using Amazon DynamoDB
- Authentication using Amazon Cognito

This architecture ensures:

- High scalability
- High availability
- Secure API access
- Low operational cost
- Easy maintenance

---

## 🛠️ AWS Services Used

### 1️⃣ Amazon S3
Hosts static frontend files including:
- HTML
- CSS
- JavaScript
- Product Images

### 2️⃣ Amazon CloudFront
Used as a CDN to deliver website content globally with low latency and HTTPS security.

### 3️⃣ AWS Lambda
Serverless compute service used to:
- Fetch products
- Add new products
- Place orders
- Retrieve orders
- Generate invoices

### 4️⃣ Amazon API Gateway
Creates RESTful APIs to connect frontend with backend Lambda functions.

### 5️⃣ Amazon DynamoDB
NoSQL database used to store:
- Products data
- Orders data

### 6️⃣ Amazon Cognito
Handles user authentication and secures API endpoints using JWT authorization.

---

## 📂 Project Structure
zaverat-jewellers-aws-cloud-ecommerce/

├── 1_documentation/
├── 2_frontend/
│ ├── index.html
│ ├── products.html
│ ├── cart.html
│ ├── admin.html
│ ├── css/
│ ├── js/
│ └── images/
├── 3_backend/
│ └── lambda_functions/
├── 4_database/
├── 5_architecture/
└── README.md

---

## 💡 Key Features

✔ Premium professional jewellery website UI  
✔ Dynamic product listing from DynamoDB  
✔ Serverless backend architecture  
✔ Secure REST APIs  
✔ Cognito-based authentication  
✔ CloudFront HTTPS distribution  
✔ Free Tier optimized deployment  

---

## 🔐 Security Implementation

- API secured with Cognito Authorizer
- IAM roles assigned to Lambda functions
- Controlled S3 bucket policies
- HTTPS enabled via CloudFront
- JWT-based authentication for protected endpoints

---

## 🚀 Application Workflow

1. User accesses website through CloudFront URL.
2. Frontend loads from Amazon S3.
3. API requests are sent to API Gateway.
4. API Gateway triggers respective Lambda functions.
5. Lambda interacts with DynamoDB.
6. JSON response is returned to frontend.
7. Products and orders are dynamically displayed.

---

## 💰 Cost Optimization Strategy

The project uses AWS Free Tier services:

- Amazon S3 Free Tier
- AWS Lambda Free Tier
- DynamoDB Free Tier capacity
- API Gateway Free Tier limits
- CloudFront within Free Tier usage

All resources can be deleted after submission to prevent billing.

---

## 🧪 Testing & Validation

The system was tested for:

- Product listing functionality
- Order placement
- API connectivity
- Authentication security
- Static hosting
- CDN performance

---

## 📈 Future Enhancements

- Online payment gateway integration
- Advanced admin dashboard
- Product filtering & search
- Email notifications
- PDF invoice generation
- CI/CD automation pipeline

---

## 👨‍💻 Developed By

Name: [Your Name]  
Course: Cloud Computing  
Project Type: Practical CIE Submission  
Year: 2026  

---

## 📌 Conclusion

Zaverat Jewellers demonstrates how cloud computing services can be effectively used to design, deploy, and manage a secure and scalable e-commerce application using AWS.

This project showcases practical implementation of serverless architecture and managed cloud services in a real-world business scenario.

---