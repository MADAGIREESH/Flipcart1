// Single place for backend API URLs
const BASE_URL = "http://localhost:8080/flipcart";

const API = {
  REGISTER: `${BASE_URL}/users`,
  LOGIN: `${BASE_URL}/users/login`,
  PRODUCTS: `${BASE_URL}/homeProduct`, // Changed to homeProduct
  CART: `${BASE_URL}/cart`,
  ADDRESSES: `${BASE_URL}/addresses`,
  ORDERS: `${BASE_URL}/orders`,
  CATEGORIES: `${BASE_URL}/categories`,
};

export default API;

// Single place for backend API URLs
// const BASE_URL = "http://localhost:8080/flipcart";

// export const API = {
//   REGISTER: `${BASE_URL}/users`,
//   LOGIN: `${BASE_URL}/users/login`,
//   PRODUCTS: `${BASE_URL}/products`,
//   CART: `${BASE_URL}/cart`,
//   ADDRESSES: `${BASE_URL}/addresses`,
//   ORDERS: `${BASE_URL}/orders`,
//   CATEGORIES: `${BASE_URL}/categories`,
// };

// export default API;
