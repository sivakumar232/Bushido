// Use environment variable or fallback to production URL
const base = import.meta.env.VITE_API_URL || 'https://bushido-api.onrender.com';
export const API_BASE_URL = base.endsWith('/api') ? base : `${base.replace(/\/$/, '')}/api`;
