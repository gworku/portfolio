# Girma Worku Assefa - Software Programmer & IT Leader Portfolio

A modern, professional portfolio website showcasing 12+ years of experience in digital transformation, enterprise systems, and data-driven solutions for the public sector. Built with **Next.js 15**, **TypeScript**, and **Tailwind CSS**.

## 🚀 Live Demo

Visit the portfolio: [Deploy to Vercel to get live URL](https://vercel.com)

**After deployment, update `src/lib/site-config.ts` with your actual domain URL.**

## ✨ Features

### **Interactive Project Demos**
- **Fraud Detection System**: ML-powered transaction security simulator
- **Credit Risk Scoring**: Basel II-compliant BNPL credit calculator
- **RAG Chatbot**: AI-powered financial complaints assistant
- **Telegram Data Platform**: Real-time health analytics dashboard

### **Professional Sections**
- **Hero Section**: Dynamic introduction with social links
- **Tech Stack**: Visual showcase of technical expertise
- **Services**: Enterprise systems, IT infrastructure, data analytics, and digital transformation
- **Featured Projects**: 5 real-world projects from GitHub with detailed case studies
- **About Me**: Professional summary, experience timeline, certifications, and languages
- **Contact Form**: Direct communication channel

### **Technical Excellence**
- ⚡ **Server-Side Rendering** with Next.js 15 App Router
- 🎨 **Modern UI/UX** with Framer Motion animations
- 📱 **Fully Responsive** design for all devices
- ♿ **Accessible** with semantic HTML and ARIA labels
- 🔍 **SEO Optimized** with dynamic metadata
- 🎯 **Type-Safe** with TypeScript

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Fonts**: Inter (Body) & Outfit (Headings)

## 📂 Project Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── demo/[slug]/      # Interactive project demos
│   │   ├── privacy/          # Privacy policy
│   │   ├── terms/            # Terms of service
│   │   ├── layout.tsx        # Root layout with metadata
│   │   └── page.tsx          # Homepage
│   ├── components/
│   │   ├── demos/            # Interactive demo components
│   │   │   ├── FraudDetectionDemo.tsx
│   │   │   ├── CreditRiskDemo.tsx
│   │   │   ├── RAGChatbotDemo.tsx
│   │   │   └── TelegramDataDemo.tsx
│   │   ├── layout/           # Navbar, Footer
│   │   ├── sections/         # Homepage sections
│   │   │   ├── Hero.tsx
│   │   │   ├── TechStack.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── FeaturedProjects.tsx
│   │   │   ├── About.tsx
│   │   │   └── Contact.tsx
│   │   └── ui/               # Reusable components
│   └── lib/
│       └── projects.ts       # Project data
└── public/                   # Static assets
```

## 🏃‍♂️ Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/gworku/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Featured Projects

All projects are linked to real GitHub repositories:

1. **E-Commerce Fraud Detection System** - ML-powered transaction security
2. **Credit Risk Scoring for BNPL** - Basel II-compliant lending model
3. **RAG-Powered Financial Complaints Chatbot** - AI assistant for compliance
4. **Ethiopian Medical Data Warehouse** - End-to-end health analytics platform
5. **Telegram Health Data Pipeline** - Simplified medical analytics

Each project includes:
- Detailed challenge/solution/outcome narratives
- Technical deep dives
- Interactive demos
- GitHub repository links

## 🔗 Links

- **GitHub**: [github.com/gworku](https://github.com/gworku)
- **LinkedIn**: [linkedin.com/in/girma-worku-745a77219](https://www.linkedin.com/in/girma-worku-745a77219/)
- **Email**: gworku3654@gmail.com

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Vercel will auto-detect Next.js and deploy

### Build for Production

```bash
npm run build
npm start
```

## 📝 Customization

- **Projects**: Edit `src/lib/projects.ts`
- **Personal Info**: Update `src/components/sections/About.tsx`
- **Services**: Modify `src/components/sections/Services.tsx`
- **Contact**: Update `src/components/sections/Contact.tsx`
- **Metadata**: Edit `src/app/layout.tsx`

## 📄 License

© 2025 Girma Worku Assefa. All rights reserved.

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**
