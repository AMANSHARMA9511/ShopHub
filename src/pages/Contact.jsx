
import React, { useState } from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaFacebook, FaTwitter, FaInstagram, FaGithub } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState({
    submitted: false,
    loading: false,
    error: null
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ ...formStatus, loading: true });
    
    // Simulate API call
    setTimeout(() => {
      setFormStatus({ submitted: true, loading: false, error: null });
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setFormStatus({ ...formStatus, submitted: false });
      }, 5000);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: FaMapMarkerAlt,
      title: 'Visit Us',
      details: ['Shop No. 45, MI Road', 'Jaipur - 302001', 'Rajasthan, India']
    },
    {
      icon: FaPhone,
      title: 'Call Us',
      details: ['+91 98765 43210', '+91 141 123 4567'],
      action: 'tel:+919876543210'
    },
    {
      icon: FaEnvelope,
      title: 'Email Us',
      details: ['support@shophub.in', 'sales@shophub.in'],
      action: 'mailto:support@shophub.in'
    },
    {
      icon: FaClock,
      title: 'Business Hours',
      details: ['Monday - Saturday: 10am - 8pm', 'Sunday: 11am - 5pm', 'Open all days']
    }
  ];

  const faqs = [
    {
      question: 'How long does shipping take to Jaipur?',
      answer: 'Local delivery in Jaipur takes 1-2 business days. For other cities in Rajasthan, delivery takes 2-3 business days.'
    },
    {
      question: 'What is your return policy?',
      answer: 'We offer a 30-day money-back guarantee. Items must be unused and in original packaging. Free returns within Jaipur city limits.'
    },
    {
      question: 'Do you ship across India?',
      answer: 'Yes, we ship to all major cities across India. Shipping costs vary by location. Free shipping on orders above ₹2000.'
    },
    {
      question: 'How can I track my order?',
      answer: 'Once your order ships, you\'ll receive a tracking number via SMS and email to monitor your delivery.'
    },
    {
      question: 'Do you have a physical store in Jaipur?',
      answer: 'Yes, we have a flagship store on MI Road, Jaipur. You can visit us to explore our products in person.'
    }
  ];

  // Jaipur specific highlights
  const highlights = [
    {
      title: 'Free Local Delivery',
      description: 'Free delivery within Jaipur city limits on orders above ₹999'
    },
    {
      title: 'Store Pickup Available',
      description: 'Order online and pickup from our MI Road store within 2 hours'
    },
    {
      title: 'Rajasthan Handicrafts',
      description: 'Special collection of authentic Rajasthani handicrafts and souvenirs'
    }
  ];

  return (
    <div>
      {/* Hero Section with Jaipur Theme */}
      <div className="bg-gradient-to-r from-orange-600 to-pink-600 text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us - Jaipur</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Located in the Pink City! Visit our store on MI Road or get in touch with our team.
          </p>
        </div>
      </div>

      <div className="container-custom py-16">
        {/* Jaipur Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {highlights.map((highlight, index) => (
            <div key={index} className="bg-orange-50 rounded-lg p-6 text-center border border-orange-200">
              <h3 className="text-lg font-semibold text-orange-600 mb-2">{highlight.title}</h3>
              <p className="text-gray-600">{highlight.description}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            {contactInfo.map((info, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
                <info.icon className="text-3xl text-orange-600 mb-4" />
                <h3 className="text-xl font-semibold mb-3">{info.title}</h3>
                {info.details.map((detail, i) => (
                  <p key={i} className="text-gray-600 mb-1">{detail}</p>
                ))}
                {info.action && (
                  <a 
                    href={info.action}
                    className="inline-block mt-3 text-orange-600 hover:text-orange-700 font-semibold"
                  >
                    Contact Now →
                  </a>
                )}
              </div>
            ))}

            {/* Social Media Links */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-600 hover:text-orange-600 text-2xl transition">
                  <FaFacebook />
                </a>
                <a href="#" className="text-gray-600 hover:text-orange-600 text-2xl transition">
                  <FaTwitter />
                </a>
                <a href="#" className="text-gray-600 hover:text-orange-600 text-2xl transition">
                  <FaInstagram />
                </a>
                <a href="#" className="text-gray-600 hover:text-orange-600 text-2xl transition">
                  <FaGithub />
                </a>
              </div>
              <div className="mt-4 pt-4 border-t">
                <p className="text-sm text-gray-500">Follow us for updates on new collections and offers!</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
              
              {formStatus.submitted && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
                  Thank you for your message! Our Jaipur team will get back to you soon.
                </div>
              )}
              
              {formStatus.error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
                  Something went wrong. Please try again or call us directly.
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-gray-700 font-semibold mb-2">
                    Phone Number (Optional)
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 12345 67890"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-gray-700 font-semibold mb-2">
                    Subject *
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                  >
                    <option value="">Select a subject</option>
                    <option value="order">Order Inquiry</option>
                    <option value="product">Product Information</option>
                    <option value="return">Return/Exchange</option>
                    <option value="store">Store Visit</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="mb-6">
                  <label className="block text-gray-700 font-semibold mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    placeholder="Please provide details about your inquiry..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={formStatus.loading}
                  className={`w-full bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 transition ${
                    formStatus.loading ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  {formStatus.loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
                <h3 className="text-lg font-semibold mb-2 text-orange-600">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Map Section - Jaipur Location */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center mb-8">Find Us in Jaipur</h2>
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <iframe
              title="ShopHub Jaipur Store Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14242.88268086247!2d75.78443975!3d26.91243055!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db3fba5c75f9b%3A0xc5f7f4b5c3b6f2e1!2sMI%20Road%2C%20Jaipur%2C%20Rajasthan!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
          
          {/* Directions Button */}
          <div className="text-center mt-6">
            <a 
              href="https://maps.google.com/?q=MI+Road+Jaipur"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition"
            >
              <FaMapMarkerAlt className="mr-2" />
              Get Directions
            </a>
          </div>
        </div>

        {/* Local Information */}
        <div className="mt-16 bg-orange-50 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-center mb-6 text-orange-600">Visit Our Flagship Store</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold mb-2">📍 Store Address:</h4>
              <p className="text-gray-600 mb-4">
                Shop No. 45, Ground Floor,<br />
                MI Road, Near Sanganeri Gate,<br />
                Jaipur - 302001, Rajasthan
              </p>
              <h4 className="font-semibold mb-2">🚗 Parking:</h4>
              <p className="text-gray-600">Free parking available for customers at the back of the building.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">🚌 Public Transport:</h4>
              <p className="text-gray-600 mb-4">
                Nearest bus stop: MI Road Bus Stop (2 min walk)<br />
                Nearest Metro: Jaipur Metro Station (10 min walk)
              </p>
              <h4 className="font-semibold mb-2">🏪 Nearby Landmarks:</h4>
              <p className="text-gray-600">
                Near Sanganeri Gate, Opposite City Mall<br />
                Close to Jaipur Railway Station (2 km)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;