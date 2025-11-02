import React, { useState, useEffect, useRef } from 'react';
import { Calendar, Upload, CheckCircle, X } from 'lucide-react';
import axios from 'axios';

const BookAppointment = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    gender: '',
    contactNumber: '',
    email: '',
    issueType: '',
    description: '',
    photo: null,
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [photoPreview, setPhotoPreview] = useState(null);
  const successTimeoutRef = useRef(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Convert to base64
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({
          ...formData,
          photo: reader.result,
        });
        setPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post('/api/appointments', formData);
      setSuccess(true);
      setFormData({
        fullName: '',
        age: '',
        gender: '',
        contactNumber: '',
        email: '',
        issueType: '',
        description: '',
        photo: null,
      });
      setPhotoPreview(null);
      
      // Clear any existing timeout
      if (successTimeoutRef.current) {
        clearTimeout(successTimeoutRef.current);
      }
      
      // Auto-close success popup after 30 seconds
      successTimeoutRef.current = setTimeout(() => {
        setSuccess(false);
      }, 30000);
    } catch (error) {
      console.error('Error booking appointment:', error);
      alert('Failed to book appointment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (successTimeoutRef.current) {
        clearTimeout(successTimeoutRef.current);
      }
    };
  }, []);

  const handleCloseSuccess = () => {
    setSuccess(false);
    if (successTimeoutRef.current) {
      clearTimeout(successTimeoutRef.current);
    }
  };

  return (
    <div className="pt-16 pb-20 bg-gray-50 min-h-screen">
      {/* Success Popup - Fixed at top */}
      {success && (
        <div className="fixed top-16 left-0 right-0 z-50 container mx-auto px-4 pt-4">
          <div className="bg-green-100 border-2 border-green-400 text-green-800 rounded-lg success-popup shadow-lg">
            <div className="p-6 flex items-start justify-between">
              <div className="flex items-start space-x-3 flex-1">
                <CheckCircle size={32} className="text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-lg">✅ Your appointment has been booked successfully!</p>
                  <p className="text-sm mt-1">Thank you for choosing Dr.Salakki's Skincare.</p>
                  <p className="text-xs mt-2 text-green-700">This message will automatically close in 30 seconds.</p>
                </div>
              </div>
              <button
                onClick={handleCloseSuccess}
                className="ml-4 text-green-700 hover:text-green-900 transition-colors flex-shrink-0"
                aria-label="Close"
              >
                <X size={24} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 flex items-center justify-center space-x-3">
            <Calendar size={48} />
            <span>Book Appointment</span>
          </h1>
          <p className="text-xl">Schedule your visit with our experts</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-3xl">

        {/* Appointment Form */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name */}
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-600 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Age */}
              <div>
                <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-2">
                  Age *
                </label>
                <input
                  type="number"
                  id="age"
                  name="age"
                  required
                  min="1"
                  max="120"
                  value={formData.age}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                />
              </div>

              {/* Gender */}
              <div>
                <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-2">
                  Gender *
                </label>
                <select
                  id="gender"
                  name="gender"
                  required
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            {/* Contact Number */}
            <div>
              <label htmlFor="contactNumber" className="block text-sm font-medium text-gray-700 mb-2">
                Contact Number *
              </label>
              <input
                type="tel"
                id="contactNumber"
                name="contactNumber"
                required
                value={formData.contactNumber}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-600 focus:border-transparent"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-600 focus:border-transparent"
              />
            </div>

            {/* Issue Type */}
            <div>
              <label htmlFor="issueType" className="block text-sm font-medium text-gray-700 mb-2">
                Issue Type *
              </label>
              <select
                id="issueType"
                name="issueType"
                required
                value={formData.issueType}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-600 focus:border-transparent"
              >
                <option value="">Select Issue Type</option>
                <option value="Acne">Acne</option>
                <option value="Hair Fall">Hair Fall</option>
                <option value="Scars">Scars</option>
                <option value="Pigmentation">Pigmentation</option>
                <option value="Aging">Aging</option>
                <option value="Hair Removal">Hair Removal</option>
                <option value="Skin Glow">Skin Glow</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                id="description"
                name="description"
                required
                rows="4"
                value={formData.description}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                placeholder="Please describe your concern in detail..."
              ></textarea>
            </div>

            {/* Upload Photo */}
            <div>
              <label htmlFor="photo" className="block text-sm font-medium text-gray-700 mb-2">
                Upload Photo (Optional)
              </label>
              <div className="flex items-center space-x-4">
                <label
                  htmlFor="photo"
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 cursor-pointer transition-colors"
                >
                  <Upload size={20} />
                  <span>Choose File</span>
                </label>
                <input
                  type="file"
                  id="photo"
                  name="photo"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
                {photoPreview && (
                  <div className="flex items-center space-x-2">
                    <img
                      src={photoPreview}
                      alt="Preview"
                      className="w-16 h-16 object-cover rounded"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setPhotoPreview(null);
                        setFormData({ ...formData, photo: null });
                      }}
                      className="text-red-600 hover:text-red-800 text-sm"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-md hover:shadow-lg transition-all font-semibold flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              <Calendar size={20} />
              <span>{loading ? 'Booking...' : 'Book Appointment'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;

