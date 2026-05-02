import axios from 'axios';

/**
 * Reusable logging function for the Campus Notifications System.
 * Sends logs to the evaluation server's log API.
 * 
 * @param {string} stack - 'frontend' or 'backend'
 * @param {string} level - 'debug', 'info', 'warn', 'error', 'fatal'
 * @param {string} pkg - The package name (e.g., 'api', 'component', 'hook', 'route', 'state', 'style', 'auth', 'config', 'middleware', 'utils')
 * @param {string} message - The log message
 */
export const log = async (stack, level, pkg, message) => {
  const LOG_API_URL = '/api/logs'; // Proxied through Next.js rewrite
  
  try {
    const token = typeof window !== 'undefined' ? localStorage.getItem('campus_api_token') : null;
    
    if (!token) {
      // If no token is available, skip logging to avoid authorization errors
      // but still log to console for development
      if (process.env.NODE_ENV !== 'production') {
        console.warn(`[LOG SKIP] ${stack}/${level}/${pkg}: ${message}`);
      }
      return;
    }

    const payload = {
      stack,
      level,
      package: pkg,
      message
    };

    await axios.post(LOG_API_URL, payload, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  } catch (error) {
    // Fail silently to avoid crashing the app due to logging failures, 
    // but log to console in development
    if (process.env.NODE_ENV !== 'production') {
      console.error('Logging failed:', error.response?.data || error.message);
    }
  }
};
