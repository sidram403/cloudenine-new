import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { Cottage } from '../data/cottages';

interface CottageCardProps {
  cottage: Cottage;
  index: number;
}

export const CottageCard: React.FC<CottageCardProps> = ({ cottage, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group"
    >
      <div className="relative overflow-hidden">
        <img
          src={cottage.images[0]}
          alt={cottage.name}
          className="w-full h-72 sm:h-64 lg:h-80 object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 right-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
          {cottage.price}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      <div className="p-6 lg:p-8">
        <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">{cottage.name}</h3>
        <p className="text-gray-600 mb-6 leading-relaxed text-sm sm:text-base lg:text-lg">{cottage.shortDescription}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
          {cottage.amenities.slice(0, 4).map((amenity, idx) => {
            const IconComponent = Icons[amenity.icon as keyof typeof Icons] as React.ComponentType<any>;
            return (
              <div key={idx} className="flex items-center space-x-2 text-sm text-gray-600">
                {IconComponent && <IconComponent className="h-4 w-4 lg:h-5 lg:w-5 text-blue-600 flex-shrink-0" />}
                <span className="text-xs sm:text-sm lg:text-base">{amenity.name}</span>
              </div>
            );
          })}
        </div>

        <Link
          to={`/cottage/${cottage.id}`}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-4 px-6 rounded-lg font-bold transition-all text-center block transform hover:-translate-y-1 hover:shadow-xl duration-300 text-sm sm:text-base lg:text-lg"
        >
          Book Now
        </Link>
      </div>
    </motion.div>
  );
};