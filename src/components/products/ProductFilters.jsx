
import React from 'react';

const ProductFilters = ({ 
  categories, 
  activeCategory, 
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
  inStockOnly,
  onStockChange,
  onClearFilters
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Filters</h3>
        <button
          onClick={onClearFilters}
          className="text-sm text-blue-600 hover:text-blue-700 cursor-pointer"
        >
          Clear All
        </button>
      </div>
      
      {/* Categories */}
      <div className="mb-6">
        <h4 className="font-semibold mb-3">Categories</h4>
        <ul className="space-y-2">
          {categories.map((category) => (
            <li key={category}>
              <button
                onClick={() => onCategoryChange(category)}
                className={`w-full text-left px-3 py-2 rounded-lg transition duration-200 cursor-pointer ${
                  activeCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            </li>
          ))}
        </ul>
      </div>
      
      {/* Price Range */}
      <div className="mb-6 pt-6 border-t">
        <h4 className="font-semibold mb-3">Price Range</h4>
        <div className="space-y-3">
          <div className="flex space-x-2">
            <input
              type="number"
              placeholder="Min"
              value={priceRange.min || ''}
              onChange={(e) => onPriceRangeChange(Number(e.target.value), priceRange.max)}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
            />
            <span className="flex items-center">-</span>
            <input
              type="number"
              placeholder="Max"
              value={priceRange.max || ''}
              onChange={(e) => onPriceRangeChange(priceRange.min, Number(e.target.value))}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
          <button
            onClick={() => onPriceRangeChange(0, 1000)}
            className="text-sm text-blue-600 hover:text-blue-700 cursor-pointer"
          >
            Reset Price
          </button>
        </div>
      </div>
      
      {/* Availability */}
      <div className="pt-6 border-t">
        <h4 className="font-semibold mb-3">Availability</h4>
        <label className="flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={onStockChange}
            className="mr-2"
          />
          <span className="text-gray-600">In Stock Only</span>
        </label>
      </div>
    </div>
  );
};

export default ProductFilters;