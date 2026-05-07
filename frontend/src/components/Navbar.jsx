import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { getCartCount } = useCart();
  const cartCount = getCartCount();

  return (
    <header className="flex flex-col w-full z-50 sticky top-0 shadow-sm">
      {/* Top Bar */}
      <div className="bg-surface text-secondary-900 flex items-center h-[72px] px-6 gap-6 text-sm font-medium border-b border-secondary-200">
        {/* Logo */}
        <Link to="/" className="flex items-center h-full group">
          <span className="text-2xl font-extrabold tracking-tight text-primary-600 group-hover:text-primary-700 transition-colors">SmartCart</span>
        </Link>

        {/* Search Bar */}
        <div className="flex-grow flex items-center h-12 rounded-full overflow-hidden bg-secondary-100 border border-transparent focus-within:border-primary-500 focus-within:bg-white transition-all shadow-inner mx-4">
          <select className="hidden md:block bg-transparent text-secondary-600 h-full px-4 outline-none text-sm cursor-pointer border-r border-secondary-200">
            <option>All Categories</option>
            <option>Tech</option>
            <option>Apparel</option>
            <option>Home</option>
          </select>
          <input type="text" className="h-full flex-grow px-4 text-secondary-900 bg-transparent outline-none text-base placeholder-secondary-400" placeholder="Search for premium products..." />
          <button className="bg-primary-600 hover:bg-primary-700 text-white h-full px-6 flex items-center justify-center transition-colors">
            <span className="material-symbols-outlined text-[20px] font-bold">search</span>
          </button>
        </div>

        {/* Account & Lists */}
        <div className="hidden lg:flex flex-col justify-center cursor-pointer hover:text-primary-600 transition-colors">
          <span className="text-xs text-secondary-500">Welcome back</span>
          <span className="text-sm font-bold flex items-center gap-1">My Account <span className="material-symbols-outlined text-[18px]">expand_more</span></span>
        </div>

        {/* Cart */}
        <Link to="/cart" className="flex items-center gap-2 hover:text-primary-600 transition-colors relative h-full">
          <div className="relative flex items-center justify-center bg-secondary-100 p-2.5 rounded-full">
            <span className="material-symbols-outlined text-[22px]">shopping_bag</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-surface">
                {cartCount}
              </span>
            )}
          </div>
          <span className="font-bold hidden md:block">Cart</span>
        </Link>
      </div>

      {/* Sub Bar */}
      <div className="bg-secondary-50 text-secondary-600 flex items-center h-12 px-6 gap-6 text-sm font-medium border-b border-secondary-100 overflow-x-auto whitespace-nowrap hide-scrollbar">
        <div className="flex items-center cursor-pointer hover:text-primary-600 transition-colors gap-1.5">
          <span className="material-symbols-outlined text-[18px]">grid_view</span>
          <span className="font-semibold">Browse All</span>
        </div>
        <a href="#" className="hover:text-primary-600 transition-colors">New Arrivals</a>
        <a href="#" className="hover:text-primary-600 transition-colors">Trending</a>
        <a href="#" className="hover:text-primary-600 transition-colors">Bestsellers</a>
        <a href="#" className="hover:text-primary-600 transition-colors">Customer Support</a>
      </div>
    </header>
  );
};

export default Navbar;
