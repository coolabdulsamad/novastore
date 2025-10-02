import React from 'react';

const MyCancellationsSection = () => {
  return (
    <div className="p-8 border border-gray-200 rounded-md shadow-sm">
      <h2 className="text-2xl font-semibold text-red-500 mb-6">My Cancellations</h2>
      <p className="text-gray-500">Here you can see a list of your canceled orders and their status.</p>
    </div>
  );
};

export default MyCancellationsSection;