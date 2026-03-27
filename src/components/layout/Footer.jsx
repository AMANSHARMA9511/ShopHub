
import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaGithub } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="container-custom py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">ShopHub</h3>
            <p className="text-gray-400">
              Your one-stop shop for all your needs. Quality products at affordable prices.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-400 hover:text-white cursor-pointer">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white cursor-pointer">Contact</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white cursor-pointer">FAQs</Link></li>
              <li><Link to="/shop" className="text-gray-400 hover:text-white cursor-pointer">Shipping Info</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Categories</h4>
            <ul className="space-y-2">
              <li><Link to="/shop?category=electronics" className="text-gray-400 hover:text-white cursor-pointer">Electronics</Link></li>
              <li><Link to="/shop?category=fashion" className="text-gray-400 hover:text-white cursor-pointer">Fashion</Link></li>
              <li><Link to="/shop?category=home%20%26%20living" className="text-gray-400 hover:text-white cursor-pointer">Home & Living</Link></li>
              <li><Link to="/shop?category=sports" className="text-gray-400 hover:text-white cursor-pointer">Sports</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white text-2xl cursor-pointer">
                <FaFacebook />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white text-2xl cursor-pointer">
                <FaTwitter />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white text-2xl cursor-pointer">
                <FaInstagram />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white text-2xl cursor-pointer">
                <FaGithub />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 ShopHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;