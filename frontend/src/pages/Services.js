import React from 'react';
import { Link } from 'react-router-dom';
import ServiceCard from '../components/ServiceCard';

const Services = () => {
  const services = [
    {
      id: 1,
      title: 'Acne & Scar Treatment',
      description: 'Advanced treatments for acne and scar removal using the latest dermatological techniques.',
      icon: '🔬',
    },
    {
      id: 2,
      title: 'Skin Glow & Cleaning',
      description: 'Deep cleansing and rejuvenation treatments to give your skin a natural, healthy glow.',
      icon: '✨',
    },
    {
      id: 3,
      title: 'Hair Fall Control',
      description: 'Effective solutions to prevent hair fall and promote healthy hair growth.',
      icon: '💇',
    },
    {
      id: 4,
      title: 'Laser Hair Removal',
      description: 'Permanent hair removal using state-of-the-art laser technology.',
      icon: '⚡',
    },
    {
      id: 5,
      title: 'Anti-Aging Therapy',
      description: 'Comprehensive anti-aging treatments to reduce wrinkles and fine lines.',
      icon: '⏰',
    },
    {
      id: 6,
      title: 'Pigmentation & Spots',
      description: 'Professional treatments to reduce pigmentation, dark spots, and uneven skin tone.',
      icon: '🎯',
    },
    {
      id: 7,
      title: 'Chemical Peels',
      description: 'Medical-grade chemical peels to improve skin texture and appearance.',
      icon: '🧪',
    },
    {
      id: 8,
      title: 'PRP Therapy',
      description: 'Platelet-Rich Plasma therapy for skin rejuvenation and hair restoration.',
      icon: '💉',
    },
  ];

  return (
    <div className="pt-16 pb-20 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-xl">Comprehensive skincare solutions tailored to your needs</p>
        </div>
      </div>

      {/* Services Marquee - Clickable Services */}
      <div className="bg-gradient-to-r from-blue-200 via-purple-200 to-teal-200 py-3 overflow-hidden">
        <div className="marquee marquee-hover-pause">
          <div className="marquee-content text-gray-800 font-medium">
            <Link to="/services" className="mx-8 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Acne Treatment
            </Link>
            <Link to="/services" className="mx-8 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Laser Hair Removal
            </Link>
            <Link to="/services" className="mx-8 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Skin Glow
            </Link>
            <Link to="/services" className="mx-8 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Anti-Aging
            </Link>
            <Link to="/services" className="mx-8 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ PRP Therapy
            </Link>
            <Link to="/services" className="mx-8 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Chemical Peels
            </Link>
            {/* Duplicate for seamless loop */}
            <Link to="/services" className="mx-8 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Acne Treatment
            </Link>
            <Link to="/services" className="mx-8 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Laser Hair Removal
            </Link>
            <Link to="/services" className="mx-8 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Skin Glow
            </Link>
            <Link to="/services" className="mx-8 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Anti-Aging
            </Link>
            <Link to="/services" className="mx-8 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ PRP Therapy
            </Link>
            <Link to="/services" className="mx-8 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Chemical Peels
            </Link>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;

