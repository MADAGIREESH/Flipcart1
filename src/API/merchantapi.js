// src/API/merchantapi.js
import { BASE_URL } from "./config";

const merchantAPI = {
  REGISTER: `${BASE_URL}/merchant`,
  LOGIN: `${BASE_URL}/merchant/login`,
  GET_MERCHANT: (id) => `${BASE_URL}/merchant/${id}`,
  UPDATE_MERCHANT: (id) => `${BASE_URL}/merchant/${id}`,
  DELETE_MERCHANT: (id) => `${BASE_URL}/merchant/${id}`,
  GET_ALL_MERCHANTS: `${BASE_URL}/merchant`,
};

export default merchantAPI;
