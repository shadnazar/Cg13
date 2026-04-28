import React from 'react';
import { Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <div
      onClick={() => navigate(`/product/${product.id}`)}
      className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden transition-all duration-300 hover:shadow-[0_8px_40px_rgb(0,0,0,0.08)] active:scale-95 cursor-pointer"
      data-testid={`product-card-${product.id}`}
    >
      <div className="aspect-square bg-slate-50 overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-5">
        <h3 className="text-base font-semibold text-slate-900 mb-2 tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
          {product.shortName}
        </h3>
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span className="text-sm font-medium text-slate-900">{product.rating}</span>
          </div>
          <span className="text-sm text-slate-500">({product.reviews})</span>
        </div>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xl font-bold text-slate-900">₹{product.price}</span>
          <span className="text-sm text-slate-400 line-through">₹{product.originalPrice}</span>
          <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">{discount}% OFF</span>
        </div>
        <button
          className="w-full bg-sky-500 text-white py-3 rounded-full font-medium transition-all duration-300 hover:bg-sky-600 active:scale-95"
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/product/${product.id}`);
          }}
          data-testid={`view-product-${product.id}`}
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default ProductCard;