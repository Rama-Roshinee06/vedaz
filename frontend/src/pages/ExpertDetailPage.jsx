import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import toast from 'react-hot-toast';
import { expertsAPI, bookingsAPI } from '../services/api';
import { useSocket } from '../context/SocketContext';
import Button from '../components/Button';
import Card from '../components/Card';

const schema = yup.object().shape({
  userName: yup.string().required('Name is required'),
  userEmail: yup.string().email('Invalid email').required('Email is required'),
  userPhone: yup.string().matches(/^\d{10}$/, 'Phone must be 10 digits').required('Phone is required'),
});

const ExpertDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isSlotBooked } = useSocket();
  const [expert, setExpert] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    fetchExpert();
  }, [id]);

  const fetchExpert = async () => {
    try {
      const response = await expertsAPI.getExpertById(id);
      setExpert(response.data);
    } catch (error) {
      toast.error('Failed to load expert details');
      navigate('/experts');
    } finally {
      setLoading(false);
    }
  };

  const groupSlotsByDate = (availability) => {
    const grouped = {};
    
    availability.forEach(slot => {
      const [date, time] = slot.split('_');
      if (!grouped[date]) {
        grouped[date] = [];
      }
      grouped[date].push(time);
    });
    
    return grouped;
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const handleSlotSelect = (date, time) => {
    const slotKey = `${date}_${time}`;
    setSelectedSlot({ date, time, slotKey });
    setShowBookingModal(true);
  };

  const onBookingSubmit = async (data) => {
    if (!selectedSlot) return;

    try {
      setBookingLoading(true);
      const bookingData = {
        expertId: expert._id,
        ...data,
        bookingDate: selectedSlot.date,
        timeSlot: selectedSlot.time,
      };

      await bookingsAPI.createBooking(bookingData);
      toast.success('Booking confirmed successfully!');
      setShowBookingModal(false);
      reset();
      setSelectedSlot(null);
      
      setTimeout(() => {
        navigate('/my-bookings');
      }, 2000);
    } catch (error) {
      if (error.message.includes('already been booked')) {
        toast.error('This slot has just been booked by someone else. Please select another slot.');
      } else {
        toast.error(error.message || 'Booking failed');
      }
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!expert) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Expert not found</p>
      </div>
    );
  }

  const groupedSlots = groupSlotsByDate(expert.availability);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="mb-8">
            <div className="flex flex-col md:flex-row items-start md:items-center">
              <img
                src={expert.imageUrl}
                alt={expert.name}
                className="w-24 h-24 rounded-full object-cover mb-4 md:mb-0 md:mr-6"
              />
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{expert.name}</h1>
                <p className="text-lg text-gray-600 mb-3">{expert.category}</p>
                <div className="flex items-center mb-4">
                  <div className="flex items-center mr-4">
                    <span className="text-yellow-400 mr-1">★</span>
                    <span className="font-semibold">{expert.rating}</span>
                  </div>
                  <span className="text-gray-400">•</span>
                  <span className="ml-4 text-gray-600">{expert.experience} years experience</span>
                </div>
                <p className="text-gray-700 leading-relaxed">{expert.description}</p>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Available Time Slots</h2>
            
            {Object.keys(groupedSlots).length === 0 ? (
              <p className="text-gray-500">No available slots at the moment.</p>
            ) : (
              <div className="space-y-6">
                {Object.entries(groupedSlots).map(([date, times]) => (
                  <div key={date}>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">
                      {formatDate(date)}
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                      {times.map((time) => {
                        const isBooked = isSlotBooked(expert._id, date, time);
                        return (
                          <motion.button
                            key={`${date}_${time}`}
                            whileHover={{ scale: isBooked ? 1 : 1.05 }}
                            whileTap={{ scale: isBooked ? 1 : 0.95 }}
                            onClick={() => !isBooked && handleSlotSelect(date, time)}
                            disabled={isBooked}
                            className={`px-4 py-2 rounded-lg font-medium transition-all ${
                              isBooked
                                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                : 'bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200'
                            }`}
                          >
                            {time}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </motion.div>
      </div>

      {showBookingModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setShowBookingModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-lg p-6 max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold text-gray-900 mb-4">Book Your Session</h3>
            <p className="text-gray-600 mb-4">
              {formatDate(selectedSlot.date)} at {selectedSlot.time}
            </p>
            
            <form onSubmit={handleSubmit(onBookingSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Your Name
                </label>
                <input
                  {...register('userName')}
                  className="input-field"
                  placeholder="John Doe"
                />
                {errors.userName && (
                  <p className="text-red-500 text-sm mt-1">{errors.userName.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  {...register('userEmail')}
                  type="email"
                  className="input-field"
                  placeholder="john@example.com"
                />
                {errors.userEmail && (
                  <p className="text-red-500 text-sm mt-1">{errors.userEmail.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number
                </label>
                <input
                  {...register('userPhone')}
                  className="input-field"
                  placeholder="1234567890"
                />
                {errors.userPhone && (
                  <p className="text-red-500 text-sm mt-1">{errors.userPhone.message}</p>
                )}
              </div>

              <div className="flex space-x-3 pt-4">
                <Button
                  type="submit"
                  loading={bookingLoading}
                  className="flex-1"
                >
                  Confirm Booking
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setShowBookingModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default ExpertDetailPage;
