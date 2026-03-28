/* eslint-disable no-unused-vars */
import React from 'react';

const Card = ({ title, value, icon: Icon, colorClass }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-gray-900 tracking-tight">{value}</h3>
        </div>
        
        <div className={`p-3 rounded-xl ${colorClass}`}>
          <Icon size={24} strokeWidth={2} />
        </div>
      </div>
      
      <div className="mt-4 flex items-center text-xs font-medium text-green-600">
        <span className="flex items-center bg-green-50 px-2 py-0.5 rounded-full">
          +12% vs last month
        </span>
      </div>
    </div>
  );
};

export default Card;