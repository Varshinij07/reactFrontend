
import React from "react";
import { Route, Routes } from "react-router-dom";

import Home from "../TechnovaPages/Home";
import Products from "../TechnovaPages/Products";
import About from "../TechnovaPages/About";
import Contact from "../TechnovaPages/Contact";
import ProductDetails from "../TechnovaPages/ProductDetails";
import Cart from "../TechnovaPages/Cart";
import Checkout from "../TechnovaPages/Checkout";
import OrderConfirmation from "../TechnovaPages/OrderConfirmation";
import OrderTracking from "../TechnovaPages/OrderTracking";
import Login from "../TechnovaPages/Login";
import Signup from "../TechnovaPages/Signup";
import ForgotPassword from "../TechnovaPages/ForgotPassword";
import Profile from "../TechnovaPages/Profile";
import Wishlist from "../TechnovaPages/Wishlist";
import FAQ from "../TechnovaPages/FAQ";
import Terms from "../TechnovaPages/Terms";
import Privacy from "../TechnovaPages/Privacy";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/product-details" element={<ProductDetails />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/order-confirmation" element={<OrderConfirmation />} />
      <Route path="/order-tracking" element={<OrderTracking />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/faq" element={<FAQ />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/privacy" element={<Privacy />} />
    </Routes>
  );
}

export default AppRoutes;
