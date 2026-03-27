import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaTruck, FaShieldAlt, FaCreditCard, FaGift, FaLock, FaArrowRight } from 'react-icons/fa';
import Button from '../common/Button';
import { formatINR } from '../../helper/currency';

const CartSummary = ({ total }) => {
  const shipping = total > 50 ? 0 : 10;
  const tax = total * 0.1;
  const grandTotal = total + shipping + tax;
  const savings = total > 50 ? 10 : 0;
  const [isPromoApplied, setIsPromoApplied] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [promoDiscount, setPromoDiscount] = useState(0);

  const applyPromoCode = () => {
    if (promoCode.toUpperCase() === 'SAVE10' && !isPromoApplied) {
      setIsPromoApplied(true);
      setPromoDiscount(10);
    } else if (promoCode.toUpperCase() === 'WELCOME20' && !isPromoApplied) {
      setIsPromoApplied(true);
      setPromoDiscount(20);
    } else if (promoCode.toUpperCase() === 'FREESHIP' && !isPromoApplied) {
      setIsPromoApplied(true);
      setPromoDiscount(5);
    }
  };

  const finalGrandTotal = grandTotal - (grandTotal * promoDiscount / 100);

  return (
    <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden sticky top-24 border border-purple-100">
      {/* Gradient Header */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 p-5">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="text-2xl">🛒</span>
          Order Summary
        </h2>
        <p className="text-white/80 text-sm mt-1">Review your cart details</p>
      </div>
      
      <div className="p-6">
        {/* Savings Alert */}
        {total < 50 && (
          <div className="mb-4 p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200">
            <div className="flex items-center gap-2">
              <FaGift className="text-green-600" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-green-800">Add {formatINR(50 - total)} more for free shipping!</p>
                <div className="w-full bg-green-200 rounded-full h-1.5 mt-1">
                  <div 
                    className="bg-gradient-to-r from-green-500 to-emerald-500 h-1.5 rounded-full transition-all duration-500"
                    style={{ width: `${(total / 50) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Order Items Breakdown */}
        <div className="space-y-3 mb-4">
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-bold text-gray-800">{formatINR(total)}</span>
          </div>
          
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <FaTruck className="text-blue-500 text-sm" />
              <span className="text-gray-600">Shipping</span>
            </div>
            <span className={`font-semibold ${shipping === 0 ? 'text-green-600' : 'text-gray-800'}`}>
              {shipping === 0 ? (
                <span className="flex items-center gap-1">
                  <span>Free</span>
                  <span className="text-xs bg-green-100 text-green-600 px-1.5 py-0.5 rounded-full">🎉</span>
                </span>
              ) : (
                formatINR(shipping)
              )}
            </span>
          </div>
          
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <FaLock className="text-purple-500 text-sm" />
              <span className="text-gray-600">Tax (10%)</span>
            </div>
            <span className="font-semibold text-gray-800">{formatINR(tax)}</span>
          </div>

          {savings > 0 && (
            <div className="flex justify-between items-center py-2 border-b border-green-100 bg-green-50 rounded-lg px-2">
              <div className="flex items-center gap-2">
                <FaGift className="text-green-600 text-sm" />
                <span className="text-green-700 text-sm font-semibold">You Saved</span>
              </div>
              <span className="text-green-700 font-bold">-{formatINR(savings)}</span>
            </div>
          )}

          {isPromoApplied && (
            <div className="flex justify-between items-center py-2 bg-purple-50 rounded-lg px-2">
              <div className="flex items-center gap-2">
                <FaGift className="text-purple-600 text-sm" />
                <span className="text-purple-700 text-sm font-semibold">Promo Discount</span>
              </div>
              <span className="text-purple-700 font-bold">-{promoDiscount}%</span>
            </div>
          )}
          
          <div className="border-t-2 border-dashed border-purple-200 pt-4 mt-2">
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold text-gray-800">Grand Total</span>
              <div className="text-right">
                <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  {formatINR(finalGrandTotal)}
                </span>
                {isPromoApplied && (
                  <p className="text-xs text-green-600 mt-1">Including {promoDiscount}% discount</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Promo Code Section */}
        {!isPromoApplied && (
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Have a promo code?
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Enter code"
                className="flex-1 border-2 border-purple-200 rounded-xl px-3 py-2 focus:outline-none focus:border-purple-500 transition-all"
              />
              <button
                onClick={applyPromoCode}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-xl font-semibold hover:shadow-lg transition-all hover:scale-105"
              >
                Apply
              </button>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              <span className="text-xs text-gray-500">Try:</span>
              <button
                onClick={() => setPromoCode('SAVE10')}
                className="text-xs bg-gray-100 px-2 py-1 rounded-full hover:bg-purple-100 transition"
              >
                SAVE10
              </button>
              <button
                onClick={() => setPromoCode('WELCOME20')}
                className="text-xs bg-gray-100 px-2 py-1 rounded-full hover:bg-purple-100 transition"
              >
                WELCOME20
              </button>
              <button
                onClick={() => setPromoCode('FREESHIP')}
                className="text-xs bg-gray-100 px-2 py-1 rounded-full hover:bg-purple-100 transition"
              >
                FREESHIP
              </button>
            </div>
          </div>
        )}

        {isPromoApplied && (
          <div className="mb-4 p-2 bg-green-50 rounded-lg text-center">
            <p className="text-sm text-green-700 font-semibold">
              🎉 Promo code applied! You saved {promoDiscount}%!
            </p>
          </div>
        )}
        
        {total > 0 && (
          <>
            <Link to="/checkout">
              <Button className="w-full mb-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-xl transform hover:scale-105 transition-all duration-200 group">
                <span className="flex items-center justify-center gap-2">
                  Proceed to Checkout
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Button>
            </Link>
            
            {/* Payment Methods */}
            <div className="mt-4 p-3 bg-gray-50 rounded-xl">
              <div className="flex items-center justify-center gap-2 mb-2">
                <FaCreditCard className="text-gray-500" />
                <span className="text-xs text-gray-600">Secure payment methods</span>
              </div>
              <div className="flex justify-center gap-3">
                <span className="text-lg">💳</span>
                <span className="text-lg">💵</span>
                <span className="text-lg">📱</span>
                <span className="text-lg">🔒</span>
              </div>
            </div>
            
            <p className="text-xs text-gray-500 text-center mt-4 flex items-center justify-center gap-1">
              <FaShieldAlt className="text-green-600" />
              Free shipping on orders over ₹50
            </p>
            
            {/* Trust Badges */}
            <div className="mt-4 flex justify-center gap-4 text-center">
              <div className="text-center">
                <div className="text-green-600 text-sm">✅</div>
                <p className="text-xs text-gray-500">Secure</p>
              </div>
              <div className="text-center">
                <div className="text-blue-600 text-sm">🔄</div>
                <p className="text-xs text-gray-500">30-day returns</p>
              </div>
              <div className="text-center">
                <div className="text-purple-600 text-sm">🎁</div>
                <p className="text-xs text-gray-500">Gift wrap</p>
              </div>
            </div>
          </>
        )}
        
        {total === 0 && (
          <div className="text-center py-6">
            <p className="text-gray-400 mb-3">Your cart is empty</p>
            <Link to="/shop">
              <Button variant="outline" className="text-sm">
                Continue Shopping
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartSummary;