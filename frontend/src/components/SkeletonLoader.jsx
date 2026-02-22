import React from 'react';

const SkeletonLoader = ({ count = 1 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
          <div className="flex items-center mb-4">
            <div className="w-16 h-16 bg-gray-200 rounded-full animate-pulse mr-4"></div>
            <div className="flex-1">
              <div className="h-4 bg-gray-200 rounded animate-pulse mb-2 w-3/4"></div>
              <div className="h-3 bg-gray-200 rounded animate-pulse w-1/2"></div>
            </div>
          </div>
          
          <div className="flex items-center mb-3">
            <div className="h-4 bg-gray-200 rounded animate-pulse w-1/4"></div>
            <div className="h-3 bg-gray-200 rounded animate-pulse w-1/4 ml-2"></div>
          </div>
          
          <div className="space-y-2 mb-4">
            <div className="h-3 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-3 bg-gray-200 rounded animate-pulse w-5/6"></div>
          </div>
          
          <div className="h-10 bg-gray-200 rounded animate-pulse"></div>
        </div>
      ))}
    </>
  );
};

export default SkeletonLoader;
