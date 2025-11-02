import React from 'react';
import { Clock, MapPin, Phone, Mail } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-16 pb-20 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
          <p className="text-xl">Your trusted partner in skincare excellence</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Clinic Introduction */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">Welcome to Dr.Salakki's Skincare</h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            At Dr.Salakki's Skincare, we are dedicated to providing exceptional dermatological care 
            with a focus on personalized treatment plans. Our clinic combines years of medical 
            expertise with the latest advancements in skincare technology to deliver outstanding 
            results for our patients.
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Our team of experienced dermatologists and trichologists work together to address 
            a wide range of skin and hair concerns, from common issues like acne and pigmentation 
            to advanced treatments like laser therapy and PRP.
          </p>
        </div>

        {/* Mission */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed">
            Our mission is to empower individuals to achieve healthy, glowing skin through 
            expert care, cutting-edge treatments, and a compassionate approach. We believe 
            that everyone deserves to feel confident in their own skin, and we're here to 
            make that a reality.
          </p>
        </div>

        {/* Facilities */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold mb-6 text-gray-800">Our Facilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">🏥</span>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Modern Equipment</h3>
                <p className="text-gray-600">State-of-the-art medical equipment and technology</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">🛡️</span>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Safe & Clean Environment</h3>
                <p className="text-gray-600">Sterilized and sanitized facilities for your safety</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">👨‍⚕️</span>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Expert Staff</h3>
                <p className="text-gray-600">Qualified and experienced medical professionals</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">💊</span>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Comprehensive Care</h3>
                <p className="text-gray-600">Wide range of treatments and services available</p>
              </div>
            </div>
          </div>
        </div>

        {/* Timings & Contact */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Timings */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center space-x-2">
              <Clock size={28} className="text-purple-600" />
              <span>Clinic Timings</span>
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b">
                <span className="font-semibold">Monday - Friday</span>
                <span className="text-gray-600">9:00 AM - 6:00 PM</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="font-semibold">Saturday</span>
                <span className="text-gray-600">9:00 AM - 4:00 PM</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="font-semibold">Sunday</span>
                <span className="text-gray-600">Closed</span>
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Contact Details</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="text-purple-600 mt-1" size={20} />
                <div>
                  <p className="font-semibold">Address</p>
                  <p className="text-gray-600">123 Clinic Street, City, State 12345</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Phone className="text-purple-600 mt-1" size={20} />
                <div>
                  <p className="font-semibold">Phone</p>
                  <p className="text-gray-600">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="text-purple-600 mt-1" size={20} />
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-gray-600">info@drsalakki.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

