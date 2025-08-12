export const bubbleSort = async ({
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
    for (let j = 0; j < n - i - 1; j++) {
      setComparingIndices([j, j + 1]);
      await sleep(animationSpeed);
      if (arr[j] > arr[j + 1]) {
        setSwappingIndices([j, j + 1]);
        await sleep(animationSpeed);
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        setArray([...arr]);
        setSwappingIndices([]);
      }
    }
    setSortedIndices(prev => [...prev, n - 1 - i]);
  }
  setSortedIndices(prev => [...prev, 0]);
};
