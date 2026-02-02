# Deployment Guide

## 1. Upload to GitHub
1. Create a **New Repository** on [GitHub.com](https://github.com/new).
2. Do NOT initialize with README (repository should be empty).
3. Run the following commands in your terminal ( VS Code terminal):
   ```bash
   git remote add origin YOUR_GITHUB_REPO_URL
   git branch -M main
   git push -u origin main
   ```
   *(Replace `YOUR_GITHUB_REPO_URL` with the URL GitHub gives you, e.g., `https://github.com/username/portfolio.git`)*

> [!NOTE]
> If you get an error saying "Please tell me who you are", run these commands first:
> `git config --global user.email "you@example.com"`
> `git config --global user.name "Your Name"`

## 2. Publish (Host Online)
The easiest way to publish is using **Vercel** or **Netlify**.

### Option A: Vercel (Recommended)
1. Go to [Vercel.com](https://vercel.com) and sign up with GitHub.
2. Click **"Add New..."** -> **"Project"**.
3. Select your `portfolio` repository from the list.
4. Click **Deploy**.
   - Vercel automatically detects React/Vite.
   - Your site will be live in seconds!

### Option B: Netlify
1. Go to [Netlify.com](https://www.netlify.com).
2. Sign up with GitHub.
3. "Import from Git" -> Choose GitHub -> Select `portfolio`.
4. Click **Deploy Site**.

---
**Done!** Your site is now live on the internet.
