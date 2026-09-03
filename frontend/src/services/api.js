import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.error ||
      (error.response?.status === 500 ? 'Server error. Please try again.' : null) ||
      error.message ||
      'Network error. Check your connection.';

    if (import.meta.env.DEV) {
      console.error(`[API Error] ${error.config?.url}:`, message);
    }

    return Promise.reject({ ...error, friendlyMessage: message });
  },
);

export const getStores = async () => {
  const response = await api.get('/stores');
  return response.data;
};

export const getStore = async (id) => {
  const response = await api.get(`/stores/${id}`);
  return response.data;
};

export const getInsights = async () => {
  const [anomalies, recommendations] = await Promise.all([
    api.get('/insights/anomalies'),
    api.get('/insights/recommendations'),
  ]);
  return { anomalies: anomalies.data, recommendations: recommendations.data };
};

export const getWeeklyReport = async () => {
  const response = await api.get('/reports/weekly');
  return response.data;
};

export const healthCheck = async () => {
  const response = await api.get('/health');
  return response.data;
};

export default api;
