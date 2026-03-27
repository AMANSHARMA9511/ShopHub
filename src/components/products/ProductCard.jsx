import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaShoppingCart, FaHeart, FaEye, FaCheckCircle } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import Button from '../common/Button';
import { formatINR } from '../../helper/currency';

const ProductCard = ({ product }) => {
  const { addToCart, removeFromCart, updateQuantity, cart } = useCart();
  const itemInCart = cart.find((item) => item.id === product.id);
  const cartQuantity = itemInCart ? itemInCart.quantity : 0;
  const [isHovered, setIsHovered] = React.useState(false);
  const [isWishlisted, setIsWishlisted] = React.useState(false);

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <FaStar
          key={i}
          className={`${i <= rating ? 'text-yellow-400' : 'text-gray-300'} transition-colors duration-200`}
          size={14}
        />
      );
    }
    return stars;
  };

  return (
    <div 
      className="group relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] border border-purple-100"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Wishlist Button */}
      <button
        onClick={() => setIsWishlisted(!isWishlisted)}
        className="absolute top-3 right-3 z-10 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110"
      >
        <FaHeart 
          className={`${isWishlisted ? 'text-red-500 fill-current' : 'text-gray-400'} transition-colors duration-200`} 
          size={18}
        />
      </button>

      {/* Stock Badge */}
      {!product.inStock && (
        <div className="absolute top-3 left-3 z-10 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-md">
          Out of Stock
        </div>
      )}
      
      {product.inStock && product.stock < 10 && (
        <div className="absolute top-3 left-3 z-10 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-md animate-pulse">
          Only {product.stock} left
        </div>
      )}

      <Link to={`/product/${product.id}`}>
        <div className="relative h-64 overflow-hidden bg-gradient-to-br from-purple-50 to-pink-50">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
          />
          
          {/* Quick View Overlay */}
          <div className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300`}>
            <button className="bg-white text-purple-600 px-4 py-2 rounded-xl font-semibold transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl">
              <FaEye className="text-purple-600" />
              Quick View
            </button>
          </div>
        </div>
      </Link>
      
      <div className="p-5">
        <Link to={`/product/${product.id}`}>
          <h3 className="text-lg font-bold text-gray-800 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-pink-600 group-hover:bg-clip-text transition-all duration-300 mb-2 line-clamp-1">
            {product.name}
          </h3>
        </Link>
        
        {/* Rating */}
        <div className="flex items-center mb-2">
          <div className="flex gap-0.5">
            {renderStars(product.rating)}
          </div>
          <span className="ml-2 text-xs text-gray-500">({product.rating})</span>
          <span className="ml-2 text-xs text-gray-400">• {product.reviews || 128} reviews</span>
        </div>
        
        {/* Description */}
        <p className="text-gray-500 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>
        
        {/* Price */}
        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            {formatINR(product.price)}
          </span>
          {product.originalPrice && (
            <>
              <span className="text-sm text-gray-400 line-through">
                {formatINR(product.originalPrice)}
              </span>
              <span className="text-xs text-green-600 font-semibold bg-green-100 px-2 py-0.5 rounded-full">
                Save {formatINR(product.originalPrice - product.price)}
              </span>
            </>
          )}
        </div>

        {/* Cart Status */}
        <div className="mt-4 space-y-3">
          {cartQuantity > 0 && (
            <div className="flex items-center justify-between mb-2 p-2 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-green-500 text-sm" />
                <span className="text-xs text-green-700 font-semibold">
                  In Cart: {cartQuantity} item{cartQuantity > 1 ? 's' : ''}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Link to="/cart" className="text-xs text-purple-600 hover:text-purple-700 font-semibold hover:underline">
                  View Cart
                </Link>
                <button
                  onClick={() => removeFromCart(product.id)}
                  className="text-xs text-red-500 hover:text-red-600 font-semibold hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
          )}

          {cartQuantity > 0 ? (
            <div className="grid grid-cols-[44px_1fr_44px] gap-2">
              <button
                onClick={() =>
                  cartQuantity === 1
                    ? removeFromCart(product.id)
                    : updateQuantity(product.id, cartQuantity - 1)
                }
                className="bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transform transition-all duration-200 flex items-center justify-center"
                disabled={!product.inStock}
              >
                <span className="text-lg font-bold">-</span>
              </button>
              <div className="h-10 rounded-xl border-2 border-purple-200 flex items-center justify-center text-sm font-bold bg-gradient-to-r from-purple-50 to-pink-50 text-purple-700">
                {cartQuantity} item{cartQuantity > 1 ? 's' : ''}
              </div>
              <button
                onClick={() => addToCart(product)}
                disabled={!product.inStock}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transform transition-all duration-200 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="text-lg font-bold">+</span>
              </button>
            </div>
          ) : (
            <button
              onClick={() => addToCart(product)}
              disabled={!product.inStock}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2.5 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transform transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
            >
              <FaShoppingCart className="group-hover:scale-110 transition-transform duration-200" />
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </button>
          )}
        </div>

        {/* Free Shipping Badge */}
        {product.price > 50 && (
          <div className="mt-3 text-center">
            <span className="text-xs text-green-600 bg-green-50 px-3 py-1 rounded-full inline-flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Free Shipping
            </span>
          </div>
        )}
      </div>

      {/* Decorative Gradient Border */}
      <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
    </div>
  );
};

export default ProductCard;