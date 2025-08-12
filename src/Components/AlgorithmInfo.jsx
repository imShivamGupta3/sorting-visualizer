import React from 'react';
import { ALGORITHM_INFO, DEFAULT_ARRAY } from '../Constants/algorithmDetails.js';

const AlgorithmInfo = ({ algorithm }) => {
  const info = ALGORITHM_INFO[algorithm];
  if (!info) return null;

  return (
    <div className="w-full max-w-6xl mx-auto mt-6 p-4 bg-gray-800 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-sky-400 mb-2">{info.name}</h2>
      <p className="text-gray-300 mb-4">{info.description}</p>
      <div className="flex flex-wrap gap-x-8 gap-y-4 text-center">
        <div>
          <h3 className="font-bold text-lg mb-1">Time Complexity</h3>
          <div className="flex gap-4">
            <p><span className="font-semibold text-green-400">Best:</span> {info.complexity.time.best}</p>
            <p><span className="font-semibold text-yellow-400">Average:</span> {info.complexity.time.avg}</p>
            <p><span className="font-semibold text-red-400">Worst:</span> {info.complexity.time.worst}</p>
          </div>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-1">Space Complexity</h3>
          <p><span className="font-semibold">Worst:</span> {info.complexity.space.worst}</p>
        </div>
      </div>
    </div>
  );
};

export default AlgorithmInfo;
