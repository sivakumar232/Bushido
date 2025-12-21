const base = import.meta.env.VITE_API_URL || 'http://localhost:3000';
export const API_BASE_URL = base.endsWith('/api') ? base : `${base.replace(/\/$/, '')}/api`;
