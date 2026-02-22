import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { bookingsAPI } from '../services/api';
import Card from '../components/Card';
import Button from '../components/Button';

const MyBookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');

  useEffect(() => {
    const savedEmail = localStorage.getItem('userEmail');
    if (savedEmail) {
      setEmail(savedEmail);
      fetchBookings(savedEmail);
    } else {
      setLoading(false);
    }
  }, []);

  const fetchBookings = async (userEmail) => {
    try {
      const response = await bookingsAPI.getBookingsByEmail(userEmail);
      setBookings(response.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (email) {
      localStorage.setItem('userEmail', email);
      fetchBookings(email);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'Confirmed':
        return 'bg-green-100 text-green-800';
      case 'Completed':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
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

  const formatCreatedAt = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">My Bookings</h1>
          <p className="text-lg text-gray-600">Track and manage your expert session bookings</p>
        </motion.div>

        {!localStorage.getItem('userEmail') ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="max-w-md mx-auto">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Enter Your Email</h2>
              <form onSubmit={handleEmailSubmit} className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input-field"
                    placeholder="your@email.com"
                    required
                  />
                </div>
                <Button type="submit" className="w-full">
                  View My Bookings
                </Button>
              </form>
            </Card>
          </motion.div>
        ) : (
          <>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-6 flex justify-between items-center"
            >
              <div className="text-gray-600">
                Showing bookings for: <span className="font-medium text-gray-900">{email}</span>
              </div>
              <Button
                variant="secondary"
                onClick={() => {
                  localStorage.removeItem('userEmail');
                  setEmail('');
                  setBookings([]);
                }}
              >
                Change Email
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-4"
            >
              {bookings.length === 0 ? (
                <Card>
                  <div className="text-center py-8">
                    <p className="text-gray-500 text-lg mb-4">You haven't made any bookings yet.</p>
                    <Button onClick={() => window.location.href = '/experts'}>
                      Browse Experts
                    </Button>
                  </div>
                </Card>
              ) : (
                bookings.map((booking, index) => (
                  <motion.div
                    key={booking._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + index * 0.1 }}
                  >
                    <Card>
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                        <div className="flex-1">
                          <div className="flex items-center mb-3">
                            <img
                              src={booking.expertId.imageUrl}
                              alt={booking.expertId.name}
                              className="w-12 h-12 rounded-full object-cover mr-4"
                            />
                            <div>
                              <h3 className="text-lg font-semibold text-gray-900">
                                {booking.expertId.name}
                              </h3>
                              <p className="text-gray-600">{booking.expertId.category}</p>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-gray-500">Date:</span>
                              <span className="ml-2 text-gray-900 font-medium">
                                {formatDate(booking.bookingDate)}
                              </span>
                            </div>
                            <div>
                              <span className="text-gray-500">Time:</span>
                              <span className="ml-2 text-gray-900 font-medium">
                                {booking.timeSlot}
                              </span>
                            </div>
                            <div>
                              <span className="text-gray-500">Phone:</span>
                              <span className="ml-2 text-gray-900">{booking.userPhone}</span>
                            </div>
                            <div>
                              <span className="text-gray-500">Booked:</span>
                              <span className="ml-2 text-gray-900">
                                {formatCreatedAt(booking.createdAt)}
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="mt-4 md:mt-0 md:ml-6">
                          <span className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(booking.status)}`}>
                            {booking.status}
                          </span>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))
              )}
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
};

export default MyBookingsPage;
