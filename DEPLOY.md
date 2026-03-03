# Deployment Guide

This guide explains how to deploy your application to production.

## Option 1: Git Deployment (Recommended)

This method sets up continuous deployment. Every time you push code changes, your site will automatically update.

1.  **Push to GitHub/GitLab/Bitbucket**
    *   Initialize a git repository: `git init`
    *   Add files: `git add .`
    *   Commit: `git commit -m "Initial commit"`
    *   Create a new repository on GitHub (or your preferred provider).
    *   Link remote: `git remote add origin <your-repo-url>`
    *   Push: `git push -u origin main`

2.  **Connect to Netlify or Vercel**
    *   Go to [Netlify](https://www.netlify.com/) or [Vercel](https://vercel.com/).
    *   Click "Add new site" / "Import Project".
    *   Select "Import from Git".
    *   Choose your repository.
    *   **Build Settings**:
        *   **Build Command**: `npm run build`
        *   **Publish Directory**: `dist`
    *   Click "Deploy".

## Option 2: Manual Upload (Netlify Drop)

If you don't want to use Git, you can manually build and upload the site.

1.  **Download and Build Locally**
    *   Download this project as a ZIP file.
    *   Unzip it on your computer.
    *   Open a terminal in the project folder.
    *   Run `npm install` to install dependencies.
    *   Run `npm run build` to create the production build.
    *   This will create a `dist` folder containing your website.

2.  **Upload to Netlify Drop**
    *   Go to [Netlify Drop](https://app.netlify.com/drop).
    *   Drag and drop the **`dist` folder** (not the whole project folder) onto the page.
    *   Your site will be live instantly.

## Configuration Files

*   **`netlify.toml`**: This file is already included in the project root. It configures Netlify to use the correct build command (`npm run build`) and publish directory (`dist`). It also handles SPA routing redirects.
*   **`vite.config.ts`**: Configures the build process.

## Troubleshooting

*   **Images not showing**: Ensure all images are in the `public/` directory.
*   **404 on refresh**: The `netlify.toml` file handles this by redirecting all requests to `index.html` (for SPA routing).
