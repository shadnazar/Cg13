import React from 'react';
import { Menu, ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Header = ({ cartCount = 0, onMenuClick }) => {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-xl border-b border-slate-100">
      <div className="flex items-center justify-between h-16 px-5">
        <button
          onClick={onMenuClick}
          className="p-2 -ml-2 hover:bg-slate-50 rounded-full transition-colors duration-300"
          data-testid="menu-button"
        >
          <Menu className="w-6 h-6 text-slate-900" />
        </button>

        <button
          onClick={() => navigate('/')}
          className="text-2xl font-bold tracking-tight"
          style={{ fontFamily: 'Outfit, sans-serif' }}
          data-testid="logo-button"
        >
          Celesta<span className="text-sky-500">Glow</span>
        </button>

        <button
          onClick={() => navigate('/cart')}
          className="relative p-2 -mr-2 hover:bg-slate-50 rounded-full transition-colors duration-300"
          data-testid="cart-button"
        >
          <ShoppingCart className="w-6 h-6 text-slate-900" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-sky-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;