# Next.js Application Template

A production-ready Next.js application template with automated CI/CD deployment to Google Cloud Run.

> **📦 This is an application template to be used with [website-iaas-template](https://github.com/santiagoapp/website-iaas-template)**

---

## 🚀 Quick Start

### **1. Use This Template**

Click the "Use this template" button above to create your own repository.

### **2. Local Development**

```bash
# Clone your new repository
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME

# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000
```

### **3. Set Up Infrastructure**

Before deploying, you need to set up the infrastructure using [website-iaas-template](https://github.com/santiagoapp/website-iaas-template):

```bash
# Clone the infrastructure template
git clone https://github.com/santiagoapp/website-iaas-template.git
cd website-iaas-template

# Run automated setup (creates GCP projects, GitHub secrets, etc.)
./RUN_THIS_SETUP.sh YOUR_GITHUB_TOKEN
```

This will automatically:
- ✅ Create GCP projects (dev and prod)
- ✅ Set up GitHub environments and secrets
- ✅ Configure Cloud Run services
- ✅ Set up Cloudflare DNS

### **4. Deploy via GitHub Actions**

Once infrastructure is set up, simply push code to deploy:

```bash
# Deploy to development
git push origin dev

# Deploy to production
git push origin main
```

---

## 📁 Project Structure

```
nextjs-app-template/
├── .github/workflows/    # GitHub Actions CI/CD
│   ├── deploy-dev.yml   # Development deployment
│   └── deploy-prod.yml  # Production deployment
├── app/                 # Next.js App Router
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
├── Dockerfile           # Production container
├── Dockerfile.dev       # Development container
├── Dockerfile.prod      # Production optimized container
├── package.json         # Dependencies
├── next.config.mjs      # Next.js configuration
├── tailwind.config.js   # Tailwind CSS configuration
└── tsconfig.json        # TypeScript configuration
```

---

## 🔧 Technology Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Deployment**: Google Cloud Run
- **CDN**: Cloudflare
- **CI/CD**: GitHub Actions

---

## 🌐 Deployment Workflow

### **Development Environment:**
- **Trigger**: Push to `dev` branch
- **Deploys to**: Development Cloud Run service
- **Environment**: `development`
- **Resources**: 1 CPU, 1Gi memory, 0-5 instances

### **Production Environment:**
- **Trigger**: Push to `main` branch
- **Deploys to**: Production Cloud Run service
- **Environment**: `production`
- **Resources**: 2 CPU, 2Gi memory, 1-10 instances

---

## 🔐 Required GitHub Secrets

These are automatically configured by the [website-iaas-template](https://github.com/santiagoapp/website-iaas-template) setup script:

### **Development Environment:**
- `GCP_SA_KEY` - Service account key for dev project
- `GCP_PROJECT_ID` - Development project ID
- `DOMAIN` - Development domain (e.g., dev.example.com)

### **Production Environment:**
- `GCP_SA_KEY` - Service account key for prod project
- `GCP_PROJECT_ID` - Production project ID
- `DOMAIN` - Production domain (e.g., example.com)

---

## 🛠️ Customization

### **Change Service Name:**

Update the `SERVICE_NAME` in workflow files:

```yaml
# .github/workflows/deploy-dev.yml
env:
  SERVICE_NAME: webapp  # Change this to your service name
```

### **Change Region:**

```yaml
env:
  REGION: us-central1  # Change to your preferred GCP region
```

### **Modify Resources:**

```yaml
- name: Deploy to Cloud Run
  run: |
    gcloud run deploy ${{ env.SERVICE_NAME }} \
      --memory=2Gi \      # Adjust memory
      --cpu=2 \           # Adjust CPU
      --max-instances=10  # Adjust max instances
```

---

## 📊 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript type checking
npm test             # Run tests
```

---

## 🔄 CI/CD Pipeline

The GitHub Actions workflow automatically:

1. ✅ Installs dependencies
2. ✅ Runs type checking and linting
3. ✅ Builds the Next.js application
4. ✅ Builds Docker image
5. ✅ Pushes to Google Artifact Registry
6. ✅ Deploys to Cloud Run
7. ✅ Runs health checks

---

## 🐳 Docker Support

Three Docker configurations:

- **Dockerfile**: Base production configuration
- **Dockerfile.dev**: Development with hot reload
- **Dockerfile.prod**: Optimized production build

---

## 🔗 Related Resources

- **Infrastructure Template**: [website-iaas-template](https://github.com/santiagoapp/website-iaas-template)
- **Next.js Documentation**: https://nextjs.org/docs
- **Google Cloud Run**: https://cloud.google.com/run/docs
- **Tailwind CSS**: https://tailwindcss.com/docs

---

## 🚨 Troubleshooting

### **Deployment Fails:**

1. Check GitHub Actions logs
2. Verify secrets are configured correctly
3. Ensure infrastructure is set up via website-iaas-template

### **Build Errors:**

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json .next
npm install
npm run build
```

### **Cloud Run Issues:**

```bash
# Check service logs
gcloud run services logs read webapp --region=us-central1

# Check service status
gcloud run services describe webapp --region=us-central1
```

---

## 📄 License

MIT License - see LICENSE file for details

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

**Ready to deploy?** Use this template and follow the Quick Start guide above!
