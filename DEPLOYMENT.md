# Deployment Guide - Girma Worku Portfolio

This guide will help you deploy your portfolio to production using Vercel (recommended) or other platforms.

## 🚀 Quick Deploy to Vercel (Recommended)

Vercel is the recommended platform as it's built by the creators of Next.js and offers:
- Automatic deployments on git push
- Free SSL certificates
- Global CDN
- Automatic preview deployments for PRs
- Zero configuration needed

### Steps:

1. **Push your code to GitHub**:
   ```bash
   git add .
   git commit -m "Complete portfolio with interactive demos"
   git push origin main
   ```

2. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"

3. **Your portfolio will be live** at `https://your-project-name.vercel.app`

4. **Add a custom domain** (optional):
   - In Vercel dashboard, go to Settings → Domains
   - Add your custom domain (e.g., `girmaworku.com`)
   - Follow DNS configuration instructions

## 🌐 Alternative Deployment Options

### Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build the project
npm run build

# Deploy
netlify deploy --prod
```

### AWS Amplify

1. Connect your GitHub repository
2. Select the main branch
3. Build settings (auto-detected):
   - Build command: `npm run build`
   - Publish directory: `.next`
4. Deploy

### Docker Deployment

```dockerfile
# Dockerfile is already configured in your project
docker build -t portfolio .
docker run -p 3000:3000 portfolio
```

## 🔧 Pre-Deployment Checklist

### 1. Environment Variables
Create a `.env.local` file for any sensitive data:
```env
# Example (if needed in the future)
NEXT_PUBLIC_SITE_URL=https://yoursite.com
```

### 2. Update Metadata
Edit `src/app/layout.tsx` to set your production URL:
```typescript
export const metadata: Metadata = {
  metadataBase: new URL('https://yoursite.com'),
  // ... rest of metadata
}
```

### 3. Test Production Build Locally
```bash
npm run build
npm start
```
Visit `http://localhost:3000` to verify everything works.

### 4. Optimize Images
- Replace placeholder images in `/public` with actual project screenshots
- Ensure images are optimized (use WebP format when possible)
- Recommended size: 1200x630px for project cards

### 5. Update Social Links
Verify all links in:
- `src/components/sections/Hero.tsx`
- `src/components/layout/Footer.tsx`
- `src/app/layout.tsx` (metadata)

## 📊 Post-Deployment

### Analytics (Optional)
Add Google Analytics or Vercel Analytics:

```typescript
// src/app/layout.tsx
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

### SEO Verification
1. Submit sitemap to Google Search Console: `https://yoursite.com/sitemap.xml`
2. Verify robots.txt: `https://yoursite.com/robots.txt`
3. Test Open Graph tags: [opengraph.xyz](https://www.opengraph.xyz/)

### Performance Monitoring
- Use [PageSpeed Insights](https://pagespeed.web.dev/)
- Aim for 90+ scores on all metrics
- Your portfolio is already optimized for performance!

## 🔄 Continuous Deployment

Once deployed to Vercel:
1. Every push to `main` branch auto-deploys to production
2. Pull requests create preview deployments
3. Rollback to previous versions anytime in Vercel dashboard

## 🐛 Troubleshooting

### Build Fails
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Environment Variables Not Working
- Ensure variables start with `NEXT_PUBLIC_` for client-side access
- Redeploy after adding new environment variables in Vercel

### 404 on Dynamic Routes
- Ensure `output: 'standalone'` is NOT set in `next.config.js`
- Dynamic routes should work automatically with Vercel

## 📱 Mobile Testing

Test your portfolio on:
- iPhone (Safari)
- Android (Chrome)
- iPad (Safari)

Use browser dev tools device emulation for quick testing.

## ✅ Final Checklist

- [ ] Code pushed to GitHub
- [ ] Production build tested locally
- [ ] All links verified (GitHub, LinkedIn, Email)
- [ ] Project images added/optimized
- [ ] Custom domain configured (optional)
- [ ] Analytics added (optional)
- [ ] Sitemap submitted to Google
- [ ] Portfolio shared on LinkedIn/Resume

---

**Your portfolio is production-ready! 🎉**

For questions or issues, refer to:
- [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- [Vercel Documentation](https://vercel.com/docs)
