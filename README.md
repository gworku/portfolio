# Girma Worku - Full-Stack AI Solutions Architect Portfolio

This is a modern, high-performance personal portfolio website built with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS v4**. It is designed to showcase the intersection of Data Science and Full-Stack Engineering.

## 🚀 Features

*   **Dynamic Project Case Studies**: Detailed pages for each project with "Challenge", "Solution", and "Result" sections (`/projects/[slug]`).
*   **Technical Blog**: A markdown-based blog system to share insights (`/blog`).
*   **Digital Resume**: A professional, printable resume page (`/resume`).
*   **Responsive Design**: Mobile-first approach using Tailwind's latest features.
*   **Animations**: Smooth transitions and scroll effects using `framer-motion`.
*   **SEO Optimized**: Dynamic metadata and semantic HTML structure.

## 🛠️ Tech Stack

*   **Framework**: Next.js 15
*   **Language**: TypeScript
*   **Styling**: Tailwind CSS v4 (Bleeding Edge)
*   **Icons**: Lucide React
*   **Animations**: Framer Motion
*   **Font**: Inter (Body) & Outfit (Headings) via `next/font`

## 📂 Project Structure

```
src/
├── app/                 # App Router pages
│   ├── blog/            # Blog listing & detail pages
│   ├── projects/        # Project detail pages
│   ├── resume/          # Digital resume page
│   ├── layout.tsx       # Root layout & Metadata
│   └── page.tsx         # Home page (Hero, Featured, About, Contact)
├── components/
│   ├── layout/          # Navbar, Footer
│   ├── sections/        # Home page sections (Hero, TechStack, etc.)
│   └── ui/              # Reusable UI components (Button, Cards)
└── lib/                 # Data files (projects.ts, posts.ts)
```

## 🏃‍♂️ Getting Started

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Run the development server**:
    ```bash
    npm run dev
    ```

3.  **Open in browser**:
    Navigate to [http://localhost:3000](http://localhost:3000).

## 📝 Customization

*   **Projects**: Edit `src/lib/projects.ts` to add your real projects.
*   **Blog Posts**: Edit `src/lib/posts.ts` to add blog articles.
*   **Personal Info**: Update `src/app/resume/page.tsx` with your actual experience.

## 🚢 Deployment

This project is optimized for deployment on **Vercel**.

1.  Push your code to a GitHub repository.
2.  Import the project in Vercel.
3.  Vercel will detect Next.js and deploy automatically.

---

© 2025 Girma Worku.
