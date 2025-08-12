export const insertionSort = async ({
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
  for (let i = 1; i < n; i++) {
    let key = arr[i];
    let j = i - 1;

    setComparingIndices([i, j]);
    await sleep(animationSpeed);

    while (j >= 0 && arr[j] > key) {
      setSwappingIndices([j, j + 1]);
      arr[j + 1] = arr[j];
      setArray([...arr]);
      await sleep(animationSpeed);
      setSwappingIndices([]);
      
      setComparingIndices([i, j - 1]);
      j = j - 1;
    }
    arr[j + 1] = key;
    setArray([...arr]);
  }

  setSortedIndices(Array.from(Array(n).keys()));
};
