// API Configuration
// In production, this will use VITE_API_URL from environment variables
// In development, it defaults to http://localhost:5000

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default API_BASE_URL;

