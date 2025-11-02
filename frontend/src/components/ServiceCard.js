import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar } from 'lucide-react';

const ServiceCard = ({ service }) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
      <div className="h-48 bg-gradient-to-br from-purple-400 to-pink-400 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-6xl opacity-30">{service.icon}</span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{service.title}</h3>
        <p className="text-gray-600 mb-4 line-clamp-3">{service.description}</p>
        <Link
          to="/book-appointment"
          className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-md hover:shadow-lg transition-all font-medium"
        >
          <Calendar size={18} />
          <span>Book Now</span>
        </Link>
      </div>
    </div>
  );
};

export default ServiceCard;

