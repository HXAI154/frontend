import axios from 'axios';

const BASE_URL = import.meta.env.VITE_SERVER || 'http://localhost:5001';
const axiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, // Important for cookies!
});

export default axiosInstance;
