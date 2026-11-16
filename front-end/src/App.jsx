import "./App.css";
import CartProvider from "./context/CartProvider";
import MainLayout from "./layouts/MainLayout";
import AuthPage from "./pages/AuthPage";
import ContactPage from "./pages/ContactPage";
import CartPage from "./pages/CartPage";
import BlogPage from "./pages/BlogPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import BlogDetailsPage from "./pagesBlogtDetailsPage";

import HomePage from "./pages/HomePage";
import ShopPage from "./pages/ShopPage";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <CartProvider>
            <MainLayout>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/product/:id" element={<ProductDetailsPage />} />
              <Route path="/blog/:id" element={<BlogDetailsPage />} />
            </MainLayout>
          </CartProvider>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
