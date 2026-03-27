import React, { useState, useEffect } from 'react';
import ProductGrid from '../components/products/ProductGrid';
import ProductFilters from '../components/products/ProductFilters';
import { products } from '../helper/products';

const Shop = () => {
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });
  const [inStockOnly, setInStockOnly] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const categories = ['all', ...new Set(products.map(p => p.category.toLowerCase()))];

  // Apply all filters
  useEffect(() => {
    let filtered = [...products];

    // Category filter
    if (activeCategory !== 'all') {
      filtered = filtered.filter(p => p.category.toLowerCase() === activeCategory);
    }

    // Price range filter
    filtered = filtered.filter(p => p.price >= priceRange.min && p.price <= priceRange.max);

    // Stock filter
    if (inStockOnly) {
      filtered = filtered.filter(p => p.inStock);
    }

    // Sorting
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        filtered.sort((a, b) => a.id - b.id);
    }

    setFilteredProducts(filtered);
  }, [activeCategory, sortBy, priceRange, inStockOnly]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };

  const handlePriceRangeChange = (min, max) => {
    setPriceRange({ min, max });
  };

  const handleStockChange = () => {
    setInStockOnly(!inStockOnly);
  };

  const clearAllFilters = () => {
    setActiveCategory('all');
    setSortBy('default');
    setPriceRange({ min: 0, max: 1000 });
    setInStockOnly(false);
  };

  const toggleFilter = () => {
    setIsFilterOpen(!isFilterOpen);
  };

  const closeFilter = () => {
    setIsFilterOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <div className="container-custom py-8 lg:py-12 px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-8 lg:mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent mb-3">
            Shop Our Collection
          </h1>
          <p className="text-gray-600 text-lg">Discover amazing products at best prices</p>
        </div>

        {/* Mobile Filter Button */}
        <div className="lg:hidden mb-6">
          <button
            onClick={toggleFilter}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 flex items-center justify-center gap-2"
          >
            <svg 
              className="w-5 h-5" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" 
              />
            </svg>
            Filters & Sort
            {(activeCategory !== 'all' || priceRange.min > 0 || priceRange.max < 1000 || inStockOnly) && (
              <span className="ml-2 bg-yellow-400 text-purple-900 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                !
              </span>
            )}
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar - Desktop */}
          <div className="hidden lg:block lg:w-1/4">
            <div className="sticky top-24">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-purple-100 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Filters
                  </h2>
                  {(activeCategory !== 'all' || priceRange.min > 0 || priceRange.max < 1000 || inStockOnly) && (
                    <button
                      onClick={clearAllFilters}
                      className="text-sm text-purple-600 hover:text-purple-700 font-semibold"
                    >
                      Clear All
                    </button>
                  )}
                </div>
                <ProductFilters
                  categories={categories}
                  activeCategory={activeCategory}
                  onCategoryChange={handleCategoryChange}
                  priceRange={priceRange}
                  onPriceRangeChange={handlePriceRangeChange}
                  inStockOnly={inStockOnly}
                  onStockChange={handleStockChange}
                  onClearFilters={clearAllFilters}
                />
              </div>
            </div>
          </div>

          {/* Mobile Filter Drawer */}
          {isFilterOpen && (
            <>
              <div 
                className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden transition-opacity duration-300"
                onClick={closeFilter}
              />
              <div className="fixed inset-y-0 left-0 w-85 bg-white z-50 lg:hidden shadow-2xl transform transition-transform duration-300 ease-in-out rounded-r-2xl">
                <div className="flex justify-between items-center p-5 border-b border-purple-100 bg-gradient-to-r from-purple-50 to-pink-50">
                  <h2 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Filters
                  </h2>
                  <button
                    onClick={closeFilter}
                    className="p-2 hover:bg-white rounded-full transition-colors"
                  >
                    <svg 
                      className="w-6 h-6 text-gray-600" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={2} 
                        d="M6 18L18 6M6 6l12 12" 
                      />
                    </svg>
                  </button>
                </div>
                <div className="overflow-y-auto h-full pb-24 px-5">
                  <ProductFilters
                    categories={categories}
                    activeCategory={activeCategory}
                    onCategoryChange={(category) => {
                      handleCategoryChange(category);
                    }}
                    priceRange={priceRange}
                    onPriceRangeChange={handlePriceRangeChange}
                    inStockOnly={inStockOnly}
                    onStockChange={handleStockChange}
                    onClearFilters={() => {
                      clearAllFilters();
                    }}
                  />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5 bg-white border-t border-purple-100 bg-gradient-to-r from-purple-50 to-pink-50">
                  <button
                    onClick={closeFilter}
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-[1.02] transition-all"
                  >
                    Apply Filters
                  </button>
                </div>
              </div>
            </>
          )}
          
          {/* Products Grid */}
          <div className="lg:w-3/4">
            {/* Sorting Bar */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-purple-100 p-5 mb-6">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-gray-700 font-semibold flex items-center gap-1">
                    <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
                    </svg>
                    Sort by:
                  </span>
                  <select
                    value={sortBy}
                    onChange={handleSortChange}
                    className="border-2 border-purple-200 rounded-xl px-4 py-2 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 bg-white"
                  >
                    <option value="default">Default</option>
                    <option value="price-low">💰 Price: Low to High</option>
                    <option value="price-high">💎 Price: High to Low</option>
                    <option value="rating">⭐ Best Rating</option>
                    <option value="name">📝 Name A-Z</option>
                  </select>
                </div>
                
                <div className="flex items-center gap-2 bg-gradient-to-r from-purple-100 to-pink-100 px-4 py-2 rounded-xl">
                  <span className="text-purple-600 font-bold text-lg">{filteredProducts.length}</span>
                  <span className="text-gray-600">products found</span>
                </div>
              </div>
            </div>
            
            {/* Active Filters Display */}
            {(activeCategory !== 'all' || priceRange.min > 0 || priceRange.max < 1000 || inStockOnly) && (
              <div className="flex flex-wrap gap-2 mb-6">
                {activeCategory !== 'all' && (
                  <span className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1.5 rounded-full text-sm">
                    Category: {activeCategory}
                    <button onClick={() => handleCategoryChange('all')} className="hover:bg-white/20 rounded-full p-0.5">
                      ✕
                    </button>
                  </span>
                )}
                {(priceRange.min > 0 || priceRange.max < 1000) && (
                  <span className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-3 py-1.5 rounded-full text-sm">
                    Price: INR {priceRange.min} - INR {priceRange.max}
                    <button onClick={() => handlePriceRangeChange(0, 1000)} className="hover:bg-white/20 rounded-full p-0.5">
                      ✕
                    </button>
                  </span>
                )}
                {inStockOnly && (
                  <span className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1.5 rounded-full text-sm">
                    In Stock Only
                    <button onClick={handleStockChange} className="hover:bg-white/20 rounded-full p-0.5">
                      ✕
                    </button>
                  </span>
                )}
              </div>
            )}
            
            <ProductGrid products={filteredProducts} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;