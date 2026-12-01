import axios from 'axios';

const apiBaseUrl = process.env.REACT_APP_API_URL || "http://localhost:8080";

const api = axios.create({
  baseURL: apiBaseUrl
});

export default api;