import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UserApp from "./appfunctions/userapp";
import MerchantApp from "./appfunctions/merchantapp";
import HomePage from "./HomePage";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/user/*" element={<UserApp />} />
        <Route path="/merchant/*" element={<MerchantApp />} />
      </Routes>
    </Router>
  );
}

// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import SignupPage from "./userjsx/usersignup";
// import LoginPage from "./userjsx/userlogin";
// import HomePage from "./userjsx/userhome";
// import MerchantSignup from "./merchantjsx/merchantsignup";
// import MerchantLogin from "./merchantjsx/merchantlogin";
// import MerchantHome from "./merchantjsx/merchanthome";

// export default function App() {
//   return (
//     <Router>
//       <Routes>
//         {/* <Route path="/" element={<SignupPage />} />
//         <Route path="/user/login" element={<LoginPage />} />
//         <Route path="/user/home" element={<HomePage />} /> */}
//         <Route path="/" element={<MerchantSignup />} />
//         <Route path="/merchant/login" element={<MerchantLogin />} />
//         <Route path="/merchant/home" element={<MerchantHome />} />
//       </Routes>
//     </Router>
//   );
// }
