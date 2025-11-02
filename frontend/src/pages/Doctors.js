import React from 'react';
import DoctorCard from '../components/DoctorCard';

const Doctors = () => {
  const doctors = [
    {
      id: 1,
      name: 'Dr. Mr Salakki',
      specialization: 'Dermatologist',
      experience: '10 Years',
    },
    {
      id: 2,
      name: "Dr. Mrs Salakki's",
      specialization: 'Trichologist',
      experience: '8 Years',
    },
  ];

  return (
    <div className="pt-16 pb-20 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Expert Doctors</h1>
          <p className="text-xl">Meet our team of experienced skincare specialists</p>
        </div>
      </div>

      {/* Doctors Grid */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      </div>

      {/* Why Choose Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
            Why Our Doctors?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">🎓</span>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Expert Qualification</h3>
                <p className="text-gray-600">Board-certified dermatologists with years of experience</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">💼</span>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Personalized Care</h3>
                <p className="text-gray-600">Individualized treatment plans for each patient</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">🔬</span>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Latest Technology</h3>
                <p className="text-gray-600">State-of-the-art equipment and techniques</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">❤️</span>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Compassionate Service</h3>
                <p className="text-gray-600">Caring approach to patient health and wellbeing</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Doctors;

