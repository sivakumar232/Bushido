// Use environment variable or fallback to production URL
const base = import.meta.env.VITE_API_URL || 'https://bushido-api.vercel.app';
export const API_BASE_URL = base.endsWith('/api') ? base : `${base.replace(/\/$/, '')}/api`;
