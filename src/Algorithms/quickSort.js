export const quickSort = async (params) => {
  const arr = [...params.array];
  await quickSortRecursive(arr, 0, arr.length - 1, params);
  params.setSortedIndices(Array.from(Array(arr.length).keys()));
};

const quickSortRecursive = async (arr, low, high, params) => {
  if (low < high) {
    let pi = await partition(arr, low, high, params);
    params.setSortedIndices(prev => [...prev, pi]);
    await quickSortRecursive(arr, low, pi - 1, params);
    await quickSortRecursive(arr, pi + 1, high, params);
  } else {
    if (low >= 0 && low === high) {
      params.setSortedIndices(prev => [...prev, low]);
    }
  }
};

const partition = async (arr, low, high, params) => {
  const { setArray, setComparingIndices, setSwappingIndices, animationSpeed, sleep } = params;
  let pivot = arr[high];
  let i = low - 1;


  setComparingIndices([high]);

  for (let j = low; j <= high - 1; j++) {
    setComparingIndices([j, high]);
    await sleep(animationSpeed);
    if (arr[j] < pivot) {
      i++;
      setSwappingIndices([i, j]);
      await sleep(animationSpeed);
      [arr[i], arr[j]] = [arr[j], arr[i]];
      setArray([...arr]);
      setSwappingIndices([]);
    }
  }
  
  setSwappingIndices([i + 1, high]);
  await sleep(animationSpeed);
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  setArray([...arr]);
  setSwappingIndices([]);
  return i + 1;
};

  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
