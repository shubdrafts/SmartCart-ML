import React from 'react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full flex flex-col font-sans text-sm mt-16 bg-surface border-t border-secondary-200">
      {/* Back to top */}
      <div 
        onClick={scrollToTop}
        className="bg-secondary-50 hover:bg-secondary-100 text-secondary-600 py-6 text-center cursor-pointer font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
      >
        <span className="material-symbols-outlined text-[20px]">arrow_upward</span> Back to top
      </div>

      {/* Main Footer Links */}
      <div className="py-16 flex justify-center">
        <div className="max-w-[1200px] w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 px-8">
          
          <div className="flex flex-col gap-4">
            <h3 className="font-extrabold text-secondary-900 tracking-tight text-lg mb-2">Get to Know Us</h3>
            <a href="#" className="text-secondary-500 font-medium hover:text-primary-600 hover:underline underline-offset-4 transition-colors">Careers</a>
            <a href="#" className="text-secondary-500 font-medium hover:text-primary-600 hover:underline underline-offset-4 transition-colors">Blog</a>
            <a href="#" className="text-secondary-500 font-medium hover:text-primary-600 hover:underline underline-offset-4 transition-colors">About SmartCart</a>
            <a href="#" className="text-secondary-500 font-medium hover:text-primary-600 hover:underline underline-offset-4 transition-colors">Investor Relations</a>
            <a href="#" className="text-secondary-500 font-medium hover:text-primary-600 hover:underline underline-offset-4 transition-colors">SmartCart Devices</a>
            <a href="#" className="text-secondary-500 font-medium hover:text-primary-600 hover:underline underline-offset-4 transition-colors">Innovation Hub</a>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-extrabold text-secondary-900 tracking-tight text-lg mb-2">Partner with Us</h3>
            <a href="#" className="text-secondary-500 font-medium hover:text-primary-600 hover:underline underline-offset-4 transition-colors">Sell on SmartCart</a>
            <a href="#" className="text-secondary-500 font-medium hover:text-primary-600 hover:underline underline-offset-4 transition-colors">SmartCart for Business</a>
            <a href="#" className="text-secondary-500 font-medium hover:text-primary-600 hover:underline underline-offset-4 transition-colors">Become an Affiliate</a>
            <a href="#" className="text-secondary-500 font-medium hover:text-primary-600 hover:underline underline-offset-4 transition-colors">Advertise Your Products</a>
            <a href="#" className="text-secondary-500 font-medium hover:text-primary-600 hover:underline underline-offset-4 transition-colors">Partner Network</a>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-extrabold text-secondary-900 tracking-tight text-lg mb-2">Payment Solutions</h3>
            <a href="#" className="text-secondary-500 font-medium hover:text-primary-600 hover:underline underline-offset-4 transition-colors">SmartCart Rewards Card</a>
            <a href="#" className="text-secondary-500 font-medium hover:text-primary-600 hover:underline underline-offset-4 transition-colors">Shop with Points</a>
            <a href="#" className="text-secondary-500 font-medium hover:text-primary-600 hover:underline underline-offset-4 transition-colors">Reload Your Balance</a>
            <a href="#" className="text-secondary-500 font-medium hover:text-primary-600 hover:underline underline-offset-4 transition-colors">Currency Converter</a>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-extrabold text-secondary-900 tracking-tight text-lg mb-2">Let Us Help You</h3>
            <a href="#" className="text-secondary-500 font-medium hover:text-primary-600 hover:underline underline-offset-4 transition-colors">Your Account</a>
            <a href="#" className="text-secondary-500 font-medium hover:text-primary-600 hover:underline underline-offset-4 transition-colors">Your Orders</a>
            <a href="#" className="text-secondary-500 font-medium hover:text-primary-600 hover:underline underline-offset-4 transition-colors">Shipping Rates & Policies</a>
            <a href="#" className="text-secondary-500 font-medium hover:text-primary-600 hover:underline underline-offset-4 transition-colors">Returns & Replacements</a>
            <a href="#" className="text-secondary-500 font-medium hover:text-primary-600 hover:underline underline-offset-4 transition-colors">Help Center</a>
          </div>

        </div>
      </div>

      {/* Footer Bottom Logo & Legal */}
      <div className="bg-secondary-50 py-12 flex flex-col items-center border-t border-secondary-200">
        <div className="text-3xl font-extrabold tracking-tight text-primary-600 mb-6">SmartCart</div>
        <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-secondary-600 mb-4 px-4">
          <a href="#" className="hover:text-primary-600 transition-colors">Conditions of Use</a>
          <a href="#" className="hover:text-primary-600 transition-colors">Privacy Notice</a>
          <a href="#" className="hover:text-primary-600 transition-colors">Consumer Health Data</a>
          <a href="#" className="hover:text-primary-600 transition-colors">Cookie Preferences</a>
        </div>
        <div className="text-sm font-medium text-secondary-400">
          © {new Date().getFullYear()}, SmartCart.com, Inc. or its affiliates
        </div>
      </div>
    </footer>
  );
};

export default Footer;
