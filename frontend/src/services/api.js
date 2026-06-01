import axios from 'axios';

// Create axios instance with base URL for backend API
const api = axios.create({
	baseURL:
  import.meta.env.VITE_API_URL || "http://localhost:5000/api",
	headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token from localStorage to each request if available
api.interceptors.request.use((config) => {
	try {
		const token = localStorage.getItem('token');
		if (token) {
			config.headers = config.headers || {};
			config.headers.Authorization = `Bearer ${token}`;
		}
	} catch (e) {
		// ignore
	}
	return config;
});

export default api;

