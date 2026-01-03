// src/algorithms/bubbleSort.js
// Bubble Sort generator and pseudo-code for LAVD

export const bubbleSortPseudo = [
  'for i = 0 to n-1',
  '  for j = 0 to n-i-2',
  '    if arr[j] > arr[j+1]',
  '      swap arr[j], arr[j+1]'
];

export function* bubbleSort(arr) {
  let n = arr.length;
  let a = arr.slice();
  let stepCount = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      yield {
        state: a.slice(),
        highlights: { compare: [j, j+1], swap: null, fixed: Array.from({length: i}, (_, k) => n-1-k) },
        explanation: `Comparing a[${j}] and a[${j+1}]`,
        line: 2,
        stepCount: ++stepCount
      };
      if (a[j] > a[j+1]) {
        [a[j], a[j+1]] = [a[j+1], a[j]];
        yield {
          state: a.slice(),
          highlights: { compare: [j, j+1], swap: [j, j+1], fixed: Array.from({length: i}, (_, k) => n-1-k) },
          explanation: `Swapped a[${j}] and a[${j+1}]`,
          line: 3,
          stepCount: ++stepCount
        };
      }
    }
  }
  yield {
    state: a.slice(),
    highlights: { compare: [], swap: [], fixed: Array.from({length: n}, (_, k) => k) },
    explanation: 'Array sorted!',
    line: null,
    stepCount: ++stepCount
  };
}
