import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const priceParts = product.price.toFixed(2).split('.');
  const wholeNumber = priceParts[0];
  const decimal = priceParts[1];

  return (
    <div className="bg-surface rounded-2xl overflow-hidden flex flex-col h-full border border-secondary-100 shadow-soft hover:shadow-hover hover:-translate-y-1 transition-all duration-300 p-4 relative group">
      <Link to={`/product/${product.id}`} className="block h-52 w-full bg-secondary-50 rounded-xl mb-4 flex items-center justify-center p-4 group-hover:bg-secondary-100 transition-colors">
        <img 
          src={product.image} 
          alt={product.name} 
          className="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </Link>

      <div className="flex flex-col flex-grow">
        <Link to={`/product/${product.id}`} className="block">
          <h3 className="text-base font-semibold text-secondary-900 group-hover:text-primary-600 line-clamp-2 leading-tight transition-colors">
            {product.name}
          </h3>
        </Link>
        
        <div className="flex items-center gap-1.5 mt-2 mb-2">
          <div className="flex text-amber-400">
            <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star_half</span>
          </div>
          <span className="text-[13px] font-medium text-secondary-500">{product.rating}</span>
        </div>

        <div className="flex items-start mt-1">
          <span className="text-sm font-semibold text-secondary-900 mt-1 mr-0.5">$</span>
          <span className="text-2xl font-extrabold text-secondary-900 leading-none">{wholeNumber}</span>
          <span className="text-sm font-semibold text-secondary-900 mt-1 ml-0.5">{decimal}</span>
        </div>

        <div className="mt-2 text-xs font-medium text-secondary-500">
          <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">Free shipping</span> 
        </div>

        <div className="mt-auto pt-5">
          <button 
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
            className="w-full bg-primary-600 hover:bg-primary-700 text-white py-2.5 rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">shopping_cart</span>
            Add to Bag
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
