# 👑 Zaverat Jewellers – AWS Cloud E-Commerce Website

## 📌 Project Overview

Zaverat Jewellers is a premium cloud-based jewellery e-commerce website developed using Amazon Web Services (AWS).  

The goal of this project is to create a scalable, secure, and professional online platform to showcase and sell luxury jewellery products such as gold necklaces, diamond rings, and bridal collections.

This application demonstrates the use of core AWS cloud services to build a fully functional serverless e-commerce system.

---

## 🎯 Business Objective

The objective of Royal Jewellers is:

- To establish a strong online presence
- To increase sales reach through digital platform
- To create a premium brand reputation
- To securely manage products and orders using cloud infrastructure

---

## 🏗️ Architecture Overview

The application follows a serverless cloud architecture:

- Static Website Hosting using Amazon S3
- Content Delivery using Amazon CloudFront
- Backend APIs using AWS Lambda
- API Management using Amazon API Gateway
- NoSQL Database using Amazon DynamoDB
- Authentication using Amazon Cognito

This architecture ensures:

- High availability
- Scalability
- Low operational cost (Free Tier optimized)
- Secure API access

---

## 🛠️ AWS Services Used

### 1️⃣ Amazon S3
Used to host static frontend files including HTML, CSS, JavaScript, and images.

### 2️⃣ Amazon CloudFront
Used as a Content Delivery Network (CDN) to deliver website content globally with low latency.

### 3️⃣ AWS Lambda
Serverless compute service used to:
- Fetch products
- Add products
- Place orders
- Retrieve orders
- Generate invoices

### 4️⃣ Amazon API Gateway
Provides RESTful APIs to connect frontend with backend Lambda functions.

### 5️⃣ Amazon DynamoDB
NoSQL database used to store:
- Products data
- Orders data

### 6️⃣ Amazon Cognito
Used for secure user authentication and API authorization.

---

## 📂 Project Structure

royal-jewellers-aws-cloud-ecommerce/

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

✔ Premium professional UI  
✔ Dynamic product listing from DynamoDB  
✔ Serverless backend using Lambda  
✔ REST APIs using API Gateway  
✔ Secure authentication using Cognito  
✔ CloudFront CDN integration  
✔ Fully hosted on AWS Free Tier  

---

## 🔐 Security Implementation

- API endpoints secured using Cognito Authorizer
- IAM roles for Lambda execution
- Controlled S3 access policies
- CloudFront secure HTTPS distribution

---

## 🚀 How It Works

1. User accesses website via CloudFront URL.
2. Frontend loads from S3.
3. API calls are sent to API Gateway.
4. API Gateway triggers Lambda functions.
5. Lambda interacts with DynamoDB.
6. Response is returned in JSON format to frontend.
7. Products and orders are dynamically displayed.

---

## 💰 Cost Optimization

This project is designed using AWS Free Tier services:

- S3 Free Tier usage
- Lambda Free Tier executions
- DynamoDB Free Tier capacity
- API Gateway Free Tier limits
- CloudFront within free limits

All resources can be deleted after project completion to avoid billing.

---

## 🧪 Testing

The application was tested for:

- Product listing
- Order placement
- API connectivity
- Secure authentication
- Static website hosting
- CloudFront distribution

---

## 📈 Future Enhancements

- Online payment gateway integration
- Admin dashboard improvements
- Product search & filtering
- Email order confirmation
- Invoice PDF generation
- Deployment automation using CI/CD

---

## 👨‍💻 Developed By

Name: VRAJ PATEL
Course: Cloud Computing  
Project Type: Practical CIE Submission  
Year: 2026  

---

## 📌 Conclusion

zaverat Jewellers demonstrates how modern cloud technologies can be used to build a scalable, secure, and cost-efficient e-commerce platform using AWS services.

This project highlights practical implementation of cloud architecture, serverless computing, and managed database services.

---