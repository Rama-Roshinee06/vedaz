import React from 'react';
import { Link } from 'react-router-dom';
import Card from './Card';
import Button from './Button';

const ExpertCard = ({ expert }) => {
  return (
    <Card className="hover:shadow-lg transition-shadow duration-300">
      <div className="flex flex-col h-full">
        <div className="flex items-center mb-4">
          <img
            src={expert.imageUrl}
            alt={expert.name}
            className="w-16 h-16 rounded-full object-cover mr-4"
          />
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900">{expert.name}</h3>
            <p className="text-sm text-gray-600">{expert.category}</p>
          </div>
        </div>
        
        <div className="flex items-center mb-3">
          <div className="flex items-center">
            <span className="text-yellow-400 mr-1">★</span>
            <span className="text-sm font-medium">{expert.rating}</span>
          </div>
          <span className="text-gray-400 mx-2">•</span>
          <span className="text-sm text-gray-600">{expert.experience} years exp.</span>
        </div>
        
        <p className="text-gray-700 text-sm mb-4 line-clamp-2">{expert.description}</p>
        
        <div className="mt-auto">
          <Link to={`/expert/${expert._id}`}>
            <Button variant="primary" className="w-full">
              View Profile
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
};

export default ExpertCard;
