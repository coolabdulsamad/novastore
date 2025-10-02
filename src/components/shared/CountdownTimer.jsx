// src/components/shared/CountdownTimer.jsx
import React from 'react';

const CountdownTimer = ({ days, hours, minutes, seconds }) => {
  return (
    <div className="flex space-x-2">
      <div className="text-center">
        <h3 className="text-xl md:text-2xl font-bold">{days}</h3>
        <p className="text-xs text-gray-500">Days</p>
      </div>
      <span className="text-red-500 font-bold">:</span>
      <div className="text-center">
        <h3 className="text-xl md:text-2xl font-bold">{hours}</h3>
        <p className="text-xs text-gray-500">Hours</p>
      </div>
      <span className="text-red-500 font-bold">:</span>
      <div className="text-center">
        <h3 className="text-xl md:text-2xl font-bold">{minutes}</h3>
        <p className="text-xs text-gray-500">Minutes</p>
      </div>
      <span className="text-red-500 font-bold">:</span>
      <div className="text-center">
        <h3 className="text-xl md:text-2xl font-bold">{seconds}</h3>
        <p className="text-xs text-gray-500">Seconds</p>
      </div>
    </div>
  );
};

export default CountdownTimer;