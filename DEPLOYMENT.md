# Deployment Guide: Obsidian Personal Portfolio

This portfolio is statically pre-rendered using Next.js 16 App Router and Turbopack. It can be deployed to Vercel, Cloudflare Pages, Netlify, or AWS with zero configuration.

---

## 1. Deploying to Vercel (Recommended)

1. Push your repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "feat: obsidian systems portfolio"
   git remote add origin https://github.com/your-username/portfolio.git
   git push -u origin main
   ```
2. Import the repository in [Vercel](https://vercel.com).
3. The framework preset will automatically detect **Next.js**.
4. Click **Deploy**.

---

## 2. Deploying as a Static Export (`next export`)

If hosting on Cloudflare Pages, GitHub Pages, or an S3 bucket:

1. Update `next.config.ts`:
   ```typescript
   import type { NextConfig } from "next";

   const nextConfig: NextConfig = {
     output: "export",
     images: { unoptimized: true },
   };

   export default nextConfig;
   ```
2. Run the build:
   ```bash
   npm run build
   ```
3. The generated static HTML/CSS/JS assets will be placed in the `out/` directory.

---

## 3. Environment & Performance Auditing

- **Pre-flight Check:** Run `npm run build` prior to committing to ensure strict TypeScript type-checking passes.
- **WebGL Performance:** The 3D scene uses an `IntersectionObserver` to halt WebGL rendering whenever the hero section leaves the viewport, maintaining a low battery footprint on laptops and mobile devices.
