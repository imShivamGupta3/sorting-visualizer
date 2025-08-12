export const mergeSort = async (params) => {
  const arr = [...params.array];
  await mergeSortRecursive(arr, 0, arr.length - 1, params);
  params.setSortedIndices(Array.from(Array(arr.length).keys()));
};

const mergeSortRecursive = async (arr, l, r, params) => {
  if (l >= r) {
    return;
  }
  const m = l + Math.floor((r - l) / 2);
  await mergeSortRecursive(arr, l, m, params);
  await mergeSortRecursive(arr, m + 1, r, params);
  await merge(arr, l, m, r, params);
};


const merge = async (arr, l, m, r, params) => {
  const { setArray, setComparingIndices, animationSpeed, sleep } = params;
  const n1 = m - l + 1;
  const n2 = r - m;
  let L = new Array(n1);
  let R = new Array(n2);

  for (let i = 0; i < n1; i++) L[i] = arr[l + i];
  for (let j = 0; j < n2; j++) R[j] = arr[m + 1 + j];

  let i = 0, j = 0, k = l;
  while (i < n1 && j < n2) {
    setComparingIndices([l + i, m + 1 + j]);
    await sleep(animationSpeed);
    if (L[i] <= R[j]) {
      arr[k] = L[i];
      i++;
    } else {
      arr[k] = R[j];
      j++;
    }
    setArray([...arr]);
    k++;
  }

  while (i < n1) {
    arr[k] = L[i];
    setArray([...arr]);
    i++;
    k++;
    await sleep(animationSpeed);
  }
  while (j < n2) {
    arr[k] = R[j];
    setArray([...arr]);
    j++;
    k++;
    await sleep(animationSpeed);
  }
};

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
