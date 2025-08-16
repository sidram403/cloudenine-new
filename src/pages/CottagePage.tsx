import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { ImageGallery } from '../components/ImageGallery';
import { BookingForm } from '../components/BookingForm';
import { cottages } from '../data/cottages';

export const CottagePage: React.FC = () => {
  const { id } = useParams();
  const cottage = cottages.find(c => c.id === parseInt(id || '1'));

  if (!cottage) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Cottage Not Found</h1>
          <p className="text-gray-600">The cottage you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <div className="relative h-96 overflow-hidden">
        <img
          src={cottage.images[0]}
          alt={cottage.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <h1 className="text-5xl font-bold mb-4">{cottage.name}</h1>
            <p className="text-xl">{cottage.shortDescription}</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Image Gallery */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Gallery</h2>
              <ImageGallery images={cottage.images} alt={cottage.name} />
            </motion.section>

            {/* Description */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">About This Cottage</h2>
              <p className="text-gray-600 text-lg leading-relaxed">{cottage.fullDescription}</p>
            </motion.section>

            {/* Amenities */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {cottage.amenities.map((amenity, index) => {
                  const IconComponent = Icons[amenity.icon as keyof typeof Icons] as React.ComponentType<any>;
                  return (
                    <div
                      key={index}
                      className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      {IconComponent && <IconComponent className="h-6 w-6 text-blue-600" />}
                      <span className="font-medium text-gray-900">{amenity.name}</span>
                    </div>
                  );
                })}
              </div>
            </motion.section>
          </div>

          {/* Booking Form Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="mb-6 text-center"
              >
                <div className="text-4xl font-bold text-blue-600 mb-2">{cottage.price}</div>
                <p className="text-gray-600">per night</p>
              </motion.div>
              <BookingForm cottageName={cottage.name} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};