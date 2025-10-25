// src/API/categoryapi.js
import { BASE_URL } from "./config";

const categoryAPI = {
  INSERT_CATEGORY: `${BASE_URL}/categories`,
  GET_ALL_CATEGORIES: `${BASE_URL}/categories`,
  GET_CATEGORY_BY_ID: (id) => `${BASE_URL}/categories/${id}`,
  UPDATE_CATEGORY: `${BASE_URL}/categories`,
  DELETE_CATEGORY: (id) => `${BASE_URL}/categories/${id}`,
};

export default categoryAPI;
