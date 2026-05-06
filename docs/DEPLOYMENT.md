# Valor Lift Services - Deployment Guide

Complete step-by-step guide to deploy the full-stack application to production.

## 📋 Prerequisites

- Git
- Docker (for containerized deployment)
- Cloud account (AWS, Heroku, Render, etc.)
- Domain name (optional but recommended)

---

## 🚀 Backend Deployment

### Option 1: Render (Recommended for beginners)

#### Step 1: Build JAR File

```bash
cd backend
mvn clean package -DskipTests
```

#### Step 2: Create Render Account
- Go to [render.com](https://render.com)
- Sign up with GitHub account

#### Step 3: Create New Web Service
- Click "New +" → "Web Service"
- Connect your GitHub repository
- Select the repository

#### Step 4: Configure Service
- **Name**: valor-lift-backend
- **Environment**: Java
- **Build Command**: `mvn clean install`
- **Start Command**: `java -jar target/valor-lift-services-api-1.0.0.jar`

#### Step 5: Set Environment Variables
```
SPRING_DATASOURCE_URL=jdbc:mysql://[MYSQL_HOST]:3306/valor_lift_db
SPRING_DATASOURCE_USERNAME=root
SPRING_DATASOURCE_PASSWORD=your-password
JWT_SECRET=your-256-bit-secret-key
SPRING_MAIL_USERNAME=your-email@gmail.com
SPRING_MAIL_PASSWORD=your-app-password
```

#### Step 6: Deploy
- Click "Create Web Service"
- Wait for deployment to complete
- Access at: https://valor-lift-backend.onrender.com

### Option 2: AWS EC2

#### Step 1: Launch EC2 Instance
```bash
# SSH into instance
ssh -i key.pem ubuntu@your-instance-ip

# Update system
sudo apt update && sudo apt upgrade -y

# Install Java
sudo apt install openjdk-17-jre-headless -y

# Install MySQL
sudo apt install mysql-server -y

# Create database
mysql -u root -p < valor_lift_schema.sql
```

#### Step 2: Upload and Run
```bash
# Upload JAR
scp -i key.pem target/valor-lift-api-1.0.0.jar ubuntu@your-instance:/home/ubuntu/

# Run application
java -jar valor-lift-api-1.0.0.jar \
  --spring.datasource.url=jdbc:mysql://localhost:3306/valor_lift_db \
  --spring.datasource.username=root \
  --spring.datasource.password=password \
  --server.port=8080
```

### Option 3: Docker + AWS ECS

#### Step 1: Create Dockerfile

In `backend/`:

```dockerfile
FROM openjdk:17-jdk-slim
WORKDIR /app
COPY target/valor-lift-api-1.0.0.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

#### Step 2: Build Docker Image

```bash
docker build -t valor-lift-backend:latest .
docker tag valor-lift-backend:latest your-account.dkr.ecr.us-east-1.amazonaws.com/valor-lift-backend:latest
docker push your-account.dkr.ecr.us-east-1.amazonaws.com/valor-lift-backend:latest
```

#### Step 3: Deploy on ECS
- Create ECS cluster
- Create task definition with Docker image
- Create service
- Configure load balancer

---

## 🎨 Frontend Deployment

### Option 1: Vercel (Recommended)

#### Step 1: Build Application

```bash
cd frontend
npm run build
```

#### Step 2: Create Vercel Account
- Go to [vercel.com](https://vercel.com)
- Sign in with GitHub

#### Step 3: Import Project
- Click "Add New" → "Project"
- Select your GitHub repository
- Click "Import"

#### Step 4: Configure Project
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

#### Step 5: Set Environment Variables
```
VITE_API_URL=https://valor-lift-backend.onrender.com/api
```

#### Step 6: Deploy
- Click "Deploy"
- Access at: https://valor-lift-frontend.vercel.app

### Option 2: Netlify

#### Step 1: Build Application

```bash
npm run build
```

#### Step 2: Deploy
- Go to [netlify.com](https://netlify.com)
- Drag and drop `dist` folder
- Or connect GitHub repository

### Option 3: AWS S3 + CloudFront

#### Step 1: Build Application

```bash
npm run build
```

#### Step 2: Create S3 Bucket
```bash
aws s3 mb s3://valor-lift-frontend

# Enable static website hosting
aws s3api put-bucket-website \
  --bucket valor-lift-frontend \
  --website-configuration file://website.json
```

#### Step 3: Upload Files
```bash
aws s3 sync dist/ s3://valor-lift-frontend --delete
```

#### Step 4: Create CloudFront Distribution
- Create CloudFront distribution
- Point to S3 bucket
- Enable SSL certificate

---

## 🗄️ Database Setup

### MySQL on AWS RDS

#### Step 1: Create RDS Instance
```bash
# Using AWS Console:
# 1. Go to RDS → Create Database
# 2. Select MySQL 8.0
# 3. Configure DB instance identifier, master username, password
# 4. Enable public accessibility
# 5. Create
```

#### Step 2: Import Schema

```bash
mysql -h your-rds-endpoint.us-east-1.rds.amazonaws.com \
  -u admin -p valor_lift_db < valor_lift_schema.sql
```

#### Step 3: Update Backend Config

```properties
spring.datasource.url=jdbc:mysql://your-rds-endpoint:3306/valor_lift_db
spring.datasource.username=admin
spring.datasource.password=your-password
```

---

## 🔒 SSL/TLS Certificate

### Let's Encrypt (Free)

```bash
# Using Certbot
sudo apt install certbot python3-certbot-nginx -y

# Generate certificate
sudo certbot certonly --standalone -d yourdomain.com

# Configure Nginx
server {
  listen 443 ssl;
  server_name yourdomain.com;
  
  ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
}
```

---

## 📧 Email Configuration

### Gmail SMTP

#### Step 1: Enable 2FA on Gmail Account

#### Step 2: Generate App Password
- Go to [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
- Generate password for "Mail" and "Windows Computer"
- Copy the 16-character password

#### Step 3: Update Configuration

```properties
spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=your-email@gmail.com
spring.mail.password=your-app-password
spring.mail.properties.mail.smtp.auth=true
spring.mail.properties.mail.smtp.starttls.enable=true
```

---

## 📊 Monitoring & Logging

### CloudWatch (AWS)

```bash
# View logs
aws logs tail /aws/lambda/valor-lift-backend --follow
```

### Application Insights (Azure)

- Add Application Insights to Spring Boot
- Configure instrumentation key
- Monitor performance and errors

---

## 🔄 CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Build Backend
        run: |
          cd backend
          mvn clean package
      
      - name: Build Frontend
        run: |
          cd frontend
          npm install
          npm run build
      
      - name: Deploy to Production
        run: |
          # Add deployment scripts here
          echo "Deploying..."
```

---

## 🧪 Testing in Production

### Health Checks

```bash
# Backend health
curl https://your-api.com/api/health

# Frontend status
curl https://your-frontend.com
```

### Load Testing

```bash
# Using Apache Bench
ab -n 1000 -c 100 https://your-api.com/api/dashboard/kpi
```

---

## 🚨 Common Issues & Solutions

### Issue: Database Connection Failed
**Solution**: 
- Check security groups allow inbound on port 3306
- Verify database credentials
- Ensure database is running

### Issue: CORS Errors
**Solution**:
- Update `SecurityConfig.java` with correct frontend URL
- Clear browser cache
- Check CORS headers in response

### Issue: Slow Performance
**Solution**:
- Enable database connection pooling
- Add caching layer (Redis)
- Optimize API queries
- Use CDN for static assets

### Issue: High Memory Usage
**Solution**:
- Increase JVM heap: `-Xmx1024m`
- Monitor with `jps` and `jstat`
- Profile with JProfiler

---

## 📈 Scaling Strategy

### Horizontal Scaling
- Use load balancer (Nginx, ALB)
- Run multiple backend instances
- Use RDS with read replicas
- Cache with Redis/ElastiCache

### Vertical Scaling
- Upgrade EC2 instance type
- Increase database resources
- Optimize code and queries

---

## 🔐 Security Checklist

- [ ] Enable HTTPS/SSL
- [ ] Use strong JWT secret (256+ bits)
- [ ] Enable CORS only for trusted domains
- [ ] Implement rate limiting
- [ ] Use environment variables for secrets
- [ ] Enable database encryption
- [ ] Regular backups (daily)
- [ ] Monitor for suspicious activity
- [ ] Keep dependencies updated
- [ ] Implement audit logging

---

## 📞 Support & Maintenance

### Regular Maintenance
- Monitor application logs
- Check database performance
- Update dependencies monthly
- Review security advisories

### Disaster Recovery
- Daily automated backups
- Test backup restoration quarterly
- Document recovery procedures
- Maintain backup in different region

---

## 📚 Additional Resources

- [Spring Boot Deployment](https://spring.io/guides/gs/spring-boot/)
- [React Deployment](https://create-react-app.dev/deployment/)
- [AWS Best Practices](https://aws.amazon.com/documentation/)
- [Docker Documentation](https://docs.docker.com/)
