# Sangten Strapi Backend

Backend API for Sangten platform built with Strapi CMS.

## 🏗️ Tech Stack

- **Framework**: Strapi v5.15.0
- **Database**: PostgreSQL (AWS RDS)
- **File Storage**: AWS S3
- **Email**: Nodemailer (Gmail SMTP)
- **Runtime**: Node.js 18-22

## 🌐 Production URLs

- **Frontend**: https://sangtay.vn
- **API**: Port 1337
- **Admin Panel**: http://your-domain/admin

## 📦 Installation

```bash
# Install dependencies
npm install

# Configure environment
cp .env.example .env

# Run development server
npm run dev

# Build for production
npm run build
npm start
```

## 🔑 Environment Variables

Required environment variables (see `.env.production`):

```bash
HOST=0.0.0.0
PORT=1337

# Security
APP_KEYS=...
API_TOKEN_SALT=...
ADMIN_JWT_SECRET=...
JWT_SECRET=...
TRANSFER_TOKEN_SALT=...
ENCRYPTION_KEY=...

# Database (PostgreSQL)
DATABASE_CLIENT=postgres
DATABASE_HOST=...
DATABASE_PORT=5432
DATABASE_NAME=...
DATABASE_USERNAME=...
DATABASE_PASSWORD=...

# AWS S3
AWS_ACCESS_KEY_ID=...
AWS_ACCESS_SECRET=...
AWS_REGION=ap-southeast-1
AWS_BUCKET=...
```

## 🚀 Deployment Options

### 1. **Strapi Cloud** ⭐ (Recommended - Managed Hosting)

The easiest and recommended way to deploy this project.

**Steps:**
1. Sign up at https://cloud.strapi.io
2. Connect your GitHub repository
3. Select `main` branch
4. Add environment variables from `.env.production`
5. Click "Deploy"

**Environment Variables to add:**
```
NODE_ENV=production
HOST=0.0.0.0
PORT=1337

# Database
DATABASE_CLIENT=postgres
DATABASE_HOST=sangten-db.c96gosku2wzg.ap-southeast-1.rds.amazonaws.com
DATABASE_PORT=5432
DATABASE_NAME=postgres
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=ciR8uz93uLI4w9EVQbPH
DATABASE_SSL=false

# Secrets
APP_KEYS=0YYBezSPYh26H21MUqrAlw==,TZRBXyMr6ijFRsyF7RYbww==,otz4dWtQwvbQPxpvs7Gjbg==,x4oUupDfzuVYjBJn3IAo1Q==
API_TOKEN_SALT=fOj80q9dWxj5ppouXKGhJA==
ADMIN_JWT_SECRET=8wDWRbPpr5kzJ7+ZU+ADSA==
JWT_SECRET=gYkzKNonQ9zrCXLMXkSdsQ==
TRANSFER_TOKEN_SALT=+R+i4Z4bSkaNbarrZsRFQg==
ENCRYPTION_KEY=cRRnxpt51pGn9+f8YQ/p1A==

# AWS S3
AWS_ACCESS_KEY_ID=your_aws_access_key_id
AWS_ACCESS_SECRET=your_aws_secret_access_key
AWS_REGION=ap-southeast-1
AWS_BUCKET=sangtay
```

**After deployment:**
- Update [config/middlewares.ts](config/middlewares.ts) CORS origins with your Strapi Cloud URL
- Update frontend API endpoint to the Strapi Cloud URL

**Advantages:**
- ✅ Fully managed (no server maintenance)
- ✅ Auto-scaling and auto-deployments
- ✅ Automatic SSL/TLS certificates
- ✅ Built-in backups and disaster recovery
- ✅ CI/CD integration with GitHub

---

### 2. **PM2 (Local/VPS)**

For deploying on your own server or VPS using PM2.

```bash
npm install -g pm2
npm run build
pm2 start ecosystem.config.js
pm2 save
```

## 📡 API Endpoints

### Content Types
- `/api/listings` - Business listings
- `/api/articles` - Blog articles
- `/api/categories` - Categories
- `/api/areas` - Geographic areas
- `/api/reviews` - User reviews
- `/api/authors` - Article authors
- `/api/inquiries` - Contact forms
- `/api/likes` - User favorites
- `/api/views` - Analytics
- `/api/homepage` - Homepage content
- `/api/global` - Global settings
- `/api/about` - About page

### Custom Endpoints
- `POST /api/register-upload` - Register file upload
- `GET /api/upload-url` - Generate presigned S3 URL

### Authentication
- `POST /api/auth/local` - Login
- `POST /api/auth/local/register` - Register
- `/api/users` - User management

## 🛠️ Development Commands

```bash
# Start development server
npm run dev

# Build admin panel
npm run build

# Start production server
npm start

# Open Strapi console
npm run console

# Seed example data
npm run seed:example
```

## 📂 Project Structure

```
src/
├── api/              # API endpoints
│   ├── listing/      # Business listings
│   ├── article/      # Blog articles
│   └── ...
├── components/       # Reusable components
├── extensions/       # Plugin extensions
└── index.ts          # Entry point

config/
├── database.ts       # Database config
├── server.ts         # Server config
├── plugins.ts        # Plugin config (S3, Email)
└── middlewares.ts    # CORS, Security
```

## 🔒 Admin Panel

Access the admin panel at `http://localhost:1337/admin`

**Default Admin:**
- Email: codybmcm@gmail.com
- Password: Sangtay8899@

## 📝 License

Private - Sangten Platform
