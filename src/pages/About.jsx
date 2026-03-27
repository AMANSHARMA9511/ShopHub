import React from 'react';
import { Link } from 'react-router-dom';
import { FaTruck, FaShieldAlt, FaHeadset, FaUndo, FaUsers, FaAward, FaStar, FaHeart, FaGlobe, FaClock } from 'react-icons/fa';

const About = () => {
  const features = [
    {
      icon: FaTruck,
      title: 'Fast Delivery',
      description: 'Free shipping on orders over $50. Get your products delivered within 2-3 business days.',
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-50 to-cyan-50'
    },
    {
      icon: FaShieldAlt,
      title: 'Secure Payment',
      description: 'Your transactions are safe with our encrypted payment gateway and fraud protection.',
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-50 to-pink-50'
    },
    {
      icon: FaHeadset,
      title: '24/7 Support',
      description: 'Our customer support team is available round the clock to assist you.',
      gradient: 'from-green-500 to-emerald-500',
      bgGradient: 'from-green-50 to-emerald-50'
    },
    {
      icon: FaUndo,
      title: 'Easy Returns',
      description: '30-day money-back guarantee. No questions asked return policy.',
      gradient: 'from-orange-500 to-red-500',
      bgGradient: 'from-orange-50 to-red-50'
    }
  ];

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'CEO & Founder',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
      bio: 'Former Amazon executive with 15+ years of e-commerce experience.',
      gradient: 'from-pink-500 to-rose-500'
    },
    {
      name: 'Michael Chen',
      role: 'Head of Operations',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      bio: 'Supply chain expert ensuring smooth delivery worldwide.',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Customer Experience',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      bio: 'Passionate about creating delightful shopping experiences.',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      name: 'David Kim',
      role: 'Product Curator',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
      bio: 'Hand-picking the best products from around the world.',
      gradient: 'from-green-500 to-emerald-500'
    }
  ];

  const stats = [
    { number: '50K+', label: 'Happy Customers', icon: FaUsers, color: 'text-blue-600' },
    { number: '500+', label: 'Products', icon: FaStar, color: 'text-purple-600' },
    { number: '30+', label: 'Countries', icon: FaGlobe, color: 'text-green-600' },
    { number: '99%', label: 'Satisfaction Rate', icon: FaHeart, color: 'text-red-600' }
  ];

  const values = [
    {
      title: 'Quality First',
      description: 'We never compromise on quality. Every product is carefully vetted.',
      icon: FaAward,
      gradient: 'from-yellow-500 to-orange-500'
    },
    {
      title: 'Customer Centric',
      description: 'Your satisfaction is our top priority. We go above and beyond.',
      icon: FaHeart,
      gradient: 'from-pink-500 to-rose-500'
    },
    {
      title: 'Innovation',
      description: 'Constantly evolving to bring you the best shopping experience.',
      icon: FaStar,
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Sustainability',
      description: 'Committed to eco-friendly practices and sustainable sourcing.',
      icon: FaGlobe,
      gradient: 'from-green-500 to-emerald-500'
    }
  ];

  return (
    <div className="bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-purple-600 via-pink-600 to-orange-600 text-white py-20 lg:py-28">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-300 rounded-full mix-blend-overlay filter blur-3xl animate-pulse delay-1000"></div>
        </div>
        <div className="container-custom relative text-center px-4">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <span className="text-2xl">✨</span>
            <span className="text-sm font-semibold">Our Story</span>
          </div>
          <h1 className="text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-white via-yellow-100 to-white bg-clip-text text-transparent">
            About ShopHub
          </h1>
          <p className="text-xl max-w-3xl mx-auto text-white/90">
            We're on a mission to revolutionize online shopping by providing quality products at affordable prices.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 w-full overflow-hidden">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-12">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="white"></path>
          </svg>
        </div>
      </div>

      {/* Our Story Section */}
      <div className="container-custom py-16 lg:py-20 px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-left">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full px-4 py-2 mb-4">
              <span className="text-2xl">📖</span>
              <span className="text-purple-600 font-semibold">Our Journey</span>
            </div>
            <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent mb-4">
              Our Story
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mb-6"></div>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Founded in 2020, ShopHub started with a simple idea: make quality products accessible to everyone. 
              What began as a small online store has grown into a trusted destination for thousands of customers worldwide.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              We believe that shopping should be enjoyable, hassle-free, and rewarding. That's why we carefully 
              curate our product selection, ensuring only the best items make it to our catalog.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our team is dedicated to providing exceptional service, from the moment you browse our products 
              to the moment your package arrives at your doorstep.
            </p>
          </div>
          <div className="relative animate-fade-in-right">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600"
                alt="Our Store"
                className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            </div>
            <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6 rounded-2xl shadow-2xl animate-bounce">
              <p className="text-3xl font-bold">2020</p>
              <p className="text-sm">Established</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-br from-purple-100 via-pink-100 to-orange-100 py-16 lg:py-20">
        <div className="container-custom px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-lg mb-4 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className={`text-3xl ${stat.color}`} />
                </div>
                <div className={`text-4xl font-bold ${stat.color} mb-2`}>{stat.number}</div>
                <div className="text-gray-600 font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container-custom py-16 lg:py-20 px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full px-4 py-2 mb-4">
            <span className="text-2xl">⭐</span>
            <span className="text-purple-600 font-semibold">Why Choose Us</span>
          </div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
            Why Choose ShopHub?
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className={`group bg-gradient-to-br ${feature.bgGradient} rounded-2xl p-6 text-center hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer`}
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-2xl mb-4 mx-auto shadow-lg group-hover:rotate-6 transition-transform duration-300`}>
                <feature.icon className="text-3xl text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 bg-gradient-to-r bg-clip-text text-transparent" 
                  style={{ backgroundImage: `linear-gradient(to right, ${feature.gradient.split(' ')[1]}, ${feature.gradient.split(' ')[2]})` }}>
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Core Values Section */}
      <div className="bg-gradient-to-br from-purple-100 via-pink-100 to-orange-100 py-16 lg:py-20">
        <div className="container-custom px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-white/80 rounded-full px-4 py-2 mb-4">
              <span className="text-2xl">💎</span>
              <span className="text-purple-600 font-semibold">Our Core Values</span>
            </div>
            <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
              What Drives Us
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 group">
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${value.gradient} rounded-2xl mb-4 mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <value.icon className="text-3xl text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="container-custom py-16 lg:py-20 px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full px-4 py-2 mb-4">
            <span className="text-2xl">👥</span>
            <span className="text-purple-600 font-semibold">Meet Our Team</span>
          </div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
            The Faces Behind ShopHub
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div key={index} className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105">
              <div className="relative overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${member.gradient} opacity-0 group-hover:opacity-60 transition-opacity duration-300`}></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className={`bg-gradient-to-r ${member.gradient} bg-clip-text text-transparent font-semibold mb-3`}>
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="bg-gradient-to-br from-purple-100 via-pink-100 to-orange-100 py-16 lg:py-20">
        <div className="container-custom px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 text-center shadow-xl hover:shadow-2xl transition-all duration-300 group">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl mb-6 mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300">
                <FaAward className="text-4xl text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Our Mission
              </h3>
              <p className="text-gray-700 text-lg">
                To empower people through accessible, quality products that enhance their daily lives, 
                while providing exceptional service and value.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 text-center shadow-xl hover:shadow-2xl transition-all duration-300 group">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-pink-600 to-orange-600 rounded-2xl mb-6 mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300">
                <FaGlobe className="text-4xl text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent">
                Our Vision
              </h3>
              <p className="text-gray-700 text-lg">
                To become the world's most trusted online marketplace, connecting people with products 
                that inspire and delight.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-purple-600 via-pink-600 to-orange-600 text-white py-20 lg:py-24">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-300 rounded-full mix-blend-overlay filter blur-3xl animate-pulse delay-1000"></div>
        </div>
        <div className="container-custom relative text-center px-4">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">Ready to Start Shopping?</h2>
          <p className="text-xl mb-8 text-white/90">Join thousands of satisfied customers who shop with us daily.</p>
          <Link
            to="/shop"
            className="group inline-flex items-center gap-2 bg-white text-purple-600 px-8 py-4 rounded-xl font-semibold hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
          >
            <span>Shop Now</span>
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
};

// Add these animations to your global CSS
const styles = `
  @keyframes fadeInLeft {
    from {
      opacity: 0;
      transform: translateX(-30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes fadeInRight {
    from {
      opacity: 0;
      transform: translateX(30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  .animate-fade-in-left {
    animation: fadeInLeft 0.8s ease-out forwards;
  }
  
  .animate-fade-in-right {
    animation: fadeInRight 0.8s ease-out forwards;
  }
`;

export default About;