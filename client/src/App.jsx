import React from "react";
import Navbar from "./components/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Shop from "./pages/Shop";
import LoginSignUp from "./pages/LoginSignUp";
import Login from "./pages/Login";
import ShopCategory from "./pages/ShopCategory";
import Product from "./pages/Product";
import men_banner from "./assets/Frontend_Assets/banner_mens.png";
import kids_banner from "./assets/Frontend_Assets/banner_kids.png";
import Footer from "./components/Footer";
import TermsAndPrivacy from "./pages/TermsAndPrivacy";
import ScrollToTop from "./components/ScrollTop";
import SingleProduct from "./pages/SingleProduct";
import Cart from "./pages/Cart";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <ScrollToTop />
        <Navbar />
        <Routes>
          <Route path="/" element={<Shop />} />
          <Route
            path="/men"
            element={<ShopCategory banner={men_banner} category="men" />}
          />
          <Route
            path="/women"
            element={<ShopCategory banner={kids_banner} category="women" />}
          />
          <Route
            path="/kids"
            element={<ShopCategory banner={kids_banner} category="kid" />}
          />
          <Route path="/product" element={<Product />} />
          <Route path="/product/:productId" element={<SingleProduct />} />
          <Route path="/:id" element={<Product />} />
          <Route path="/login" element={<Login />} />
          <Route path="/terms" element={<TermsAndPrivacy />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
};

export default App;
