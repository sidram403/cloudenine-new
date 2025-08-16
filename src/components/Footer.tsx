import React from 'react';
import { Link } from 'react-router-dom';
import { TreePine, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <TreePine className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-bold">Cloud Nine Cottages</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Your gateway to unforgettable lakeside experiences in Paradise, Michigan. 
              Where luxury meets nature's finest moments.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-6 w-6 text-gray-400 hover:text-blue-400 cursor-pointer transition-colors" />
              <Instagram className="h-6 w-6 text-gray-400 hover:text-pink-400 cursor-pointer transition-colors" />
              <Twitter className="h-6 w-6 text-gray-400 hover:text-blue-400 cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/cottage/1" className="text-gray-400 hover:text-white transition-colors">
                  Cottages
                </Link>
              </li>
              <li>
                <Link to="/guests" className="text-gray-400 hover:text-white transition-colors">
                  Guests
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Cottages */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Cottages</h3>
            <ul className="space-y-2">
              {[1, 2, 3, 4].map((num) => (
                <li key={num}>
                  <Link
                    to={`/cottage/${num}`}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    Cottage {num}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-400">
                <MapPin className="h-5 w-5 text-blue-400" />
                <span>Paradise, Michigan 49768</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <Phone className="h-5 w-5 text-blue-400" />
                <span>(906) 492-LAKE</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <Mail className="h-5 w-5 text-blue-400" />
                <span>info@cloudninecottages.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            &copy; 2025 Cloud Nine Cottages. All rights reserved. Experience paradise in Michigan's Upper Peninsula.
          </p>
        </div>
      </div>
    </footer>
  );
};