// Environment Configuration
export const config = {
  API_URL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  APP_NAME: import.meta.env.VITE_APP_NAME || 'School ERP',
  APP_VERSION: import.meta.env.VITE_APP_VERSION || '1.0.0',
  ENVIRONMENT: import.meta.env.VITE_ENVIRONMENT || 'development',
  DATABASE_URL: import.meta.env.VITE_DATABASE_URL || 'mongodb://localhost:27017/school_erp',
  JWT_SECRET: import.meta.env.VITE_JWT_SECRET || 'secret',
  LOG_LEVEL: import.meta.env.VITE_LOG_LEVEL || 'info',
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD,
};

// API Helper
export const apiCall = async (endpoint, options = {}) => {
  const url = `${config.API_URL}${endpoint}`;
  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });
    return await response.json();
  } catch (error) {
    console.error(`API Error: ${endpoint}`, error);
    throw error;
  }
};

export default config;
