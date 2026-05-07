import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="bg-background min-h-[70vh] py-12">
        <div className="max-w-[1400px] mx-auto px-6 flex flex-col items-center justify-center text-center">
          <div className="bg-surface p-12 rounded-3xl shadow-soft max-w-lg w-full border border-secondary-100">
            <span className="material-symbols-outlined text-[64px] text-secondary-300 mb-6 block">shopping_bag</span>
            <h2 className="text-3xl font-extrabold text-secondary-900 mb-4 tracking-tight">Your bag is empty.</h2>
            <p className="text-secondary-500 font-medium mb-8">Discover our premium collection and find something you love.</p>
            <div className="flex flex-col gap-4">
              <Link to="/" className="w-full bg-primary-600 hover:bg-primary-700 text-white px-6 py-3.5 rounded-xl text-base font-bold shadow-md transition-all">
                Shop New Arrivals
              </Link>
              <Link to="/" className="w-full bg-surface hover:bg-secondary-50 text-secondary-900 px-6 py-3.5 rounded-xl text-base font-bold shadow-sm border border-secondary-200 transition-all">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen py-10 font-sans">
      <div className="max-w-[1400px] mx-auto px-6 flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Left: Cart Items */}
        <div className="bg-surface p-8 flex-grow rounded-3xl shadow-soft w-full lg:w-auto border border-secondary-100">
          <div className="flex justify-between items-end border-b border-secondary-200 pb-4 mb-6">
            <h1 className="text-3xl font-extrabold text-secondary-900 tracking-tight">Shopping Bag</h1>
            <span className="text-sm font-medium text-secondary-500 uppercase tracking-wider hidden sm:block">Price</span>
          </div>
          
          <button 
            onClick={clearCart}
            className="text-sm font-semibold text-secondary-500 hover:text-accent transition-colors mb-6 flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-[16px]">delete</span> Clear bag
          </button>

          <div className="flex flex-col gap-8">
            {cart.map((item, index) => {
              return (
                <div key={item.id} className={`flex flex-col sm:flex-row gap-6 ${index !== cart.length - 1 ? 'border-b border-secondary-100 pb-8' : ''}`}>
                  <Link to={`/product/${item.id}`} className="w-full sm:w-[200px] h-[200px] bg-secondary-50 flex-shrink-0 flex items-center justify-center p-4 rounded-2xl group transition-colors hover:bg-secondary-100">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>

                  <div className="flex-grow flex flex-col sm:flex-row justify-between pt-2">
                    <div className="flex flex-col gap-2 pr-4">
                      <Link to={`/product/${item.id}`} className="text-xl font-bold text-secondary-900 hover:text-primary-600 transition-colors line-clamp-2 leading-tight">
                        {item.name}
                      </Link>
                      <div className="text-sm font-semibold text-emerald-600 bg-emerald-50 w-max px-2 py-0.5 rounded-md mt-1">In Stock</div>
                      
                      <div className="flex items-center gap-6 mt-4">
                        <div className="flex items-center bg-secondary-50 rounded-xl border border-secondary-200 p-1">
                           <select 
                            className="bg-transparent border-none outline-none font-bold text-secondary-900 py-1 px-3 cursor-pointer"
                            value={item.quantity}
                            onChange={(e) => {
                              const newQty = Number(e.target.value);
                              const diff = newQty - item.quantity;
                              updateQuantity(item.id, diff);
                            }}
                          >
                            {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>Qty: {n}</option>)}
                          </select>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-sm font-semibold text-secondary-500 hover:text-accent transition-colors underline underline-offset-4"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                    
                    <div className="text-right sm:w-[120px] font-extrabold text-2xl text-secondary-900 mt-4 sm:mt-0">
                      ${item.price.toFixed(2)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          
        </div>

        {/* Right: Order Summary */}
        <div className="w-full lg:w-[380px] bg-surface p-8 rounded-3xl shadow-soft border border-secondary-100 sticky top-24">
          <h2 className="text-xl font-extrabold text-secondary-900 tracking-tight mb-6">Order Summary</h2>
          
          <div className="space-y-4 mb-6 border-b border-secondary-100 pb-6">
            <div className="flex justify-between text-secondary-600 font-medium">
              <span>Subtotal ({totalItems} items)</span>
              <span>${getCartTotal().toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-secondary-600 font-medium">
              <span>Shipping</span>
              <span className="text-emerald-600 font-bold">Free</span>
            </div>
            <div className="flex justify-between text-secondary-600 font-medium">
              <span>Estimated Tax</span>
              <span>$0.00</span>
            </div>
          </div>

          <div className="flex justify-between items-end mb-8">
            <span className="text-lg font-bold text-secondary-900">Total</span>
            <span className="text-3xl font-extrabold text-secondary-900 leading-none">${getCartTotal().toFixed(2)}</span>
          </div>

          <button className="w-full bg-primary-600 hover:bg-primary-700 text-white py-4 rounded-xl text-base font-bold shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2 mb-4">
            Proceed to Checkout <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
          
          <div className="text-xs text-center font-medium text-secondary-400 mt-4 flex items-center justify-center gap-1">
             <span className="material-symbols-outlined text-[14px]">lock</span> Secure checkout guaranteed
          </div>
        </div>

      </div>
    </div>
  );
};

export default Cart;
