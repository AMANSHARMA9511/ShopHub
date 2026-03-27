// src/pages/ProductDetail.jsx
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  FaStar, FaStarHalfAlt, FaRegStar, FaShoppingCart, 
  FaHeart, FaRegHeart, FaTruck, FaShieldAlt, FaUndo, 
  FaHeadset, FaCheckCircle, FaShare, FaWhatsapp, 
  FaFacebook, FaTwitter, FaArrowLeft 
} from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import Button from '../components/common/Button';
import { formatINR } from '../helper/currency';
import { products } from '../helper/products';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  
  const product = products.find(p => p.id === parseInt(id));

  // Mock additional images for demo
  const productImages = [
    product?.image,
    product?.image?.replace('?w=400', '?w=401'),
    product?.image?.replace('?w=400', '?w=402'),
  ];

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 flex items-center justify-center py-16">
        <div className="text-center bg-white rounded-2xl shadow-xl p-8 max-w-md mx-4">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            Product Not Found
          </h2>
          <p className="text-gray-600 mb-8">Sorry, the product you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/shop')} className="bg-gradient-to-r from-purple-600 to-pink-600">
            Back to Shop
          </Button>
        </div>
      </div>
    );
  }

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - Math.ceil(rating);
    
    return (
      <div className="flex gap-0.5">
        {[...Array(fullStars)].map((_, i) => (
          <FaStar key={`full-${i}`} className="text-yellow-400" size={20} />
        ))}
        {hasHalfStar && <FaStarHalfAlt className="text-yellow-400" size={20} />}
        {[...Array(emptyStars)].map((_, i) => (
          <FaRegStar key={`empty-${i}`} className="text-yellow-400" size={20} />
        ))}
      </div>
    );
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  const shareProduct = (platform) => {
    const url = window.location.href;
    const text = `Check out ${product.name} on ShopHub!`;
    
    switch(platform) {
      case 'whatsapp':
        window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`, '_blank');
        break;
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
        break;
      default:
        navigator.clipboard.writeText(url);
        alert('Link copied to clipboard!');
    }
    setShowShare(false);
  };

  const features = [
    { icon: FaTruck, title: 'Free Shipping', text: 'On orders over $50', color: 'from-blue-500 to-cyan-500' },
    { icon: FaShieldAlt, title: 'Secure Payment', text: '100% safe checkout', color: 'from-purple-500 to-pink-500' },
    { icon: FaUndo, title: 'Easy Returns', text: '30-day guarantee', color: 'from-green-500 to-emerald-500' },
    { icon: FaHeadset, title: '24/7 Support', text: 'Always here to help', color: 'from-orange-500 to-red-500' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 py-8 lg:py-12">
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="group mb-6 flex items-center gap-2 text-purple-600 hover:text-pink-600 font-semibold transition-all duration-300"
        >
          <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
          Back to Shop
        </button>
        
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-purple-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 p-6 lg:p-8">
            {/* Product Images Section */}
            <div>
              {/* Main Image */}
              <div className="relative group rounded-2xl overflow-hidden bg-gradient-to-br from-purple-50 to-pink-50 mb-4">
                <img
                  src={productImages[selectedImage]}
                  alt={product.name}
                  className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                {!product.inStock && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded-full font-semibold shadow-lg">
                    Out of Stock
                  </div>
                )}
                {product.inStock && product.stock < 10 && (
                  <div className="absolute top-4 left-4 bg-orange-500 text-white px-4 py-2 rounded-full font-semibold shadow-lg animate-pulse">
                    Only {product.stock} left!
                  </div>
                )}
                {/* Wishlist Button */}
                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
                >
                  {isWishlisted ? (
                    <FaHeart className="text-red-500 text-xl" />
                  ) : (
                    <FaRegHeart className="text-gray-600 text-xl" />
                  )}
                </button>
              </div>
              
              {/* Thumbnail Images */}
              <div className="grid grid-cols-3 gap-3">
                {productImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`relative rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                      selectedImage === idx 
                        ? 'border-purple-600 shadow-lg scale-95' 
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-24 object-cover" />
                  </button>
                ))}
              </div>
            </div>
            
            {/* Product Info */}
            <div>
              {/* Category Badge */}
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full px-4 py-2 mb-4">
                <span className="text-2xl">✨</span>
                <span className="text-purple-600 font-semibold text-sm uppercase tracking-wide">
                  {product.category}
                </span>
              </div>
              
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent mb-4">
                {product.name}
              </h1>
              
              {/* Rating */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center">
                  {renderStars(product.rating)}
                </div>
                <span className="text-gray-500 text-sm">
                  {product.rating} out of 5
                </span>
                <span className="text-gray-400">•</span>
                <span className="text-gray-500 text-sm">
                  {product.reviews || 248} reviews
                </span>
              </div>
              
              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    {formatINR(product.price)}
                  </span>
                  {product.originalPrice && (
                    <>
                      <span className="text-lg text-gray-400 line-through">
                        {formatINR(product.originalPrice)}
                      </span>
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                        Save {formatINR(product.originalPrice - product.price)}
                      </span>
                    </>
                  )}
                </div>
                {product.inStock && (
                  <div className="flex items-center gap-2 mt-2">
                    <FaCheckCircle className="text-green-500" />
                    <span className="text-green-600 font-semibold">In Stock</span>
                    <span className="text-gray-400 text-sm">• Ready to ship</span>
                  </div>
                )}
              </div>
              
              {/* Description */}
              <p className="text-gray-600 mb-6 leading-relaxed border-l-4 border-purple-500 pl-4">
                {product.description}
              </p>
              
              {/* Quantity Selector */}
              {product.inStock && (
                <>
                  <div className="mb-6">
                    <label className="block font-semibold text-gray-700 mb-3">Quantity:</label>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-12 h-12 bg-gradient-to-r from-gray-100 to-gray-200 rounded-xl hover:from-gray-200 hover:to-gray-300 transition-all duration-200 flex items-center justify-center text-xl font-bold cursor-pointer shadow-md"
                      >
                        -
                      </button>
                      <span className="w-16 text-center text-2xl font-bold text-purple-600">{quantity}</span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 flex items-center justify-center text-xl font-bold cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 mb-8">
                    <Button
                      onClick={handleAddToCart}
                      className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-xl font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                    >
                      <FaShoppingCart className="mr-2" />
                      Add to Cart • {formatINR(product.price * quantity)}
                    </Button>
                    
                    <div className="relative">
                      <button
                        onClick={() => setShowShare(!showShare)}
                        className="px-6 py-3 border-2 border-purple-300 rounded-xl hover:bg-purple-50 transition-all duration-200 flex items-center gap-2 font-semibold text-purple-600"
                      >
                        <FaShare />
                        Share
                      </button>
                      
                      {showShare && (
                        <div className="absolute top-full right-0 mt-2 bg-white rounded-xl shadow-2xl border border-purple-100 p-2 z-10 animate-fade-in">
                          <button
                            onClick={() => shareProduct('whatsapp')}
                            className="flex items-center gap-2 px-4 py-2 hover:bg-green-50 rounded-lg w-full transition-colors"
                          >
                            <FaWhatsapp className="text-green-500" />
                            <span>WhatsApp</span>
                          </button>
                          <button
                            onClick={() => shareProduct('facebook')}
                            className="flex items-center gap-2 px-4 py-2 hover:bg-blue-50 rounded-lg w-full transition-colors"
                          >
                            <FaFacebook className="text-blue-600" />
                            <span>Facebook</span>
                          </button>
                          <button
                            onClick={() => shareProduct('twitter')}
                            className="flex items-center gap-2 px-4 py-2 hover:bg-sky-50 rounded-lg w-full transition-colors"
                          >
                            <FaTwitter className="text-sky-500" />
                            <span>Twitter</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </>
              )}
              
              {/* Features Grid */}
              <div className="grid grid-cols-2 gap-3 mt-6">
                {features.map((feature, idx) => (
                  <div key={idx} className={`bg-gradient-to-r ${feature.color} bg-opacity-10 rounded-xl p-3 border border-white/20`}>
                    <feature.icon className={`text-2xl mb-2`} style={{ color: feature.color.split(' ')[1] }} />
                    <h4 className="font-semibold text-sm">{feature.title}</h4>
                    <p className="text-xs text-gray-500">{feature.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Related Products Section could be added here */}
        <div className="mt-12 text-center">
          <p className="text-gray-500 text-sm">✨ Quality guaranteed • Secure checkout • Fast delivery ✨</p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;