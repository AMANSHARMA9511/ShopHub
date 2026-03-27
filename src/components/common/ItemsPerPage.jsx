import React from 'react';

const ItemsPerPage = ({ itemsPerPage, onItemsPerPageChange }) => {
  const options = [6, 12, 18, 24];

  return (
    <div className="flex items-center space-x-2">
      <span className="text-gray-600 text-sm">Show:</span>
      <select
        value={itemsPerPage}
        onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
        className="border rounded-lg px-3 py-1 text-sm focus:outline-none focus:border-blue-500"
      >
        {options.map(option => (
          <option key={option} value={option}>
            {option} items
          </option>
        ))}
      </select>
    </div>
  );
};

export default ItemsPerPage;