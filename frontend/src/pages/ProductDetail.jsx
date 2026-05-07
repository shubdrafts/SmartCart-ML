import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const fetchProductAndSimilar = async () => {
      setLoading(true);
      setError(null);
      try {
        const [resProduct, resSimilar] = await Promise.all([
          fetch(`http://localhost:5000/api/products/${id}`),
          fetch(`http://localhost:5000/api/products/${id}/similar`)
        ]);

        if (!resProduct.ok) {
          throw new Error('Product not found');
        }

        const dataProduct = await resProduct.json();
        const dataSimilar = resSimilar.ok ? await resSimilar.json() : [];

        setProduct(dataProduct);
        setSimilar(dataSimilar);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    
    window.scrollTo(0, 0);
    fetchProductAndSimilar();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center space-y-4 bg-background">
        <p className="text-xl text-secondary-600 font-medium">{error || 'Product not found'}</p>
        <Link to="/" className="text-primary-600 font-bold hover:underline">Return to Home</Link>
      </div>
    );
  }

  const priceParts = product.price.toFixed(2).split('.');
  const wholeNumber = priceParts[0];
  const decimal = priceParts[1];

  return (
    <div className="bg-background min-h-screen pb-16 font-sans">
      {/* Breadcrumb */}
      <div className="max-w-[1400px] mx-auto px-6 py-6 text-sm text-secondary-500 font-medium">
        <Link to="/" className="hover:text-primary-600 transition-colors">Home</Link>
        <span className="mx-3">/</span>
        <span className="capitalize hover:text-primary-600 transition-colors cursor-pointer">{product.category}</span>
        <span className="mx-3">/</span>
        <span className="text-secondary-900">{product.name}</span>
      </div>

      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12 relative bg-surface p-8 rounded-3xl shadow-soft border border-secondary-100">
          
          {/* Left Column: Image */}
          <div className="w-full lg:w-1/2 flex items-center justify-center bg-secondary-50 rounded-2xl p-10 relative group">
            <span className="absolute top-4 left-4 bg-white text-secondary-900 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm uppercase tracking-wider">{product.niche}</span>
            <img 
              src={product.image} 
              alt={product.name} 
              className="max-w-full max-h-[500px] object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Right Column: Product Details & Buy Box */}
          <div className="w-full lg:w-1/2 flex flex-col pt-4">
            <h1 className="text-3xl lg:text-4xl font-extrabold text-secondary-900 leading-tight mb-2 tracking-tight">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1.5 bg-secondary-50 px-3 py-1 rounded-full">
                <span className="font-bold text-sm text-secondary-900">{product.rating}</span>
                <div className="flex text-amber-400">
                  <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star_half</span>
                </div>
              </div>
              <a href="#" className="text-secondary-500 hover:text-primary-600 transition-colors text-sm font-medium underline underline-offset-4">Read Reviews</a>
            </div>

            <div className="mb-8">
              <div className="flex items-start">
                <span className="text-xl font-semibold text-secondary-900 mt-1 mr-1">$</span>
                <span className="text-5xl font-extrabold text-secondary-900 leading-none tracking-tight">{wholeNumber}</span>
                <span className="text-xl font-semibold text-secondary-900 mt-1 ml-1">{decimal}</span>
              </div>
              <p className="text-secondary-500 text-sm mt-2 font-medium">Taxes included. <span className="text-emerald-600 font-bold">Free shipping</span> worldwide.</p>
            </div>

            <div className="border-t border-secondary-200 py-8">
              <h3 className="font-bold text-lg text-secondary-900 mb-4 tracking-tight">Product Details</h3>
              <ul className="space-y-3">
                {product.tags.map(tag => (
                  <li key={tag} className="flex items-start text-secondary-600">
                    <span className="material-symbols-outlined text-primary-500 mr-2 text-[20px]">check_circle</span>
                    <span className="capitalize">{tag} integrated features.</span>
                  </li>
                ))}
                <li className="flex items-start text-secondary-600">
                  <span className="material-symbols-outlined text-primary-500 mr-2 text-[20px]">check_circle</span>
                  <span>Crafted with premium materials for durability.</span>
                </li>
              </ul>
            </div>

            {/* Actions */}
            <div className="mt-auto flex flex-col sm:flex-row gap-4 pt-4">
              <div className="flex items-center bg-secondary-50 rounded-xl border border-secondary-200 p-1">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white hover:shadow-sm transition-all text-secondary-600"><span className="material-symbols-outlined text-[20px]">remove</span></button>
                <span className="w-12 text-center font-bold text-secondary-900">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white hover:shadow-sm transition-all text-secondary-600"><span className="material-symbols-outlined text-[20px]">add</span></button>
              </div>

              <button 
                onClick={() => {
                  for(let i=0; i<qty; i++) addToCart(product);
                }}
                className="flex-grow bg-primary-600 hover:bg-primary-700 text-white py-4 rounded-xl text-base font-bold shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined">shopping_bag</span>
                Add to Bag - ${(product.price * qty).toFixed(2)}
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Similar Products Slider */}
      {similar.length > 0 && (
        <div className="max-w-[1400px] mx-auto px-6 mt-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-extrabold text-secondary-900 tracking-tight">You May Also Like</h2>
          </div>
          <div className="flex overflow-x-auto gap-6 pb-6 hide-scrollbar snap-x">
            {similar.map(item => (
              <div key={item.id} className="min-w-[240px] w-[240px] snap-start shrink-0">
                <Link to={`/product/${item.id}`} className="block group bg-surface rounded-2xl p-4 border border-secondary-100 shadow-sm hover:shadow-hover hover:-translate-y-1 transition-all duration-300">
                  <div className="h-40 w-full bg-secondary-50 rounded-xl mb-4 flex items-center justify-center p-4 group-hover:bg-secondary-100 transition-colors">
                    <img src={item.image} alt={item.name} className="max-h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <h3 className="text-sm font-bold text-secondary-900 group-hover:text-primary-600 line-clamp-2 mb-1">{item.name}</h3>
                  <p className="text-sm font-medium text-secondary-500">${item.price.toFixed(2)}</p>
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
