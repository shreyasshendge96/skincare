import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Users, Sparkles } from 'lucide-react';

const Home = () => {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="animated-gradient absolute inset-0"></div>
        <div className="absolute inset-0 bg-black/30"></div>
        
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 fade-in clinic-name-animated">
            Dr.Salakki's Skincare
          </h1>
          <p className="text-xl md:text-2xl mb-8 fade-in">Your Skin, Our Care.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in">
            <Link
              to="/book-appointment"
              className="px-8 py-4 bg-white text-purple-600 rounded-lg hover:shadow-2xl transition-all font-semibold text-lg flex items-center justify-center space-x-2"
            >
              <Calendar size={24} />
              <span>Book Appointment</span>
            </Link>
            <Link
              to="/doctors"
              className="px-8 py-4 bg-purple-600 text-white rounded-lg hover:shadow-2xl transition-all font-semibold text-lg flex items-center justify-center space-x-2"
            >
              <Users size={24} />
              <span>Meet Our Experts</span>
            </Link>
          </div>
        </div>

        {/* Wave Animation */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-20 fill-white">
            <path d="M0,60 C300,100 600,20 900,60 C1050,80 1125,80 1200,60 L1200,120 L0,120 Z" className="wave"></path>
          </svg>
        </div>
      </section>

      {/* Services Marquee - Clickable Services */}
      <section className="bg-gradient-to-r from-blue-200 via-purple-200 to-teal-200 py-3 overflow-hidden">
        <div className="marquee marquee-hover-pause">
          <div className="marquee-content text-gray-800 font-medium text-lg">
            <Link to="/services" className="mx-12 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Laser Treatment
            </Link>
            <Link to="/services" className="mx-12 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Hair Removal
            </Link>
            <Link to="/services" className="mx-12 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Skin Glow
            </Link>
            <Link to="/services" className="mx-12 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Acne Treatment
            </Link>
            <Link to="/services" className="mx-12 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Anti-Aging Therapy
            </Link>
            <Link to="/services" className="mx-12 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ PRP Therapy
            </Link>
            <Link to="/services" className="mx-12 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Chemical Peels
            </Link>
            <Link to="/services" className="mx-12 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Pigmentation Treatment
            </Link>
            {/* Duplicate for seamless loop */}
            <Link to="/services" className="mx-12 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Laser Treatment
            </Link>
            <Link to="/services" className="mx-12 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Hair Removal
            </Link>
            <Link to="/services" className="mx-12 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Skin Glow
            </Link>
            <Link to="/services" className="mx-12 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Acne Treatment
            </Link>
            <Link to="/services" className="mx-12 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Anti-Aging Therapy
            </Link>
            <Link to="/services" className="mx-12 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ PRP Therapy
            </Link>
            <Link to="/services" className="mx-12 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Chemical Peels
            </Link>
            <Link to="/services" className="mx-12 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Pigmentation Treatment
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Why Choose Us?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">Expert Care</h3>
              <p className="text-gray-600">Experienced dermatologists dedicated to your skin health</p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">Easy Booking</h3>
              <p className="text-gray-600">Simple online appointment booking system</p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">Personalized Treatment</h3>
              <p className="text-gray-600">Customized skincare solutions for each patient</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Skin?</h2>
          <p className="text-xl mb-8">Book your appointment today and experience the difference</p>
          <Link
            to="/book-appointment"
            className="inline-block px-8 py-4 bg-white text-purple-600 rounded-lg hover:shadow-2xl transition-all font-semibold text-lg"
          >
            Book Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;

