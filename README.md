# Professional Portfolio

A modern Next.js portfolio showcasing AI/ML and full-stack development projects with Vercel Speed Insights integration.

## Features

- **Next.js 15** with TypeScript support
- **Vercel Speed Insights** for real Web Vitals monitoring
- **Responsive Design** with Tailwind CSS
- **Production Ready** configuration

## Getting Started

### Prerequisites

- Node.js 18+ or compatible runtime (pnpm, yarn, bun)
- npm/pnpm/yarn/bun package manager

### Installation

```bash
# Install dependencies
npm install
# or
pnpm install
# or
yarn install
# or
bun install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your portfolio in development mode.

### Build

```bash
npm run build
npm start
```

## Vercel Speed Insights

This project is integrated with **Vercel Speed Insights** to monitor real-world performance metrics.

### How It Works

- The Speed Insights script is automatically injected into the application via the `SpeedInsights` component from `@vercel/speed-insights/next`
- It runs only on the client-side and collects Web Vitals data
- No configuration needed - it works automatically once deployed to Vercel
- Monitor performance at your project dashboard on [vercel.com](https://vercel.com)

### Integration Details

The Speed Insights component is added in `app/layout.tsx`:

```tsx
import { SpeedInsights } from '@vercel/speed-insights/next';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
```

This approach:
- Works with Next.js App Router
- Automatically runs on client-side only
- Requires no additional configuration
- Follows Vercel's recommended integration pattern

## Deployment

Deploy to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/gworku/portfolio)

Or manually:

1. Push your code to GitHub
2. Connect your GitHub repository to Vercel
3. Vercel automatically detects Next.js and deploys
4. Speed Insights starts monitoring automatically

## Technologies

- **Frontend:** Next.js 15, React 19, TypeScript
- **Styling:** Tailwind CSS
- **Performance Monitoring:** Vercel Speed Insights
- **Deployment:** Vercel

## License

MIT
