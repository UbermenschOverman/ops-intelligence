import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const getStores = async () => {
  const response = await api.get('/stores');
  return response.data;
};

export const getInsights = async () => {
  const [anomalies, recommendations] = await Promise.all([
    api.get('/insights/anomalies'),
    api.get('/insights/recommendations')
  ]);
  return { anomalies: anomalies.data, recommendations: recommendations.data };
};

export const getWeeklyReport = async () => {
  const response = await api.get('/reports/weekly');
  return response.data;
};

export default api;
