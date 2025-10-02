import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Admin from "./pages/Admin";
import AddProduct from "./pages/AddProduct";
import ProductList from "./pages/ProductList";
import Sidebar from "./components/Sidebar";

const App = () => {
  return (
    <div>
      <Navbar />

      <Routes>
        {/* Admin Dashboard - Main Page */}
        <Route path="/admin" element={<Admin />} />

        {/* Add Product Page */}
        <Route path="/addproduct" element={<AddProduct />} />

        {/* Product List Page */}
        <Route path="/listproduct" element={<ProductList />} />

        {/* Default route - redirect to admin or home */}
        <Route path="/" element={<Admin />} />
      </Routes>
    </div>
  );
};

export default App;
