import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Minus, Plus, ArrowRight } from 'lucide-react';

const CartPage = ({ cartItems, onUpdateQuantity, onRemoveItem }) => {
  const navigate = useNavigate();

  const subtotal = cartItems.reduce((sum, item) => {
    const price = item.paymentMethod === 'prepaid' ? item.price : item.codPrice;
    return sum + (price * item.quantity);
  }, 0);

  const shipping = subtotal >= 500 ? 0 : 50;
  const total = subtotal + shipping;

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-5">
        <div className="w-32 h-32 bg-slate-100 rounded-full flex items-center justify-center mb-6">
          <svg className="w-16 h-16 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
          Your Cart is Empty
        </h2>
        <p className="text-base text-slate-600 mb-8 text-center">Add products to start your skincare journey</p>
        <button
          onClick={() => navigate('/shop')}
          className="bg-sky-500 text-white px-8 py-4 rounded-full font-semibold text-base transition-all duration-300 hover:bg-sky-600 active:scale-95"
          data-testid="shop-now-button"
        >
          Shop Now
        </button>
      </div>
    );
  }

  return (
    <div className="pb-32">
      <div className="px-5 py-8">
        <h1
          className="text-3xl font-bold text-slate-900 mb-2 tracking-tight"
          style={{ fontFamily: 'Outfit, sans-serif' }}
          data-testid="cart-title"
        >
          Your Cart
        </h1>
        <p className="text-base text-slate-600 mb-8">{cartItems.length} {cartItems.length === 1 ? 'item' : 'items'}</p>

        {/* Cart Items */}
        <div className="space-y-4 mb-8">
          {cartItems.map((item, index) => {
            const price = item.paymentMethod === 'prepaid' ? item.price : item.codPrice;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-5"
                data-testid={`cart-item-${index}`}
              >
                <div className="flex gap-4">
                  <div className="w-24 h-24 bg-slate-50 rounded-xl overflow-hidden flex-shrink-0">
                    <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-semibold text-slate-900 mb-1 truncate">{item.shortName}</h3>
                    <p className="text-xs text-slate-500 mb-2">
                      {item.paymentMethod === 'prepaid' ? 'Prepaid' : 'Cash on Delivery'}
                    </p>
                    <p className="text-lg font-bold text-slate-900">₹{price}</p>
                  </div>
                  <button
                    onClick={() => onRemoveItem(index)}
                    className="p-2 hover:bg-red-50 rounded-full transition-colors duration-300 h-fit"
                    data-testid={`remove-item-${index}`}
                  >
                    <Trash2 className="w-5 h-5 text-red-500" />
                  </button>
                </div>
                <div className="flex items-center justify-end gap-4 mt-4">
                  <button
                    onClick={() => onUpdateQuantity(index, Math.max(1, item.quantity - 1))}
                    className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors duration-300 active:scale-95"
                    data-testid={`decrease-${index}`}
                  >
                    <Minus className="w-3 h-3 text-slate-900" />
                  </button>
                  <span className="text-base font-semibold text-slate-900 min-w-[30px] text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                    className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors duration-300 active:scale-95"
                    data-testid={`increase-${index}`}
                  >
                    <Plus className="w-3 h-3 text-slate-900" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Order Summary */}
        <div className="bg-slate-50 rounded-2xl p-6 space-y-4">
          <h3 className="text-lg font-bold text-slate-900" style={{ fontFamily: 'Outfit, sans-serif' }}>
            Order Summary
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between text-base">
              <span className="text-slate-600">Subtotal</span>
              <span className="font-semibold text-slate-900">₹{subtotal}</span>
            </div>
            <div className="flex items-center justify-between text-base">
              <span className="text-slate-600">Shipping</span>
              <span className="font-semibold text-slate-900">{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
            </div>
            {subtotal < 500 && (
              <p className="text-xs text-slate-500">Add ₹{500 - subtotal} more for free shipping</p>
            )}
            <div className="border-t border-slate-200 pt-3">
              <div className="flex items-center justify-between text-lg">
                <span className="font-bold text-slate-900">Total</span>
                <span className="font-bold text-sky-500" data-testid="cart-total">₹{total}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Checkout Button */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-t border-slate-100 px-5 py-4">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => navigate('/checkout')}
            className="w-full bg-sky-500 text-white py-4 rounded-full font-semibold text-base transition-all duration-300 hover:bg-sky-600 active:scale-95 shadow-lg shadow-sky-500/30 flex items-center justify-center gap-2"
            data-testid="checkout-button"
          >
            Proceed to Checkout
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;