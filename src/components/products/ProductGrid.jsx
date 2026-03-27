// src/components/products/ProductGrid.jsx
import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import Pagination from '../common/Pagination';
import ItemsPerPage from '../common/ItemsPerPage';

const ProductGrid = ({ products }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(6);
  const [paginatedProducts, setPaginatedProducts] = useState([]);

  // Calculate pagination
  const totalPages = Math.ceil(products.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  useEffect(() => {
    // Reset to first page when products change or items per page changes
    setCurrentPage(1);
  }, [products, itemsPerPage]);

  useEffect(() => {
    setPaginatedProducts(products.slice(startIndex, endIndex));
  }, [products, currentPage, itemsPerPage, startIndex, endIndex]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    // Scroll to top of products section
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleItemsPerPageChange = (newItemsPerPage) => {
    setItemsPerPage(newItemsPerPage);
  };

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No products found in this category.</p>
      </div>
    );
  }

  return (
    <div>
      {/* Items Per Page and Product Count */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-6">
        <p className="text-gray-600 text-sm sm:text-base">
          Showing {startIndex + 1} to {Math.min(endIndex, products.length)} of {products.length} products
        </p>
        <ItemsPerPage 
          itemsPerPage={itemsPerPage} 
          onItemsPerPageChange={handleItemsPerPageChange} 
        />
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6">
        {paginatedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Pagination */}
      <Pagination 
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default ProductGrid;