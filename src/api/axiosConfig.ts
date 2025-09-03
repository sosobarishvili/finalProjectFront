// src/api/axiosConfig.ts
import axios from 'axios';

// Set the base URL for all API requests
axios.defaults.baseURL = 'http://localhost:3001';

// IMPORTANT: This tells axios to send cookies with every request
axios.defaults.withCredentials = true;

export default axios;