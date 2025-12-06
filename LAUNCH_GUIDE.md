# 🚀 Portfolio Launch Guide

Congratulations! Your portfolio is built and production-ready. Follow these steps to go live.

## 1. Git Initialization (If not already done)
Open your terminal in `d:\Personal Portifolio\portfolio` and run:

```bash
git init
git add .
git commit -m "Initial commit: Portfolio V1"
```

## 2. Push to GitHub
1.  Go to [GitHub.com](https://github.com) and create a **new repository** (e.g., `my-portfolio`).
2.  Follow the instructions to push your code:

```bash
git remote add origin https://github.com/YOUR_USERNAME/my-portfolio.git
git branch -M main
git push -u origin main
```

## 3. Deploy to Vercel (Recommended)
1.  Go to [Vercel.com](https://vercel.com) and sign up/login.
2.  Click **"Add New Project"**.
3.  Select **"Import"** next to your GitHub repository.
4.  **Framework Preset**: It should auto-detect "Next.js".
5.  **Build Command**: `next build` (default).
6.  **Output Directory**: `.next` (default).
7.  Click **"Deploy"**.

**That's it!** Vercel will build your site and give you a live URL (e.g., `girma-portfolio.vercel.app`).

## 4. Custom Domain (Optional)
If you bought `girma.worku`, go to Vercel Project Settings > Domains and add it there. Follow the DNS instructions.

## 5. LinkedIn Announcement Post
Once you are live, copy-paste this template to LinkedIn:

---

**🚀 Excited to launch my new Portfolio!**

I've just released my new personal website to showcase my work as a **Full-Stack AI Solutions Architect**. It features deep dives into my projects, from Predictive Maintenance Dashboards to NLP Sentiment Analyzers.

I built this site using **Next.js 15**, **TypeScript**, and **Tailwind CSS**, designed to bridge the gap between complex Data Science models and user-centric production engineering.

Check it out here: [INSERT_LINK_HERE]

#FullStack #AI #DataScience #NextJS #Portfolio #WebDevelopment #MachineLearning

---
