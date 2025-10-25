import React from 'react';
import { Link } from 'react-router-dom';
import { Bot as Lotus, Mail, Phone, MapPin, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-orange-900 to-green-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-white p-2 rounded-full">
                <Lotus className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Swasthya Bharat</h3>
                <p className="text-xs text-orange-200">स्वास्थ्य भारत</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Revive the Roots: Embrace Indian Wellness & Mental Harmony. 
              Your journey to holistic health through ancient wisdom and modern understanding.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-orange-200">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-white transition-colors duration-300">Home</Link></li>
              <li><Link to="/ayurveda-yoga" className="text-gray-300 hover:text-white transition-colors duration-300">Ayurveda & Yoga</Link></li>
              <li><Link to="/nutrition" className="text-gray-300 hover:text-white transition-colors duration-300">Nutrition & Diet</Link></li>
              <li><Link to="/mental-health" className="text-gray-300 hover:text-white transition-colors duration-300">Mental Health</Link></li>
              <li><Link to="/blog" className="text-gray-300 hover:text-white transition-colors duration-300">Blog</Link></li>
            </ul>
          </div>

          {/* Wellness Categories */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-orange-200">Wellness Focus</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>• Traditional Ayurveda</li>
              <li>• Yoga & Meditation</li>
              <li>• Indian Superfoods</li>
              <li>• Mental Wellness</li>
              <li>• Holistic Healing</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-orange-200">Connect With Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-orange-300" />
                <span className="text-gray-300 text-sm">hello@swasthyabharat.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-orange-300" />
                <span className="text-gray-300 text-sm">+91 9876 543 210</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-orange-300" />
                <span className="text-gray-300 text-sm">New Delhi, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-orange-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 text-sm">
              © 2025 Swasthya Bharat. All rights reserved.
            </p>
            <div className="flex items-center space-x-2 mt-4 md:mt-0">
              <span className="text-gray-300 text-sm">Made with</span>
              <Heart className="h-4 w-4 text-red-400 fill-current" />
              <span className="text-gray-300 text-sm">for India's wellness</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;