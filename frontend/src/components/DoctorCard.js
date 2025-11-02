import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Award } from 'lucide-react';

const DoctorCard = ({ doctor }) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
      <div className="h-64 bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
        <div className="w-32 h-32 rounded-full bg-white flex items-center justify-center text-4xl font-bold text-purple-600">
          {doctor.name.charAt(0)}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-1">{doctor.name}</h3>
        <p className="text-purple-600 font-semibold mb-2">{doctor.specialization}</p>
        <div className="flex items-center space-x-2 text-gray-600 mb-4">
          <Award size={18} />
          <span className="text-sm">{doctor.experience} Years Experience</span>
        </div>
        <Link
          to="/book-appointment"
          className="w-full inline-flex items-center justify-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-md hover:shadow-lg transition-all font-medium"
        >
          <Calendar size={18} />
          <span>Book Appointment</span>
        </Link>
      </div>
    </div>
  );
};

export default DoctorCard;

