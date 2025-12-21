# Deploying Bushido API (Server) to Vercel

Since your project has both client and server in one repo, you need to tell Vercel specifically how to deploy the server part.

## Prerequisites
1.  **Vercel Account**: Sign up at [vercel.com](https://vercel.com).
2.  **GitHub Repo**: Your code must be pushed to GitHub.

## Step-by-Step Guide

### 1. Push Code to GitHub
If you haven't already:
```bash
git init
git add .
git commit -m "Ready for deployment"
# Create a repo on GitHub first, then:
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

### 2. Import Project in Vercel
1.  Go to your [Vercel Dashboard](https://vercel.com/dashboard).
2.  Click **"Add New..."** button (top right) -> Select **"Project"**.
3.  Find your `Bushido` repository in the list and click **"Import"**.

### 3. Configure Project Settings (CRITICAL STEP)
You will see a "Configure Project" screen.
1.  **Project Name**: Enter `bushido-api` (or whatever you prefer).
2.  **Framework Preset**: It might say "Other" or "Vite". Stick with **"Other"** or **Nothing** (since this is a custom Express API).
3.  **Root Directory**: 
    *   Click **"Edit"** next to Root Directory.
    *   Select the `server` folder from the list.
    *   Click **"Continue"**.
    *(This tells Vercel that this deployment is ONLY for the backend code, preventing it from trying to build the react app)*.

### 4. Deploy
1.  Click the **"Deploy"** button.
2.  Wait for the build to finish (it should be very fast, < 1 min).
3.  Once done, you will see a screenshot of your project.
4.  Click on the **Domain** link (e.g., `https://bushido-api.vercel.app`).
    *   You should see the JSON welcome message: `{"name":"Bushido Quotes API", ...}`.

### 5. Config Check
Vercel automatically uses the `vercel.json` file I created for you in the `server` directory to know how to run the express app.

## Next Steps
Now that your server is live:
1.  Copy the new URL (e.g., `https://bushido-api.vercel.app`).
2.  You will use this URL when deploying the Frontend client.
