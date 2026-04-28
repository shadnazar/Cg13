import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const CheckoutPage = ({ cartItems, cartTotal }) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simple validation
    if (!formData.fullName || !formData.email || !formData.phone || !formData.address || !formData.city || !formData.state || !formData.pincode) {
      toast({
        title: 'Incomplete Form',
        description: 'Please fill in all required fields',
        variant: 'destructive'
      });
      return;
    }

    // Mock order placement
    toast({
      title: 'Order Placed Successfully!',
      description: 'You will receive a confirmation email shortly.',
    });

    setTimeout(() => {
      navigate('/');
    }, 2000);
  };

  return (
    <div className="px-5 py-8 pb-12">
      <button
        onClick={() => navigate('/cart')}
        className="flex items-center gap-2 text-slate-900 font-medium hover:text-sky-500 transition-colors duration-300 mb-6"
        data-testid="back-to-cart"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Cart
      </button>

      <h1
        className="text-3xl font-bold text-slate-900 mb-2 tracking-tight"
        style={{ fontFamily: 'Outfit, sans-serif' }}
        data-testid="checkout-title"
      >
        Checkout
      </h1>
      <p className="text-base text-slate-600 mb-8">Complete your order</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Information */}
        <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 space-y-5">
          <h2 className="text-lg font-bold text-slate-900" style={{ fontFamily: 'Outfit, sans-serif' }}>
            Personal Information
          </h2>
          
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-slate-700 mb-2">
              Full Name *
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className="w-full h-12 px-4 text-base border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all duration-300"
              placeholder="Enter your full name"
              data-testid="input-fullname"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full h-12 px-4 text-base border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all duration-300"
              placeholder="your@email.com"
              data-testid="input-email"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">
              Phone Number *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full h-12 px-4 text-base border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all duration-300"
              placeholder="+91 XXXXX XXXXX"
              data-testid="input-phone"
            />
          </div>
        </div>

        {/* Shipping Address */}
        <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 space-y-5">
          <h2 className="text-lg font-bold text-slate-900" style={{ fontFamily: 'Outfit, sans-serif' }}>
            Shipping Address
          </h2>

          <div>
            <label htmlFor="address" className="block text-sm font-medium text-slate-700 mb-2">
              Street Address *
            </label>
            <textarea
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows={3}
              className="w-full px-4 py-3 text-base border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all duration-300 resize-none"
              placeholder="Enter your complete address"
              data-testid="input-address"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="city" className="block text-sm font-medium text-slate-700 mb-2">
                City *
              </label>
              <input
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="w-full h-12 px-4 text-base border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all duration-300"
                placeholder="City"
                data-testid="input-city"
              />
            </div>
            <div>
              <label htmlFor="state" className="block text-sm font-medium text-slate-700 mb-2">
                State *
              </label>
              <input
                type="text"
                id="state"
                name="state"
                value={formData.state}
                onChange={handleChange}
                className="w-full h-12 px-4 text-base border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all duration-300"
                placeholder="State"
                data-testid="input-state"
              />
            </div>
          </div>

          <div>
            <label htmlFor="pincode" className="block text-sm font-medium text-slate-700 mb-2">
              Pincode *
            </label>
            <input
              type="text"
              id="pincode"
              name="pincode"
              value={formData.pincode}
              onChange={handleChange}
              className="w-full h-12 px-4 text-base border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all duration-300"
              placeholder="6-digit pincode"
              data-testid="input-pincode"
            />
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-slate-50 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4" style={{ fontFamily: 'Outfit, sans-serif' }}>
            Order Summary
          </h2>
          <div className="space-y-3 mb-4">
            {cartItems.map((item, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <span className="text-slate-600">{item.shortName} x {item.quantity}</span>
                <span className="font-semibold text-slate-900">
                  ₹{(item.paymentMethod === 'prepaid' ? item.price : item.codPrice) * item.quantity}
                </span>
              </div>
            ))}
          </div>
          <div className="border-t border-slate-200 pt-3">
            <div className="flex items-center justify-between text-lg">
              <span className="font-bold text-slate-900">Total</span>
              <span className="font-bold text-sky-500">₹{cartTotal}</span>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-sky-500 text-white py-4 rounded-full font-semibold text-base transition-all duration-300 hover:bg-sky-600 active:scale-95 shadow-lg shadow-sky-500/30"
          data-testid="place-order-button"
        >
          Place Order
        </button>
      </form>
    </div>
  );
};

export default CheckoutPage;