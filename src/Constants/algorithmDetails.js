export const ALGORITHM_INFO = {
  bubbleSort: {
    name: 'Bubble Sort',
    description: 'A simple sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order. The pass through the list is repeated until the list is sorted.',
    complexity: {
      time: { best: 'Ω(n)', avg: 'Θ(n²)', worst: 'O(n²)' },
      space: { worst: 'O(1)' }
    }
  },
  selectionSort: {
    name: 'Selection Sort',
    description: 'An in-place comparison sorting algorithm. It divides the input list into two parts: a sorted sublist of items which is built up from left to right and a sublist of the remaining unsorted items.',
    complexity: {
      time: { best: 'Ω(n²)', avg: 'Θ(n²)', worst: 'O(n²)' },
      space: { worst: 'O(1)' }
    }
  },
  insertionSort: {
    name: 'Insertion Sort',
    description: 'A simple sorting algorithm that builds the final sorted array one item at a time. It is much less efficient on large lists than more advanced algorithms such as quicksort, heapsort, or merge sort.',
    complexity: {
      time: { best: 'Ω(n)', avg: 'Θ(n²)', worst: 'O(n²)' },
      space: { worst: 'O(1)' }
    }
  },
  mergeSort: {
    name: 'Merge Sort',
    description: 'An efficient, stable, comparison-based sorting algorithm. Most implementations produce a stable sort, which means that the order of equal elements is the same in the input and output.',
    complexity: {
      time: { best: 'Ω(n log(n))', avg: 'Θ(n log(n))', worst: 'O(n log(n))' },
      space: { worst: 'O(n)' }
    }
  },
  quickSort: {
    name: 'Quick Sort',
    description: 'An efficient in-place sorting algorithm. When implemented well, it can be about two or three times faster than its main competitors, merge sort and heapsort.',
    complexity: {
      time: { best: 'Ω(n log(n))', avg: 'Θ(n log(n))', worst: 'O(n²)' },
      space: { worst: 'O(log(n))' }
    }
  }
};

export const DEFAULT_ARRAY = [110, 250, 45, 80, 450, 210, 340, 180, 300, 50, 420, 150, 290, 20];