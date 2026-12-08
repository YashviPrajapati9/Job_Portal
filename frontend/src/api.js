const API_BASE_URL = import.meta.env.VITE_API_URL?.replace(/\/+$/, '');

if (!API_BASE_URL) {
  throw new Error('VITE_API_URL is not set. Configure it in the frontend .env file.');
}

export const apiUrl = (path) =>
  `${API_BASE_URL}/${path.replace(/^\/+/, '')}`;
