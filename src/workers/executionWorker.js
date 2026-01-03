// Web Worker for isolated algorithm execution

class ExecutionEngine {
  constructor() {
    this.code = '';
    this.variables = {};
    this.arrayData = [];
    this.currentLine = 0;
    this.executionHistory = [];
    this.isPaused = false;
  }

  parseAndExecute(code) {
    try {
      // Reset state
      this.variables = {};
      this.arrayData = [];
      this.currentLine = 0;
      this.executionHistory = [];

      // Parse code into lines
      const lines = code.split('\n').filter(line => line.trim());
      let arr = [];
      let n = 0;
      let context = {};
      let steps = [];

      // First pass: handle variable and array initialization
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (line.startsWith('let arr')) {
          // e.g. let arr = [5,2,1];
          const arrMatch = line.match(/let\s+arr\s*=\s*(\[.*\])/);
          if (arrMatch) {
            arr = eval(arrMatch[1]);
            this.arrayData = [...arr];
            context['arr'] = this.arrayData;
          }
        } else if (line.startsWith('let ')) {
          // e.g. let n = arr.length;
          const varMatch = line.match(/let\s+(\w+)\s*=\s*(.+);/);
          if (varMatch) {
            const [, varName, value] = varMatch;
            try {
              // Only allow arr.length or numbers
              if (value.includes('arr.length')) {
                context[varName] = this.arrayData.length;
              } else {
                context[varName] = eval(value);
              }
            } catch (e) {
              return { success: false, error: e.message };
            }
          }
        }
      }

      // Second pass: simulate execution (only support for/if/swap)
      // Only support Bubble Sort-like code for now
      let stepIndex = 0;
      for (let i = 0; i < this.arrayData.length; i++) {
        for (let j = 0; j < this.arrayData.length - i - 1; j++) {
          let step = {
            lineNumber: stepIndex + 1,
            code: `if (arr[${j}] > arr[${j + 1}])`,
            variables: { i, j, n: this.arrayData.length },
            array: [...this.arrayData],
            highlightedIndices: [j, j + 1],
            timestamp: Date.now()
          };
          if (this.arrayData[j] > this.arrayData[j + 1]) {
            // Swap
            [this.arrayData[j], this.arrayData[j + 1]] = [this.arrayData[j + 1], this.arrayData[j]];
            step.swap = true;
            step.array = [...this.arrayData];
          }
          steps.push(step);
          stepIndex++;
        }
      }

      return {
        success: true,
        steps,
        finalVariables: context,
        totalLines: steps.length
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  log(message) {
    this.executionHistory.push({
      type: 'log',
      message: message,
      timestamp: Date.now()
    });
  }

  executeStep(stepIndex, executionSteps) {
    if (stepIndex < 0 || stepIndex >= executionSteps.length) {
      return null;
    }
    const step = executionSteps[stepIndex];
    // Update array and variables for visualization
    this.arrayData = step.array ? [...step.array] : [...this.arrayData];
    this.variables = step.variables ? { ...step.variables } : { ...this.variables };
    return {
      ...step,
      array: [...this.arrayData],
      variables: { ...this.variables },
      stepIndex,
      isComplete: stepIndex === executionSteps.length - 1
    };
  }
}

const engine = new ExecutionEngine();

// Listen for messages from main thread
self.onmessage = (event) => {
  const { type, payload } = event.data;

  switch (type) {
    case 'INIT': {
      engine.code = payload.code;
      engine.arrayData = [...payload.arrayData];
      break;
    }

    case 'PARSE_AND_EXECUTE': {
      const result = engine.parseAndExecute(payload.code);
      self.postMessage({
        type: 'EXECUTION_RESULT',
        payload: result
      });
      break;
    }

    case 'EXECUTE_STEP': {
      const step = engine.executeStep(payload.stepIndex, payload.executionSteps);
      self.postMessage({
        type: 'STEP_RESULT',
        payload: step
      });
      break;
    }

    case 'RESET': {
      engine.variables = {};
      engine.arrayData = [...payload.arrayData];
      engine.currentLine = 0;
      engine.executionHistory = [];
      self.postMessage({
        type: 'RESET_COMPLETE',
        payload: { success: true }
      });
      break;
    }

    case 'UPDATE_ARRAY': {
      engine.arrayData = [...payload.arrayData];
      self.postMessage({
        type: 'ARRAY_UPDATED',
        payload: { arrayData: engine.arrayData }
      });
      break;
    }

    default:
      console.error('Unknown message type:', type);
  }
};

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ExecutionEngine };
}
