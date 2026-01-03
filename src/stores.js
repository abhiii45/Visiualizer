import { writable } from 'svelte/store';

export const inputValue = writable('5,2,8,1,9'); // User input (array)
export const inputType = writable('array'); // 'array' or 'string'
export const selectedAlgorithm = writable('bubbleSort');
export const isValidInput = writable(true);

export const executionState = writable('idle'); // 'idle' | 'running' | 'paused' | 'finished'
export const currentStep = writable(null); // { state, highlights, explanation, line }
export const stepIndex = writable(0);
export const steps = writable([]); // All yielded steps
export const speed = writable(500); // ms per step

export function resetExecution() {
  executionState.set('idle');
  currentStep.set(null);
  stepIndex.set(0);
  steps.set([]);
}
