import React from 'react';
import ProductCard from './ProductCard';

const ProductSlider = ({ products, title, subtitle }) => {
  if (!products || products.length === 0) return null;

  return (
    <div className="py-12 border-t border-gray-100 mt-12 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">{title}</h2>
            {subtitle && <p className="mt-2 text-gray-500">{subtitle}</p>}
          </div>
        </div>

        {/* Horizontal Slider */}
        <div className="flex overflow-x-auto space-x-6 pb-8 snap-x snap-mandatory scrollbar-hide py-4 -mx-4 px-4 sm:mx-0 sm:px-0">
          {products.map((product) => (
            <div key={product.id} className="snap-start snap-always shrink-0 w-72 lg:w-80 relative">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
        
      </div>
    </div>
  );
};

export default ProductSlider;
