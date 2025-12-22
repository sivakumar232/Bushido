# Environment Variables

## Frontend (.env)
```bash
# For local development
VITE_API_URL=http://localhost:3000

# For production (set in Vercel)
VITE_API_URL=https://bushido-api.vercel.app
```

## Deployment URLs

### Backend (Vercel)
- Production: `https://bushido-api.vercel.app`
- Update this in `client/bushido-frontend/src/config.js` if different

### Frontend (Vercel)
- Production: `https://bushido-quotes.vercel.app`
- Update this in `server/utils/svgGenerator.js` if different

## Setup Instructions

1. **Deploy Backend to Vercel:**
   ```bash
   cd server
   vercel --prod
   ```

2. **Deploy Frontend to Vercel:**
   ```bash
   cd client/bushido-frontend
   vercel --prod
   ```

3. **Set Environment Variables:**
   - In Vercel dashboard for frontend, set `VITE_API_URL` to your backend URL
   - Redeploy after setting environment variables

## Local Development

For local development, create `.env` file in `client/bushido-frontend/`:
```
VITE_API_URL=http://localhost:3000
```
