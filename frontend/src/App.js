import { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import MobileMenu from "./components/MobileMenu";
import HomePage from "./pages/HomePage";
import ShopPage from "./pages/ShopPage";
import ProductPage from "./pages/ProductPage";
import BlogPage from "./pages/BlogPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import { Toaster } from "./components/ui/sonner";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (item) => {
    setCartItems([...cartItems, item]);
  };

  const handleUpdateQuantity = (index, newQuantity) => {
    const updated = [...cartItems];
    updated[index].quantity = newQuantity;
    setCartItems(updated);
  };

  const handleRemoveItem = (index) => {
    const updated = cartItems.filter((_, i) => i !== index);
    setCartItems(updated);
  };

  const calculateCartTotal = () => {
    const subtotal = cartItems.reduce((sum, item) => {
      const price = item.paymentMethod === 'prepaid' ? item.price : item.codPrice;
      return sum + (price * item.quantity);
    }, 0);
    const shipping = subtotal >= 500 ? 0 : 50;
    return subtotal + shipping;
  };

  return (
    <div className="App">
      <BrowserRouter>
        {/* Mobile-first container */}
        <div className="w-full max-w-md mx-auto min-h-screen bg-white shadow-xl relative overflow-x-hidden">
          <Header cartCount={cartItems.length} onMenuClick={() => setMenuOpen(true)} />
          <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
          
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/product/:id" element={<ProductPage onAddToCart={handleAddToCart} />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route 
              path="/cart" 
              element={
                <CartPage 
                  cartItems={cartItems} 
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemoveItem={handleRemoveItem}
                />
              } 
            />
            <Route 
              path="/checkout" 
              element={
                <CheckoutPage 
                  cartItems={cartItems} 
                  cartTotal={calculateCartTotal()}
                />
              } 
            />
            <Route path="/profile" element={<HomePage />} />
          </Routes>
          
          <Toaster />
        </div>
      </BrowserRouter>
    </div>
  );
}

export default App;
