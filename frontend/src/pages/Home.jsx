import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

// Helper for grid cards
const GridCard = ({ title, items, linkText }) => (
  <div className="bg-surface rounded-2xl p-6 flex flex-col h-full shadow-soft hover:shadow-hover transition-shadow duration-300 border border-secondary-100">
    <h2 className="text-xl font-bold mb-5 text-secondary-900 tracking-tight">{title}</h2>
    <div className="grid grid-cols-2 gap-4 flex-grow mb-5">
      {items.slice(0, 4).map(item => (
        <Link key={item.id} to={`/product/${item.id}`} className="flex flex-col items-center group">
          <div className="h-28 w-full bg-secondary-50 rounded-xl flex items-center justify-center p-3 mb-2 group-hover:bg-secondary-100 transition-colors">
            <img src={item.image} alt={item.name} className="max-h-full mix-blend-multiply group-hover:scale-105 transition-transform duration-300" />
          </div>
          <span className="text-xs text-secondary-600 line-clamp-1 font-medium group-hover:text-primary-600 transition-colors">{item.name}</span>
        </Link>
      ))}
    </div>
    <a href="#" className="text-primary-600 hover:text-primary-700 font-semibold text-sm mt-auto inline-flex items-center gap-1 group">
      {linkText}
      <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
    </a>
  </div>
);

const Home = () => {
  const [products, setProducts] = useState([]);
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resProducts, resTrending] = await Promise.all([
          fetch('http://localhost:5000/api/products'),
          fetch('http://localhost:5000/api/products/trending')
        ]);
        if (resProducts.ok && resTrending.ok) {
          setProducts(await resProducts.json());
          setTrending(await resTrending.json());
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        <p className="text-secondary-500 font-medium mt-4">Curating your experience...</p>
      </div>
    );
  }

  const tech = products.filter(p => p.niche === 'Tech' || p.category.toLowerCase() === 'electronics');
  const apparel = products.filter(p => p.niche === 'Apparel' || p.category.toLowerCase() === 'clothing');
  const home = products.filter(p => p.niche === 'Home' || p.category.toLowerCase().includes('home'));

  return (
    <main className="bg-background min-h-screen pb-16 font-sans">
      {/* Hero Banner Area */}
      <div className="relative max-w-[1600px] mx-auto px-4 md:px-8 pt-6">
        <div className="w-full h-[400px] md:h-[500px] rounded-3xl overflow-hidden relative shadow-soft">
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Hero Premium Boutique" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary-900/80 to-transparent flex items-center p-10 md:p-20">
            <div className="max-w-xl text-white">
              <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight leading-tight">Elevate Your Lifestyle.</h1>
              <p className="text-lg md:text-xl text-secondary-200 mb-8 font-medium">Discover our curated collection of premium products, designed to inspire and enrich your everyday life.</p>
              <button className="bg-white text-secondary-900 px-8 py-3.5 rounded-full font-bold text-base hover:bg-primary-50 transition-colors shadow-lg">
                Shop Collection
              </button>
            </div>
          </div>
        </div>

        {/* Overlapping Grid Cards */}
        <div className="relative -mt-16 md:-mt-24 z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            <GridCard title="Tech & Gadgets" items={tech} linkText="Explore tech" />
            <GridCard title="Premium Apparel" items={apparel} linkText="Shop clothing" />
            <GridCard title="Home & Living" items={home} linkText="Upgrade your home" />
            
            <div className="bg-surface rounded-2xl p-6 flex flex-col h-full shadow-soft hover:shadow-hover transition-shadow duration-300 border border-secondary-100">
              <h2 className="text-xl font-bold mb-5 text-secondary-900 tracking-tight">Trending Now</h2>
              {trending.length > 0 && (
                <Link to={`/product/${trending[0].id}`} className="flex flex-col flex-grow group">
                  <div className="flex-grow bg-secondary-50 rounded-xl flex items-center justify-center p-6 mb-4 group-hover:bg-secondary-100 transition-colors relative overflow-hidden">
                    <span className="absolute top-3 left-3 bg-accent text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider">Hot</span>
                    <img src={trending[0].image} alt={trending[0].name} className="max-h-52 mix-blend-multiply group-hover:scale-110 transition-transform duration-500" />
                  </div>
                </Link>
              )}
              <a href="#" className="text-primary-600 hover:text-primary-700 font-semibold text-sm mt-auto inline-flex items-center gap-1 group">
                View all trending
                <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </a>
            </div>
          </div>
        </div>

        {/* Horizontal Scrolling Row - Products */}
        <div className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-extrabold text-secondary-900 tracking-tight">Curated For You</h2>
            <a href="#" className="text-primary-600 hover:text-primary-700 font-semibold text-sm flex items-center gap-1">
              View All <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </a>
          </div>
          <div className="flex overflow-x-auto gap-6 pb-6 hide-scrollbar snap-x">
            {products.map(product => (
              <div key={product.id} className="min-w-[260px] w-[260px] snap-start shrink-0">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>

        {/* Horizontal Scrolling Row - Trending */}
        {trending.length > 0 && (
          <div className="mt-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-extrabold text-secondary-900 tracking-tight">Current Bestsellers</h2>
            </div>
            <div className="flex overflow-x-auto gap-6 pb-6 hide-scrollbar snap-x">
              {trending.map(product => (
                <div key={product.id} className="min-w-[260px] w-[260px] snap-start shrink-0">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default Home;
