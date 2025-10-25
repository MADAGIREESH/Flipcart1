// src/API/productapi.js
import { BASE_URL } from "./config";

const productAPI = {
  GET_ALL_PRODUCTS: `${BASE_URL}/homeProduct`,
  GET_PRODUCT_BY_ID: (id) => `${BASE_URL}/homeProduct/${id}`,

  // FIXED: Match the controller endpoint
  GET_PRODUCTS_BY_MERCHANT: (merchantId) =>
    `${BASE_URL}/homeProduct/findAllProducts/${merchantId}`,

  INSERT_PRODUCT: `${BASE_URL}/homeProduct`,
  UPDATE_PRODUCT: (id) => `${BASE_URL}/homeProduct/${id}`,
  DELETE_PRODUCT: (id) => `${BASE_URL}/homeProduct/${id}`,
};

export default productAPI;
