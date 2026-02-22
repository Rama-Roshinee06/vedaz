import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { expertsAPI } from '../services/api';
import ExpertCard from '../components/ExpertCard';
import SkeletonLoader from '../components/SkeletonLoader';
import Button from '../components/Button';

const ExpertsPage = () => {
  const [experts, setExperts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);
  const [debouncedSearch, setDebouncedSearch] = useState('');

  const categories = ['Development', 'Data Science', 'UX Design', 'Marketing'];

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    fetchExperts();
  }, [debouncedSearch, category, page]);

  const fetchExperts = async () => {
    try {
      setLoading(true);
      const params = {
        page,
        limit: 9,
        ...(debouncedSearch && { search: debouncedSearch }),
        ...(category && { category }),
      };
      
      const response = await expertsAPI.getExperts(params);
      setExperts(response.data.experts);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error('Error fetching experts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Find Your Expert</h1>
          <p className="text-lg text-gray-600">Connect with verified professionals for personalized sessions</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
                Search by name
              </label>
              <input
                type="text"
                id="search"
                value={search}
                onChange={handleSearchChange}
                placeholder="Enter expert name..."
                className="input-field"
              />
            </div>
            
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                Filter by category
              </label>
              <select
                id="category"
                value={category}
                onChange={handleCategoryChange}
                className="input-field"
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <SkeletonLoader count={6} />
            </motion.div>
          ) : (
            <motion.div
              key="experts"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence>
                  {experts.map((expert, index) => (
                    <motion.div
                      key={expert._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <ExpertCard expert={expert} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {experts.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-lg">No experts found matching your criteria.</p>
                </div>
              )}

              {pagination && pagination.pages > 1 && (
                <div className="flex justify-center items-center space-x-4 mt-8">
                  <Button
                    variant="secondary"
                    onClick={() => setPage(page - 1)}
                    disabled={page === 1}
                  >
                    Previous
                  </Button>
                  
                  <span className="text-gray-600">
                    Page {page} of {pagination.pages}
                  </span>
                  
                  <Button
                    variant="secondary"
                    onClick={() => setPage(page + 1)}
                    disabled={page === pagination.pages}
                  >
                    Next
                  </Button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ExpertsPage;
