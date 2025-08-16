import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, X, TreePine } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCottagesDropdownOpen, setIsCottagesDropdownOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <TreePine className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">Cloud Nine Cottages</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`text-gray-700 hover:text-blue-600 transition-colors ${
                isActive('/') ? 'text-blue-600 font-semibold' : ''
              }`}
            >
              Home
            </Link>

            {/* Cottages Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsCottagesDropdownOpen(true)}
              onMouseLeave={() => setIsCottagesDropdownOpen(false)}
            >
              <button className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors">
                <span>Cottages</span>
                <ChevronDown className="h-4 w-4" />
              </button>

              <AnimatePresence>
                {isCottagesDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-xl border"
                  >
                    <div className="py-2">
                      {[1, 2, 3, 4].map((num) => (
                        <Link
                          key={num}
                          to={`/cottage/${num}`}
                          className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                        >
                          Cottage {num}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/guests"
              className={`text-gray-700 hover:text-blue-600 transition-colors ${
                isActive('/guests') ? 'text-blue-600 font-semibold' : ''
              }`}
            >
              Guests
            </Link>

            <Link
              to="/contact"
              className={`text-gray-700 hover:text-blue-600 transition-colors ${
                isActive('/contact') ? 'text-blue-600 font-semibold' : ''
              }`}
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="px-4 py-4 space-y-4">
              <Link
                to="/"
                onClick={closeMobileMenu}
                className={`block text-gray-700 hover:text-blue-600 transition-colors ${
                  isActive('/') ? 'text-blue-600 font-semibold' : ''
                }`}
              >
                Home
              </Link>

              <div>
                <span className="block text-gray-700 font-medium mb-2">Cottages</span>
                <div className="pl-4 space-y-2">
                  {[1, 2, 3, 4].map((num) => (
                    <Link
                      key={num}
                      to={`/cottage/${num}`}
                      onClick={closeMobileMenu}
                      className="block text-gray-600 hover:text-blue-600 transition-colors"
                    >
                      Cottage {num}
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                to="/guests"
                onClick={closeMobileMenu}
                className={`block text-gray-700 hover:text-blue-600 transition-colors ${
                  isActive('/guests') ? 'text-blue-600 font-semibold' : ''
                }`}
              >
                Guests
              </Link>

              <Link
                to="/contact"
                onClick={closeMobileMenu}
                className={`block text-gray-700 hover:text-blue-600 transition-colors ${
                  isActive('/contact') ? 'text-blue-600 font-semibold' : ''
                }`}
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};