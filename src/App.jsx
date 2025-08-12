
import React, { useState, useEffect } from 'react';


import Controls from './Components/Controls';
import AlgorithmInfo from './Components/AlgorithmInfo';
import { ALGORITHM_INFO, DEFAULT_ARRAY } from './Constants/algorithmDetails';


import { bubbleSort } from './Algorithms/bubbleSort';
import { selectionSort } from './Algorithms/selectionSort';
import { insertionSort } from './Algorithms/insertionSort';
import { mergeSort } from './Algorithms/mergeSort';
import { quickSort } from './Algorithms/quickSort';

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

function App() {
  const [array, setArray] = useState(DEFAULT_ARRAY);
  const [arraySize, setArraySize] = useState(20);
  const [userInput, setUserInput] = useState(DEFAULT_ARRAY.join(', '));
  const [animationSpeed, setAnimationSpeed] = useState(50);
  const [algorithm, setAlgorithm] = useState('bubbleSort');
  const [isSorting, setIsSorting] = useState(false);
  const [comparingIndices, setComparingIndices] = useState([]);
  const [swappingIndices, setSwappingIndices] = useState([]);
  const [sortedIndices, setSortedIndices] = useState([]);

  const resetVisuals = () => {
    setComparingIndices([]);
    setSwappingIndices([]);
    setSortedIndices([]);
  };

  const generateNewArray = () => {
    if (isSorting) return;
    resetVisuals();
    const newArray = [];
    for (let i = 0; i < arraySize; i++) {
      newArray.push(Math.floor(Math.random() * (500 - 10 + 1)) + 10);
    }
    setArray(newArray);
    setUserInput(newArray.join(', '));
  };


  const loadArrayFromInput = () => {
    if (isSorting) return;
    resetVisuals();
    const parsedArray = userInput
      .split(',')
      .map(item => parseInt(item.trim(), 10))
      .filter(num => !isNaN(num) && num > 0);

    if (parsedArray.length === 0) {
      alert("Invalid input. Please enter comma-separated numbers.");
      return;
    }
    setArray(parsedArray);
  };

  const handleSort = async () => {
    setIsSorting(true);
    resetVisuals();

    const params = {
      array,
      setArray,
      setComparingIndices,
      setSwappingIndices,
      setSortedIndices,
      animationSpeed,
      sleep
    };

    switch (algorithm) {
      case 'bubbleSort':
        await bubbleSort(params);
        break;

      case 'selectionSort':
        await selectionSort(params);
        break;

      case 'insertionSort':
        await insertionSort(params);
        break;

      case 'mergeSort':
        await mergeSort(params);
        break;

      case 'quickSort':
        await quickSort(params);
        break;

      default:
        console.log("No valid algorithm selected.");
    }
    setComparingIndices([]);
    setSwappingIndices([]);
    setIsSorting(false);
  };

  // const handleSort = async () => {
  //   setIsSorting(true);
  //   resetVisuals();

  //   const params = {
  //     array,
  //     setArray,
  //     setComparingIndices,
  //     setSwappingIndices,
  //     setSortedIndices,
  //     animationSpeed,
  //     sleep
  //   };

  //   const algorithms = {
  //     bubbleSort,
  //     selectionSort,
  //     insertionSort,
  //     mergeSort,
  //     quickSort
  //   };

  //   await algorithms[algorithm](params);

  //   setComparingIndices([]);
  //   setSwappingIndices([]);
  //   setIsSorting(false);
  // };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans p-4 flex flex-col">
      <h1 className="text-4xl font-bold text-center text-sky-400 mb-4">Sorting Algorithm Visualizer</h1>

      <Controls
        algorithm={algorithm}
        setAlgorithm={setAlgorithm}
        handleSort={handleSort}
        generateNewArray={generateNewArray}
        loadArrayFromInput={loadArrayFromInput}
        arraySize={arraySize}
        setArraySize={setArraySize}
        userInput={userInput}
        setUserInput={setUserInput}
        animationSpeed={animationSpeed}
        setAnimationSpeed={setAnimationSpeed}
        isSorting={isSorting}
      />

      <AlgorithmInfo algorithm={algorithm} />

      <div className="flex-grow flex justify-center items-end w-full max-w-6xl mx-auto mt-4 p-4 bg-gray-800 rounded-lg overflow-hidden">
        {array.map((value, idx) => {
          const isComparing = comparingIndices.includes(idx);
          const isSwapping = swappingIndices.includes(idx);
          const isSorted = sortedIndices.includes(idx);

          const barColor = isSorted ? 'bg-green-500' : isSwapping ? 'bg-red-500' : isComparing ? 'bg-yellow-400' : 'bg-sky-500';

          return (
            <div key={idx} className={`array-bar ${barColor} mx-px transition-all duration-100 ease-in-out`} style={{ height: `${value}px`, width: `calc(100% / ${array.length})` }}></div>
          );
        })}
      </div>
    </div>
  );
}

export default App;