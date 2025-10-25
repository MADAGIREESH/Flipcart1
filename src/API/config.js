// src/API/config.js
export const BASE_URL = "http://localhost:8080/flipcart";

export const API_CONFIG = {
  headers: {
    "Content-Type": "application/json",
  },
  credentials: "include", // Important: Maintains session with backend
};

// Helper function for GET requests
export const fetchWithConfig = async (url) => {
  return fetch(url, {
    ...API_CONFIG,
    method: "GET",
  });
};

// Helper function for POST requests
export const postWithConfig = async (url, data) => {
  return fetch(url, {
    ...API_CONFIG,
    method: "POST",
    body: JSON.stringify(data),
  });
};

// Helper function for PUT requests
export const putWithConfig = async (url, data) => {
  return fetch(url, {
    ...API_CONFIG,
    method: "PUT",
    body: JSON.stringify(data),
  });
};

// Helper function for DELETE requests
export const deleteWithConfig = async (url) => {
  return fetch(url, {
    ...API_CONFIG,
    method: "DELETE",
  });
};
