import { Routes, Route } from "react-router-dom";
import SignupPage from "../userjsx/usersignup";
import LoginPage from "../userjsx/userlogin";
import HomePage from "../userjsx/userhome";
import Orders from "../userjsx/Orders";
import Cart from "../userjsx/cart";
import ProductDetails from "../userjsx/ProductDetails";
import CategoryItems from "../userjsx/CategoryItems";
import Address from "../userjsx/Address";
import Payment from "../userjsx/Payment";
import OrderSuccess from "../userjsx/OrderSuccess";

function UserApp() {
  return (
    <Routes>
      <Route path="/" element={<SignupPage />} />
      <Route path="login" element={<LoginPage />} />
      <Route path="home" element={<HomePage />} />
      <Route path="orders" element={<Orders />} />
      <Route path="cart" element={<Cart />} />
      <Route path="product/:id" element={<ProductDetails />} />
      <Route path="category/:categoryid" element={<CategoryItems />} />
      <Route path="address" element={<Address />} />
      <Route path="payment" element={<Payment />} />
      <Route path="ordersuccess" element={<OrderSuccess />} />
    </Routes>
  );
}

export default UserApp;

// import { Routes, Route } from "react-router-dom";
// import SignupPage from "../userjsx/usersignup";
// import LoginPage from "../userjsx/userlogin";
// import HomePage from "../userjsx/userhome";

// function UserApp() {
//   return (
//     <Routes>
//       <Route path="/" element={<SignupPage />} />
//       <Route path="login" element={<LoginPage />} />
//       <Route path="home" element={<HomePage />} />
//     </Routes>
//   );
// }

// export default UserApp;
