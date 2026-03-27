import React from 'react';
import { Link } from 'react-router-dom';

const categories = [
  { 
    name: 'Electronics', 
    icon: '💻', 
    gradient: 'from-blue-500 to-cyan-500',
    bgGradient: 'from-blue-50 to-cyan-50',
    hoverGradient: 'from-blue-600 to-cyan-600',
    textColor: 'text-blue-600',
    count: '250+ items'
  },
  { 
    name: 'Fashion', 
    icon: '👕', 
    gradient: 'from-pink-500 to-rose-500',
    bgGradient: 'from-pink-50 to-rose-50',
    hoverGradient: 'from-pink-600 to-rose-600',
    textColor: 'text-pink-600',
    count: '500+ items'
  },
  { 
    name: 'Home & Living', 
    icon: '🏠', 
    gradient: 'from-green-500 to-emerald-500',
    bgGradient: 'from-green-50 to-emerald-50',
    hoverGradient: 'from-green-600 to-emerald-600',
    textColor: 'text-green-600',
    count: '300+ items'
  },
  { 
    name: 'Footwear', 
    icon: '👟', 
    gradient: 'from-yellow-500 to-orange-500',
    bgGradient: 'from-yellow-50 to-orange-50',
    hoverGradient: 'from-yellow-600 to-orange-600',
    textColor: 'text-yellow-600',
    count: '150+ items'
  },
];

const CategorySection = () => {
  return (
    <section className="py-16 lg:py-20 bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full px-4 py-2 mb-4">
            <span className="text-2xl">🛍️</span>
            <span className="text-purple-600 font-semibold">Shop by Category</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent mb-4">
            Browse Collections
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover amazing products across our curated categories
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {categories.map((category, index) => (
            <Link
              key={category.name}
              to={`/shop?category=${category.name.toLowerCase()}`}
              className="group relative"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${category.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300`}></div>
              <div className={`relative bg-gradient-to-br ${category.bgGradient} rounded-2xl p-8 text-center hover:shadow-2xl transition-all duration-300 group-hover:scale-105 border border-white/50`}>
                {/* Icon Container */}
                <div className={`relative inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r ${category.gradient} rounded-2xl mb-6 mx-auto shadow-lg transform group-hover:rotate-6 transition-transform duration-300`}>
                  <span className="text-5xl filter drop-shadow-lg">
                    {category.icon}
                  </span>
                </div>
                
                {/* Category Name */}
                <h3 className={`text-2xl font-bold ${category.textColor} mb-2 group-hover:scale-105 transition-transform duration-300`}>
                  {category.name}
                </h3>
                
                {/* Item Count */}
                <p className="text-gray-500 text-sm mb-4">
                  {category.count}
                </p>
                
                {/* Shop Now Link */}
                <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <span className={`text-sm font-semibold ${category.textColor}`}>
                    Shop Now
                  </span>
                  <svg 
                    className={`w-4 h-4 ${category.textColor} group-hover:translate-x-1 transition-transform duration-300`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.gradient}`}></div>
                </div>
                <div className="absolute bottom-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.gradient}`}></div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Categories Button */}
        <div className="text-center mt-12">
          <Link to="/shop">
            <button className="group relative inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
              <span>View All Categories</span>
              <svg 
                className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CategorySection;