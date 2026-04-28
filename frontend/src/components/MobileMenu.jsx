import React from 'react';
import { X, Home, ShoppingBag, FileText, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MobileMenu = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  const menuItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: ShoppingBag, label: 'Shop', path: '/shop' },
    { icon: FileText, label: 'Blog', path: '/blog' },
    { icon: User, label: 'Profile', path: '/profile' }
  ];

  const handleNavigate = (path) => {
    navigate(path);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-slate-900/50 z-50 transition-opacity duration-300"
        onClick={onClose}
        data-testid="menu-overlay"
      />
      <div className="fixed top-0 left-0 w-80 h-full bg-white z-50 shadow-2xl transform transition-transform duration-300">
        <div className="p-6">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-2xl font-bold tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
              Menu
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-100 rounded-full transition-colors duration-300"
              data-testid="close-menu-button"
            >
              <X className="w-6 h-6 text-slate-900" />
            </button>
          </div>

          <nav className="space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.path}
                onClick={() => handleNavigate(item.path)}
                className="w-full flex items-center gap-4 px-4 py-4 hover:bg-slate-50 rounded-2xl transition-all duration-300 active:scale-95"
                data-testid={`menu-item-${item.label.toLowerCase()}`}
              >
                <item.icon className="w-5 h-5 text-sky-500" />
                <span className="text-base font-medium text-slate-900">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
};

export default MobileMenu;