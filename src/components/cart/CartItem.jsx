import React, { useState } from 'react';
import { FaTrash, FaHeart, FaShoppingCart, FaPlus, FaMinus } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import Button from '../common/Button';
import { formatINR } from '../../helper/currency';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleQuantityUpdate = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= 99) {
      updateQuantity(item.id, newQuantity);
    }
  };

  return (
    <div 
      className="group relative bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 mb-4 border border-purple-100 overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Gradient Border Effect */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 p-5 items-center">
        {/* Product Info */}
        <div className="md:col-span-5 flex items-center gap-4">
          <div className="relative">
            <div className="w-24 h-24 rounded-2xl overflow-hidden bg-gradient-to-br from-purple-50 to-pink-50 shadow-md">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            {/* Wishlist Button */}
            <button
              onClick={() => setIsWishlisted(!isWishlisted)}
              className="absolute -top-2 -right-2 bg-white rounded-full p-1.5 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110"
            >
              {isWishlisted ? (
                <FaHeart className="text-red-500 text-xs" />
              ) : (
                <FaHeart className="text-gray-400 text-xs" />
              )}
            </button>
          </div>
          
          <div className="flex-1">
            <h3 className="font-bold text-gray-800 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-pink-600 group-hover:bg-clip-text transition-all duration-300 mb-1">
              {item.name}
            </h3>
            <p className="text-gray-500 text-xs mb-2">Category: {item.category}</p>
            {/* Stock Status */}
            {item.inStock && item.stock < 10 && (
              <span className="inline-flex items-center gap-1 text-xs text-orange-600 bg-orange-50 px-2 py-1 rounded-full">
                <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse"></span>
                Only {item.stock} left
              </span>
            )}
          </div>
        </div>
        
        {/* Price */}
        <div className="md:col-span-2 text-center">
          <div className="inline-flex flex-col">
            <span className="text-sm text-gray-500 mb-1">Unit Price</span>
            <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {formatINR(item.price)}
            </span>
            {item.originalPrice && (
              <span className="text-xs text-gray-400 line-through">
                {formatINR(item.originalPrice)}
              </span>
            )}
          </div>
        </div>
        
        {/* Quantity */}
        <div className="md:col-span-2">
          <div className="flex items-center justify-center">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-1 shadow-inner">
              <button
                onClick={() => handleQuantityUpdate(item.quantity - 1)}
                className="w-9 h-9 bg-white rounded-lg hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 hover:text-white transition-all duration-200 flex items-center justify-center text-gray-600 hover:text-white shadow-sm hover:shadow-md cursor-pointer group"
              >
                <FaMinus className="text-sm group-hover:scale-110 transition-transform" />
              </button>
              <span className="w-12 text-center font-bold text-lg text-purple-600">
                {item.quantity}
              </span>
              <button
                onClick={() => handleQuantityUpdate(item.quantity + 1)}
                className="w-9 h-9 bg-white rounded-lg hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 hover:text-white transition-all duration-200 flex items-center justify-center text-gray-600 hover:text-white shadow-sm hover:shadow-md cursor-pointer group"
              >
                <FaPlus className="text-sm group-hover:scale-110 transition-transform" />
              </button>
            </div>
          </div>
        </div>
        
        {/* Total */}
        <div className="md:col-span-2 text-center">
          <div className="inline-flex flex-col">
            <span className="text-sm text-gray-500 mb-1">Subtotal</span>
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {formatINR(item.price * item.quantity)}
            </span>
          </div>
        </div>
        
        {/* Remove Button */}
        <div className="md:col-span-1 text-center">
          <button
            onClick={() => removeFromCart(item.id)}
            className="group relative p-2 rounded-xl hover:bg-red-50 transition-all duration-200 cursor-pointer"
          >
            <FaTrash className="text-gray-400 group-hover:text-red-500 group-hover:scale-110 transition-all duration-200" size={18} />
            <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
              Remove item
            </span>
          </button>
        </div>
      </div>
      
      {/* Mobile Summary (visible on mobile only) */}
      <div className="md:hidden flex justify-between items-center p-4 bg-gradient-to-r from-purple-50 to-pink-50 border-t border-purple-100">
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">Quantity:</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleQuantityUpdate(item.quantity - 1)}
              className="w-8 h-8 bg-white rounded-lg shadow-sm hover:bg-purple-600 hover:text-white transition-all"
            >
              -
            </button>
            <span className="font-semibold w-8 text-center">{item.quantity}</span>
            <button
              onClick={() => handleQuantityUpdate(item.quantity + 1)}
              className="w-8 h-8 bg-white rounded-lg shadow-sm hover:bg-purple-600 hover:text-white transition-all"
            >
              +
            </button>
          </div>
        </div>
        <div className="text-right">
          <span className="text-xs text-gray-500 block">Total</span>
          <span className="text-xl font-bold text-purple-600">{formatINR(item.price * item.quantity)}</span>
        </div>
      </div>
    </div>
  );
};

export default CartItem;