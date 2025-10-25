// src/merchantjsx/MerchantApp.jsx
import { Routes, Route } from "react-router-dom";
import MerchantSignup from "../merchantjsx/merchantsignup";
import MerchantLogin from "../merchantjsx/merchantlogin";
import MerchantHome from "../merchantjsx/merchanthome";
import Category from "../merchantjsx/Category";
import Product from "../merchantjsx/Product";

function MerchantApp() {
  return (
    <Routes>
      <Route path="/" element={<MerchantSignup />} />
      <Route path="login" element={<MerchantLogin />} />
      <Route path="home" element={<MerchantHome />} />
      <Route path="category" element={<Category />} />
      <Route path="product" element={<Product />} />
    </Routes>
  );
}

export default MerchantApp;
