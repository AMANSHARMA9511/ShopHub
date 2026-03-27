import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Button from '../components/common/Button';
import { formatINR } from '../helper/currency';
import { 
  FaShoppingCart, FaTruck, FaShieldAlt, FaLock, 
  FaArrowRight, FaCheckCircle, FaTimes, FaGift, 
  FaHeart, FaStar, FaWhatsapp, FaEnvelope 
} from 'react-icons/fa';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, getCartTotal, clearCart } = useCart();
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  
  const total = getCartTotal();
  const shipping = total > 50 ? 0 : 10;
  const tax = total * 0.1;
  const grandTotal = total + shipping + tax;

  const generateOrderNumber = () => {
    const prefix = 'ORD';
    const timestamp = Date.now().toString().slice(-8);
    const random = Math.random().toString(36).substr(2, 4).toUpperCase();
    return `${prefix}-${timestamp}-${random}`;
  };

  const handlePlaceOrder = () => {
    const newOrderNumber = generateOrderNumber();
    setOrderNumber(newOrderNumber);
    setShowConfirmation(true);
  };

  const confirmOrder = () => {
    setShowConfirmation(false);
    setOrderPlaced(true);
    clearCart();
    
    // Auto redirect after 3 seconds
    setTimeout(() => {
      navigate('/shop');
    }, 3000);
  };

  const cancelOrder = () => {
    setShowConfirmation(false);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 py-12 flex items-center justify-center">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto animate-fade-in-up">
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-8 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full filter blur-3xl"></div>
                  <div className="absolute bottom-0 right-0 w-64 h-64 bg-yellow-300 rounded-full filter blur-3xl"></div>
                </div>
                <div className="relative">
                  <div className="inline-flex items-center justify-center w-24 h-24 bg-white rounded-full mb-4 animate-bounce">
                    <FaCheckCircle className="text-green-500 text-5xl" />
                  </div>
                  <h2 className="text-3xl lg:text-4xl font-bold text-white mb-2">Order Confirmed! 🎉</h2>
                  <p className="text-green-100 text-lg">Thank you for shopping with us</p>
                </div>
              </div>
              
              <div className="p-8 text-center">
                <div className="mb-6">
                  <p className="text-gray-600 mb-2 text-sm uppercase tracking-wide">Order Number</p>
                  <p className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    {orderNumber}
                  </p>
                </div>
                
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-600">Total Amount</span>
                    <span className="text-2xl font-bold text-purple-600">{formatINR(grandTotal)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Items</span>
                    <span className="text-gray-700 font-semibold">{cart.length} products</span>
                  </div>
                </div>
                
                <div className="flex flex-col gap-3 mb-6">
                  <p className="text-gray-600 text-sm">
                    📧 Confirmation email sent to your registered email address
                  </p>
                  <p className="text-gray-600 text-sm">
                    🚚 Estimated delivery: 3-5 business days
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/shop">
                    <Button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8">
                      Continue Shopping
                    </Button>
                  </Link>
                  <Link to="/orders">
                    <Button variant="outline" className="border-2 border-purple-300 text-purple-600">
                      View My Orders
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 py-12 flex items-center justify-center">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="text-6xl mb-4 animate-bounce">🛒</div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
                Your cart is empty
              </h2>
              <p className="text-gray-600 mb-8">Add some amazing products to your cart before checking out</p>
              <Link to="/shop">
                <Button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                  Browse Products
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 py-10 lg:py-12">
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full px-4 py-2 mb-4 animate-pulse">
            <span className="text-2xl">🛍️</span>
            <span className="text-purple-600 font-semibold">Secure Checkout</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent mb-4">
            Checkout
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Complete your purchase with our secure payment system
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Checkout Card */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-purple-100">
              {/* Progress Steps */}
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 border-b border-purple-100">
                <div className="flex justify-between items-center">
                  {['Cart', 'Checkout', 'Payment'].map((step, index) => (
                    <div key={step} className="flex-1 text-center relative">
                      <div className={`relative z-10 inline-flex items-center justify-center w-10 h-10 rounded-full mb-2 transition-all duration-300 ${
                        index <= 1 
                          ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg' 
                          : 'bg-gray-200 text-gray-400'
                      }`}>
                        {index < 1 ? <FaCheckCircle className="text-sm" /> : index + 1}
                      </div>
                      <div className={`text-sm font-semibold ${
                        index <= 1 ? 'text-purple-600' : 'text-gray-400'
                      }`}>
                        {step}
                      </div>
                      {index < 2 && (
                        <div className={`absolute top-5 left-1/2 w-full h-0.5 ${
                          index < 1 ? 'bg-gradient-to-r from-purple-600 to-pink-600' : 'bg-gray-200'
                        }`}></div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 lg:p-8">
                {/* Order Summary Message */}
                <div className="mb-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center shadow-lg">
                        <FaShoppingCart className="text-white text-lg" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-1">Ready to complete your order?</h3>
                      <p className="text-sm text-gray-600">
                        Review your cart items below and click "Place Order" to confirm. Your information is secure with us.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Cart Items Preview */}
                <div className="mb-6">
                  <h2 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                    <span className="w-1 h-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"></span>
                    Order Summary
                  </h2>
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {cart.map((item) => (
                      <div key={item.id} className="flex gap-3 p-3 bg-gray-50 rounded-xl hover:shadow-md transition-shadow">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-16 h-16 rounded-lg object-cover border border-purple-100"
                        />
                        <div className="flex-1">
                          <p className="font-semibold text-gray-800 text-sm">{item.name}</p>
                          <p className="text-xs text-gray-500">Quantity: {item.quantity}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-purple-600">{formatINR(item.price * item.quantity)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 pt-4 border-t border-gray-200">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-semibold text-gray-800">{formatINR(total)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <FaTruck className="text-blue-500 text-sm" />
                      <span className="text-gray-600">Shipping</span>
                    </div>
                    <span className={`font-semibold ${shipping === 0 ? 'text-green-600' : 'text-gray-800'}`}>
                      {shipping === 0 ? (
                        <span className="flex items-center gap-1">
                          Free
                          <span className="text-xs bg-green-100 text-green-600 px-1.5 py-0.5 rounded-full">🎉</span>
                        </span>
                      ) : (
                        formatINR(shipping)
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <FaLock className="text-purple-500 text-sm" />
                      <span className="text-gray-600">Tax (10%)</span>
                    </div>
                    <span className="font-semibold text-gray-800">{formatINR(tax)}</span>
                  </div>
                  
                  {total > 50 && (
                    <div className="flex justify-between items-center bg-green-50 p-2 rounded-lg">
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-green-600 text-sm" />
                        <span className="text-green-700 text-sm font-semibold">Free Shipping Applied</span>
                      </div>
                      <span className="text-green-600 text-sm">-{formatINR(shipping)}</span>
                    </div>
                  )}
                  
                  <div className="flex justify-between items-center pt-3 border-t-2 border-dashed border-purple-200">
                    <span className="text-lg font-bold text-gray-800">Total</span>
                    <div className="text-right">
                      <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                        {formatINR(grandTotal)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Free Shipping Notice */}
                {total < 50 && (
                  <div className="mt-4 p-3 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl border border-orange-200">
                    <div className="flex items-center gap-2">
                      <FaTruck className="text-orange-600" />
                      <p className="text-sm text-orange-700">
                        Add <span className="font-bold">{formatINR(50 - total)}</span> more to get free shipping!
                      </p>
                    </div>
                    <div className="w-full bg-orange-200 rounded-full h-1.5 mt-2">
                      <div 
                        className="bg-gradient-to-r from-orange-500 to-red-500 h-1.5 rounded-full transition-all duration-500"
                        style={{ width: `${Math.min((total / 50) * 100, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 mt-6 pt-4 border-t border-gray-200">
                  <Link to="/cart" className="flex-1">
                    <Button variant="outline" className="w-full border-2 border-purple-300 text-purple-600 hover:bg-purple-50">
                      Back to Cart
                    </Button>
                  </Link>
                  <Button 
                    onClick={handlePlaceOrder}
                    className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white group relative overflow-hidden"
                  >
                    <span className="flex items-center justify-center gap-2 relative z-10">
                      Place Order
                      <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </Button>
                </div>

                {/* Security Badges */}
                <div className="mt-6 pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-center gap-4 text-center">
                    <div className="flex flex-col items-center">
                      <FaLock className="text-green-600 text-lg mb-1" />
                      <p className="text-xs text-gray-500">Secure Payment</p>
                    </div>
                    <div className="flex flex-col items-center">
                      <FaShieldAlt className="text-purple-600 text-lg mb-1" />
                      <p className="text-xs text-gray-500">Buyer Protection</p>
                    </div>
                    <div className="flex flex-col items-center">
                      <FaCheckCircle className="text-blue-600 text-lg mb-1" />
                      <p className="text-xs text-gray-500">Guaranteed</p>
                    </div>
                  </div>
                  <p className="text-center text-xs text-gray-400 mt-3">
                    Your payment information is encrypted and secure
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar - Payment Methods */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-purple-100 sticky top-24">
              <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 p-5">
                <h3 className="text-lg font-bold text-white">Payment Methods</h3>
                <p className="text-white/80 text-sm mt-1">We accept all major payments</p>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">💳</span>
                      <span className="font-semibold text-gray-700">Credit Card</span>
                    </div>
                    <div className="flex gap-1">
                      <span className="text-sm">Visa</span>
                      <span className="text-sm">Mastercard</span>
                      <span className="text-sm">Amex</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:shadow-md transition-shadow">
                    <span className="text-2xl">📱</span>
                    <span className="font-semibold text-gray-700">Digital Wallets</span>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:shadow-md transition-shadow">
                    <span className="text-2xl">🏦</span>
                    <span className="font-semibold text-gray-700">Bank Transfer</span>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-purple-50 rounded-xl">
                  <h4 className="font-semibold text-purple-800 mb-2 flex items-center gap-2">
                    <FaGift className="text-purple-600" />
                    Why Shop With Us?
                  </h4>
                  <ul className="space-y-2 text-sm text-purple-700">
                    <li className="flex items-center gap-2">✓ 30-day money-back guarantee</li>
                    <li className="flex items-center gap-2">✓ Free shipping on orders $50+</li>
                    <li className="flex items-center gap-2">✓ 24/7 customer support</li>
                    <li className="flex items-center gap-2">✓ Secure encrypted payments</li>
                  </ul>
                </div>

                {/* Trust Badge */}
                <div className="mt-6 text-center">
                  <div className="inline-flex items-center gap-2 text-xs text-gray-500 bg-gray-50 px-3 py-2 rounded-full">
                    <span>🔒</span>
                    <span>SSL Secure</span>
                    <span>•</span>
                    <span>⭐</span>
                    <span>Trusted Store</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Order Confirmation Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full transform animate-scale-up">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 rounded-t-2xl relative">
              <button
                onClick={cancelOrder}
                className="absolute top-4 right-4 text-white hover:text-gray-200 transition"
              >
                <FaTimes size={20} />
              </button>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-4">
                  <FaShoppingCart className="text-purple-600 text-3xl" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Confirm Order</h3>
                <p className="text-purple-100">Please review your order before confirming</p>
              </div>
            </div>
            
            <div className="p-6">
              {/* Order Summary in Modal */}
              <div className="bg-gray-50 rounded-xl p-4 mb-4">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Items:</span>
                  <span className="font-semibold">{cart.length} products</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Subtotal:</span>
                  <span className="font-semibold">{formatINR(total)}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Shipping:</span>
                  <span className="font-semibold">{shipping === 0 ? 'Free' : formatINR(shipping)}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Tax:</span>
                  <span className="font-semibold">{formatINR(tax)}</span>
                </div>
                <div className="border-t border-gray-200 pt-2 mt-2">
                  <div className="flex justify-between">
                    <span className="text-lg font-bold text-gray-800">Total:</span>
                    <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                      {formatINR(grandTotal)}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="bg-yellow-50 rounded-xl p-3 mb-4">
                <p className="text-sm text-yellow-800 flex items-center gap-2">
                  <FaHeart className="text-yellow-600" />
                  By confirming, you agree to our terms and conditions
                </p>
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={cancelOrder}
                  className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmOrder}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                >
                  Confirm Order
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Add these animations to your global CSS or tailwind.config.js
const styles = `
  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
  
  @keyframes scaleUp {
    from {
      opacity: 0;
      transform: scale(0.95);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
  
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  .animate-fade-in {
    animation: fadeIn 0.3s ease-out;
  }
  
  .animate-scale-up {
    animation: scaleUp 0.3s ease-out;
  }
  
  .animate-fade-in-up {
    animation: fadeInUp 0.5s ease-out;
  }
`;

export default Checkout;