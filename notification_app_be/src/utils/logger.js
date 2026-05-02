const axios = require('axios');
require('dotenv').config();

/**
 * Reusable logging function for the Campus Notifications System (Backend).
 * 
 * @param {string} stack - 'backend'
 * @param {string} level - 'debug', 'info', 'warn', 'error', 'fatal'
 * @param {string} pkg - 'cache', 'controller', 'cron_job', 'db', 'domain', 'handler', 'repository', 'route', 'service'
 * @param {string} message - The log message
 */
const log = async (stack, level, pkg, message) => {
  const LOG_API_URL = 'http://20.207.122.201/evaluation-service/logs';
  
  try {
    const token = process.env.CAMPUS_API_TOKEN;
    
    if (!token) {
      console.warn('Logging skipped: No CAMPUS_API_TOKEN found in environment.');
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
    console.error('Backend Logging failed:', error.response?.data || error.message);
  }
};

module.exports = { log };
