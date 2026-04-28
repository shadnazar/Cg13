import React from 'react';
import { useNavigate } from 'react-router-dom';
import { products } from '../mock';
import ProductCard from '../components/ProductCard';

const ShopPage = () => {
  const navigate = useNavigate();

  return (
    <div className="px-5 py-8 pb-12">
      <div className="mb-8">
        <h1
          className="text-3xl font-bold text-slate-900 mb-2 tracking-tight"
          style={{ fontFamily: 'Outfit, sans-serif' }}
          data-testid="shop-title"
        >
          Our Products
        </h1>
        <p className="text-base text-slate-600">Clinically proven skincare solutions</p>
      </div>

      <div className="grid gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ShopPage;