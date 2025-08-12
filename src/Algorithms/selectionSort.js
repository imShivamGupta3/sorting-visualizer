export const selectionSort = async ({
  array,
  setArray,
  setComparingIndices,
  setSwappingIndices,
  setSortedIndices,
  animationSpeed,
  sleep
}) => {
  const arr = [...array];
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIndex = i;
    for (let j = i + 1; j < n; j++) {
      setComparingIndices([minIndex, j]);
      await sleep(animationSpeed);
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }
    
    setSwappingIndices([i, minIndex]);
    await sleep(animationSpeed);
    
    [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
    setArray([...arr]);
    
    setSortedIndices(prev => [...prev, i]);
    setSwappingIndices([]);
  }

  setSortedIndices(prev => [...prev, n - 1]);
};

