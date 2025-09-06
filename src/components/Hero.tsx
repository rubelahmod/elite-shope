import React from 'react';
import { ShoppingBag, Star, TrendingUp } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-emerald-300 bg-clip-text text-transparent">
            EliteShop
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Discover premium products from around the world. Quality, style, and innovation all in one place.
          </p>
          
          <div className="flex flex-wrap justify-center gap-8 mb-12">
            <div className="flex items-center space-x-2 text-emerald-300">
              <ShoppingBag className="h-6 w-6" />
              <span className="font-semibold">Premium Quality</span>
            </div>
            <div className="flex items-center space-x-2 text-emerald-300">
              <Star className="h-6 w-6 fill-current" />
              <span className="font-semibold">5-Star Rated</span>
            </div>
            <div className="flex items-center space-x-2 text-emerald-300">
              <TrendingUp className="h-6 w-6" />
              <span className="font-semibold">Trending Products</span>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 max-w-md mx-auto">
            <p className="text-lg font-semibold mb-2">New Collection Available</p>
            <p className="text-gray-300">Free shipping on orders over $50</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;