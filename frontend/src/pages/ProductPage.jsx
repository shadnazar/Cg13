import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, ChevronLeft, Minus, Plus } from 'lucide-react';
import { products } from '../mock';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';

const ProductPage = ({ onAddToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('prepaid');
  const [showStickyBar, setShowStickyBar] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowStickyBar(true);
      } else {
        setShowStickyBar(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-slate-600">Product not found</p>
      </div>
    );
  }

  const currentPrice = paymentMethod === 'prepaid' ? product.price : product.codPrice;
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const handleAddToCart = () => {
    onAddToCart({ ...product, quantity, paymentMethod });
  };

  return (
    <div className="pb-32">
      {/* Back Button */}
      <div className="sticky top-16 z-40 bg-white px-5 py-4 border-b border-slate-100">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-900 font-medium hover:text-sky-500 transition-colors duration-300"
          data-testid="back-button"
        >
          <ChevronLeft className="w-5 h-5" />
          Back
        </button>
      </div>

      {/* Image Gallery */}
      <div className="px-5 py-6">
        <div className="aspect-square bg-slate-50 rounded-2xl overflow-hidden mb-4">
          <img
            src={product.images[selectedImage]}
            alt={product.name}
            className="w-full h-full object-cover"
            data-testid="product-main-image"
          />
        </div>
        {product.images.length > 1 && (
          <div className="flex gap-3 overflow-x-auto scrollbar-hide snap-x snap-mandatory">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`flex-shrink-0 snap-start w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                  selectedImage === index ? 'border-sky-500' : 'border-slate-200'
                }`}
                data-testid={`thumbnail-${index}`}
              >
                <img src={image} alt={`View ${index + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="px-5 py-6 space-y-6">
        {/* Title and Rating */}
        <div>
          <h1
            className="text-2xl font-bold text-slate-900 mb-3 tracking-tight"
            style={{ fontFamily: 'Outfit, sans-serif' }}
            data-testid="product-title"
          >
            {product.name}
          </h1>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
              <span className="text-base font-semibold text-slate-900">{product.rating}</span>
            </div>
            <span className="text-sm text-slate-500">({product.reviews} reviews)</span>
          </div>
        </div>

        {/* Price */}
        <div className="bg-slate-50 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-3xl font-bold text-slate-900" data-testid="product-price">
              ₹{currentPrice}
            </span>
            <span className="text-lg text-slate-400 line-through">₹{product.originalPrice}</span>
            <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
              {discount}% OFF
            </span>
          </div>

          {/* Payment Method Toggle */}
          <div className="space-y-3">
            <p className="text-sm font-medium text-slate-600 mb-2">Select Payment Method:</p>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setPaymentMethod('prepaid')}
                className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                  paymentMethod === 'prepaid'
                    ? 'border-sky-500 bg-sky-50'
                    : 'border-slate-200 bg-white'
                }`}
                data-testid="prepaid-button"
              >
                <p className="text-xs text-slate-500 mb-1">Prepaid</p>
                <p className="text-xl font-bold text-slate-900">₹{product.price}</p>
              </button>
              <button
                onClick={() => setPaymentMethod('cod')}
                className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                  paymentMethod === 'cod'
                    ? 'border-sky-500 bg-sky-50'
                    : 'border-slate-200 bg-white'
                }`}
                data-testid="cod-button"
              >
                <p className="text-xs text-slate-500 mb-1">Cash on Delivery</p>
                <p className="text-xl font-bold text-slate-900">₹{product.codPrice}</p>
              </button>
            </div>
          </div>
        </div>

        {/* Quantity Selector */}
        <div className="flex items-center justify-between">
          <p className="text-base font-medium text-slate-900">Quantity:</p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors duration-300 active:scale-95"
              data-testid="decrease-quantity"
            >
              <Minus className="w-4 h-4 text-slate-900" />
            </button>
            <span className="text-lg font-semibold text-slate-900 min-w-[40px] text-center" data-testid="quantity-value">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors duration-300 active:scale-95"
              data-testid="increase-quantity"
            >
              <Plus className="w-4 h-4 text-slate-900" />
            </button>
          </div>
        </div>

        {/* Key Benefits */}
        <div>
          <h3 className="text-lg font-bold text-slate-900 mb-3" style={{ fontFamily: 'Outfit, sans-serif' }}>
            Key Benefits
          </h3>
          <div className="flex flex-wrap gap-2">
            {product.benefits.map((benefit, index) => (
              <span
                key={index}
                className="bg-sky-50 text-sky-700 px-4 py-2 rounded-full text-sm font-medium"
              >
                {benefit}
              </span>
            ))}
          </div>
        </div>

        {/* Product Details Accordion */}
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="description">
            <AccordionTrigger className="text-base font-semibold" data-testid="description-trigger">
              Description
            </AccordionTrigger>
            <AccordionContent>
              <p className="text-base text-slate-600 leading-relaxed">{product.description}</p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="ingredients">
            <AccordionTrigger className="text-base font-semibold" data-testid="ingredients-trigger">
              Key Ingredients
            </AccordionTrigger>
            <AccordionContent>
              <ul className="space-y-2">
                {product.ingredients.map((ingredient, index) => (
                  <li key={index} className="flex items-center gap-2 text-base text-slate-600">
                    <span className="w-1.5 h-1.5 bg-sky-500 rounded-full"></span>
                    {ingredient}
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="usage">
            <AccordionTrigger className="text-base font-semibold" data-testid="usage-trigger">
              How to Use
            </AccordionTrigger>
            <AccordionContent>
              <p className="text-base text-slate-600 leading-relaxed">{product.howToUse}</p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="results">
            <AccordionTrigger className="text-base font-semibold" data-testid="results-trigger">
              Clinical Results
            </AccordionTrigger>
            <AccordionContent>
              <p className="text-base text-slate-600 leading-relaxed">{product.clinicalResults}</p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          className="w-full bg-sky-500 text-white py-4 rounded-full font-semibold text-base transition-all duration-300 hover:bg-sky-600 active:scale-95 shadow-lg shadow-sky-500/30"
          data-testid="add-to-cart-button"
        >
          Add to Cart - ₹{currentPrice * quantity}
        </button>
      </div>

      {/* Sticky Bottom Bar */}
      {showStickyBar && (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-t border-slate-100 px-5 py-4 transform transition-transform duration-300">
          <div className="max-w-md mx-auto flex items-center gap-4">
            <div className="flex-1">
              <p className="text-sm font-semibold text-slate-900">{product.shortName}</p>
              <p className="text-lg font-bold text-sky-500">₹{currentPrice}</p>
            </div>
            <button
              onClick={handleAddToCart}
              className="bg-sky-500 text-white px-8 py-3 rounded-full font-semibold text-base transition-all duration-300 hover:bg-sky-600 active:scale-95"
              data-testid="sticky-add-to-cart"
            >
              Add to Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductPage;