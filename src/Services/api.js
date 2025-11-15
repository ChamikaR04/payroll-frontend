import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
    baseURL: API_BASE_URL,
});


api.interceptors.request.use(
    (request) => {
        console.log('Request made to:', request.url, 'with data:', request.data);
        return request;
    },
    (error) => {
        console.error('Error:', error.response?.data || error.message);
        return Promise.reject(error);
    }
);

export default api;
