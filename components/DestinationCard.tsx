
import React from 'react';
import { Destination } from '../types';

interface DestinationCardProps {
  destination: Destination;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

const DestinationCard: React.FC<DestinationCardProps> = ({ destination, isSelected, onSelect }) => {
  return (
    <div 
      onClick={() => onSelect(destination.id)}
      className={`cursor-pointer transition-all duration-200 border-2 rounded-2xl p-5 sm:p-6 touch-none active:scale-[0.98] ${
        isSelected 
          ? 'border-blue-600 ring-4 ring-blue-100 shadow-lg bg-blue-50' 
          : 'border-gray-200 hover:border-blue-300 bg-white active:bg-gray-50 shadow-sm'
      }`}
    >
      <div className="flex justify-between items-start gap-2 mb-3">
        <h3 className={`text-lg sm:text-xl font-bold transition-colors ${isSelected ? 'text-blue-700' : 'text-gray-800'}`}>
          {destination.name}
        </h3>
        <span className={`font-bold px-3 py-1 rounded-full text-xs sm:text-sm whitespace-nowrap ${
          isSelected ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-600'
        }`}>
          KZ {destination.price.toLocaleString()}
        </span>
      </div>
      <p className={`text-sm leading-relaxed line-clamp-3 ${isSelected ? 'text-blue-600/80' : 'text-gray-500'}`}>
        {destination.description}
      </p>
    </div>
  );
};

export default DestinationCard;
