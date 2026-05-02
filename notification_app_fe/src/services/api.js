import axios from 'axios';
import { log } from '../utils/logger';

const API_BASE_URL = '/api/notifications';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Add a request interceptor to attach the token if it exists
apiClient.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('campus_api_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const fetchNotifications = async (params = {}) => {
  try {
    const response = await apiClient.get('', { params });
    // Handle different API response structures if necessary
    // Assuming it returns an array or an object with a data property
    return response.data;
  } catch (error) {
    console.error('Error fetching notifications:', error);
    log('frontend', 'error', 'api', `Failed to fetch notifications: ${error.message}`);
    throw error;
  }
};
export const registerUser = async (userData) => {
  try {
    const response = await axios.post('/api/register', userData);
    log('frontend', 'info', 'auth', 'User registered successfully');
    return response.data;
  } catch (error) {
    console.error('Registration failed:', error);
    log('frontend', 'error', 'auth', `Registration failed: ${error.message}`);
    throw error;
  }
};

export const authenticateUser = async (authData) => {
  try {
    const response = await axios.post('/api/auth', authData);
    log('frontend', 'info', 'auth', 'User authenticated successfully');
    return response.data;
  } catch (error) {
    console.error('Authentication failed:', error);
    log('frontend', 'error', 'auth', `Authentication failed: ${error.message}`);
    throw error;
  }
};
