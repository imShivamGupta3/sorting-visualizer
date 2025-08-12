import React from 'react';

const Controls = ({
  algorithm,
  setAlgorithm,
  handleSort,
  generateNewArray,
  loadArrayFromInput,
  arraySize,
  setArraySize,
  userInput,
  setUserInput,
  animationSpeed,
  setAnimationSpeed,
  isSorting
}) => {
  return (
    <div className="w-full max-w-6xl mx-auto p-4 bg-gray-800 rounded-lg shadow-lg">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
            
            <button onClick={generateNewArray} disabled={isSorting} className="px-4 py-2 bg-sky-600 rounded-md hover:bg-sky-700 disabled:bg-gray-500 transition-colors">
                Generate New Array
            </button>
            <div className="flex items-center gap-2">
                <label htmlFor="size" className="whitespace-nowrap">Array Size:</label>
                <input type="range" id="size" min="10" max="150" value={arraySize} onChange={(e) => setArraySize(Number(e.target.value))} disabled={isSorting} className="w-32 cursor-pointer"/>
            </div>

            <div className="h-8 w-px bg-gray-600 hidden md:block"></div>


            <div className="flex items-center gap-2">
                <label htmlFor="algorithm" className="whitespace-nowrap">Algorithm:</label>
                <select id="algorithm" value={algorithm} onChange={(e) => setAlgorithm(e.target.value)} disabled={isSorting} className="bg-gray-700 border border-gray-600 rounded-md px-3 py-1.5 focus:ring-2 focus:ring-sky-500 outline-none">
                    <option value="bubbleSort">Bubble Sort</option>
                    <option value="selectionSort">Selection Sort</option>
                    <option value="insertionSort">Insertion Sort</option>
                    <option value="mergeSort">Merge Sort</option>
                    <option value="quickSort">Quick Sort</option>
                </select>
            </div>
             <div className="flex items-center gap-2">
                <label htmlFor="speed" className="whitespace-nowrap">Speed:</label>
                <input type="range" id="speed" min="5" max="500" value={505 - animationSpeed} onChange={(e) => setAnimationSpeed(505 - Number(e.target.value))} disabled={isSorting} className="w-32 cursor-pointer" />
            </div>

            <div className="h-8 w-px bg-gray-600 hidden md:block"></div>

            <button onClick={handleSort} disabled={isSorting} className="px-6 py-2 bg-green-600 font-bold text-lg rounded-md hover:bg-green-700 disabled:bg-gray-500 transition-colors">
              Sort!
            </button>
        </div>

        <div className="mt-6 flex flex-wrap justify-center items-center gap-4">
            <textarea id="userInput" placeholder="Or paste a comma-separated array..." value={userInput} onChange={(e) => setUserInput(e.target.value)} disabled={isSorting} rows="1" className="w-full max-w-lg bg-gray-900 border border-gray-600 rounded-md p-2 focus:ring-2 focus:ring-sky-500 outline-none font-mono text-sm"></textarea>
            <button onClick={loadArrayFromInput} disabled={isSorting} className="px-4 py-2 bg-purple-600 rounded-md hover:bg-purple-700 disabled:bg-gray-500 transition-colors">
                Load Custom Array
            </button>
        </div>
      </div>
  );
};

export default Controls;