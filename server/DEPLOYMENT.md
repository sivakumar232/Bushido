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

### 3. Configure Project Settings (CRITICAL STEPS)
...
    *   **Environment Variables**:
        *   Key: `VITE_API_URL`
        *   Value: `https://bushido-ivory.vercel.app` 
        > [!IMPORTANT]
        > **MUST** include the `https://` prefix. If you omit it, the browser will treat it as a relative path and the API calls will fail.

4.  **Redeploy**: If you added the variable after your first deployment, you must go to the **Deployments** tab and click **Redeploy** for the changes to take effect.

### 5. Config Check
Vercel automatically uses the `vercel.json` file I created for you in the `server` directory to know how to run the express app.

## Next Steps
Now that your server is live:
1.  Copy the new URL (e.g., `https://bushido-api.vercel.app`).
2.  You will use this URL when deploying the Frontend client.
