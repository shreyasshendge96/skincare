import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      {/* Marquee Section - Clickable Services */}
      <div className="bg-gradient-to-r from-blue-200 via-purple-200 to-teal-200 py-3 overflow-hidden relative">
        <div className="marquee marquee-hover-pause">
          <div className="marquee-content text-gray-800 font-medium">
            <Link to="/services" className="mx-8 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Laser Treatment
            </Link>
            <Link to="/services" className="mx-8 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Hair Removal
            </Link>
            <Link to="/services" className="mx-8 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Skin Glow
            </Link>
            <Link to="/services" className="mx-8 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Acne Treatment
            </Link>
            <Link to="/services" className="mx-8 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Anti-Aging Therapy
            </Link>
            <Link to="/services" className="mx-8 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ PRP Therapy
            </Link>
            <Link to="/services" className="mx-8 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Chemical Peels
            </Link>
            <Link to="/services" className="mx-8 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Pigmentation Treatment
            </Link>
            {/* Duplicate for seamless loop */}
            <Link to="/services" className="mx-8 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Laser Treatment
            </Link>
            <Link to="/services" className="mx-8 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Hair Removal
            </Link>
            <Link to="/services" className="mx-8 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Skin Glow
            </Link>
            <Link to="/services" className="mx-8 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Acne Treatment
            </Link>
            <Link to="/services" className="mx-8 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Anti-Aging Therapy
            </Link>
            <Link to="/services" className="mx-8 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ PRP Therapy
            </Link>
            <Link to="/services" className="mx-8 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Chemical Peels
            </Link>
            <Link to="/services" className="mx-8 hover:text-purple-700 transition-colors cursor-pointer">
              ✨ Pigmentation Treatment
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Clinic Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Dr.Salakki's Skincare
            </h3>
            <p className="text-gray-300 mb-4">
              Your Skin, Our Care.
            </p>
            <p className="text-gray-400 text-sm">
              Providing expert dermatology and skincare services with care and precision.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/doctors" className="text-gray-300 hover:text-white transition-colors">
                  Doctors
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <Link to="/services" className="text-lg font-semibold mb-4 block hover:text-white transition-colors">
              Services
            </Link>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>Acne & Scar Treatment</li>
              <li>Laser Hair Removal</li>
              <li>Skin Glow & Cleaning</li>
              <li>Anti-Aging Therapy</li>
              <li>PRP Therapy</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <Link to="/contact" className="text-lg font-semibold mb-4 block hover:text-white transition-colors">
              Contact Us
            </Link>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-gray-300">
                <MapPin size={18} />
                <span className="text-sm">123 Clinic Street, City, State 12345</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-300">
                <Phone size={18} />
                <span className="text-sm">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-300">
                <Mail size={18} />
                <span className="text-sm">info@drsalakki.com</span>
              </li>
            </ul>
            <div className="flex space-x-4 mt-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-colors"
              >
                <Facebook size={24} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-colors"
              >
                <Instagram size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Google Map */}
        <div className="mt-8 rounded-lg overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.184132790469!2d-73.98811768459418!3d40.75889597932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Clinic Location"
          ></iframe>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Dr.Salakki's Skincare. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

