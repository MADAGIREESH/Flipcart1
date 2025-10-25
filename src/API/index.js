// src/API/index.js
export { default as merchantAPI } from "./merchantapi";
export { default as productAPI } from "./productapi";
export { default as categoryAPI } from "./categoryapi";
export {
  BASE_URL,
  API_CONFIG,
  fetchWithConfig,
  postWithConfig,
  putWithConfig,
  deleteWithConfig,
} from "./config";
