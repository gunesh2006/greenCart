import React from "react";
import Navbar from "./components/Navbar";
import MainBanner from "./components/mainBanner";
import Home from "./pages/home";
import { Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Footer from "./components/footer";
import Login from "./components/login";
import { useAppContext } from "./context/AppContext";
import ForgotPassword from "./components/forgotPassword";
import AllProducts from "./pages/allProducts";
import CategoriesPage from "./pages/categoriesPage";
import DetailedProduct from "./pages/detailedProduct";
import CartPage from "./pages/cartPage";
import AddressPage from "./pages/AddressPage";
import Map from "./pages/map";
import MyOrder from "./pages/myOrder";

import SellerLogin from "./pages/SellerLogin";
import AddProductPage from "./pages/AddProductPage";
import OrdersPage from "./pages/OrdersPage";
import ProductListPage from "./pages/productListPage";
function App() {
  const isSellerPath = useLocation().pathname.includes("seller");
  const isLoginPage = useLocation().pathname.includes("login");
  const isForgotPassword = useLocation().pathname.includes("forgot_password");
  return (
    <div>
      {isSellerPath || isLoginPage || isForgotPassword ? null : <Navbar />}
      <Toaster />
      <div
        className={`${isSellerPath ? "" : "px-6 md:px-16 lg:px-24 xl:px-32"}`}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/allproducts" element={<AllProducts />} />
          <Route
            path="/allproducts/category/:category"
            element={<CategoriesPage />}
          />
          <Route path="/allproducts/:id" element={<DetailedProduct />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/address" element={<AddressPage />} />
          <Route path="/address/map" element={<Map />} />
          <Route path="/my-orders" element={<MyOrder />} />
          <Route path="/seller-login" element={<SellerLogin />} />
          <Route path="/seller/add-product" element={<AddProductPage />} />
          <Route path="/seller/orders" element={<OrdersPage />} />
          <Route path="/seller/product-list" element={<ProductListPage />} />
        </Routes>
      </div>

      <Routes>
        <Route path="/login" element={<Login />} />
      </Routes>

      <Routes>
        <Route path="/forgot_password" element={<ForgotPassword />} />
      </Routes>

      {isSellerPath || isLoginPage || isForgotPassword ? null : <Footer />}
    </div>
  );
}
export default App;
