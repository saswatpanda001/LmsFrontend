import axios from 'axios';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';

// utils/csrf.js
function getCookie(name) {
  let cookieValue = null;
  if (document.cookie && document.cookie !== '') {
    const cookies = document.cookie.split(';');
    for (let i = 0; i < cookies.length; i++) {
      const cookie = cookies[i].trim();
      if (cookie.substring(0, name.length + 1) === (name + '=')) {
        cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
        break;
      }
    }
  }
  return cookieValue;
}

const api = axios.create({
  baseURL: 'https://d9dc-2401-4900-1c64-8445-e138-7c02-8a66-2a68.ngrok-free.app',
  withCredentials: true,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  },
});

let isRefreshing = false;
let failedRequestsQueue = [];

const processQueue = (error, token = null) => {
  failedRequestsQueue.forEach(promise => {
    if (error) {
      promise.reject(error);
    } else {
      promise.resolve(token);
    }
  });
  failedRequestsQueue = [];
};

const refreshTokens = async () => {

  try {
    console.log("Attempting token refresh...");
    console.log("Cookies:", document.cookie); // Check if refresh_token exists
    console.log("CSRF Token:", getCookie('csrftoken')); // Check CSRF

    
    // Make sure we're sending the request properly
    const response = await api.post('/auth/api/token/refresh/');
    console.log("Refresh response:", response);
    const newAccessToken = response.data.access_token; // if you return it
    api.defaults.headers['Authorization'] = `Bearer ${newAccessToken}`;
  

    
    console.log("Tokens refreshed successfully", response.status);
    return true;
  } catch (error) {
    console.error("Token refresh failed:", error.response?.data || error.message);
    console.error("Refresh failed - status:", error.response?.status);
    console.error("Refresh failed - data:", error.response?.data);
    console.error("Refresh failed - headers:", error.response?.headers);

    

    // If refresh fails, clear user data and redirect to login
    sessionStorage.clear()
    localStorage.clear()
    window.location.href = '/login';

    return false;
  }
};

// Add CSRF token to all requests
api.interceptors.request.use((config) => {
  const csrfToken = getCookie('csrftoken');
  if (csrfToken) {
    config.headers['X-CSRFToken'] = csrfToken;
  }
    
  return config;
});

api.interceptors.response.use(
  response => response,
  async error => {
    const originalRequest = error.config;
    
    // If 401 error and it's not a refresh request
    if (error.response?.status === 401 && 
        !originalRequest._retry && 
        originalRequest.url !== '/auth/api/token/refresh/') {
      
      
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedRequestsQueue.push({ resolve, reject });
        }).then(() => {
          return api(originalRequest);
        }).catch(err => {
          return Promise.reject(err);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const refreshSuccess = await refreshTokens();
        
        if (refreshSuccess) {
          console.log("Refresh successful, processing queue and retrying request");
          // Process all queued requests
          processQueue(null);
          
          // Retry original request
          window.location.reload();
          return api(originalRequest);
        } else {
          console.log("Refresh failed, rejecting request");
          
        
          return Promise.reject(error);
        }
        
      } catch (refreshError) {
        console.log("Refresh error, clearing queue");
        window.location.href = '/login';
        // Clear queue and reject all requests
        processQueue(refreshError);
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    if (!error.response || !error.config) {
      return Promise.reject(error);
    }


    return Promise.reject(error);
  }
);



export default api;