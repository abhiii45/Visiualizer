// Web Worker Manager - handles communication with the execution worker

class WorkerManager {
  constructor() {
    this.worker = null;
    this.messageHandlers = {};
    this.pendingRequests = new Map();
    this.requestId = 0;
  }

  async initialize() {
    try {
      // Create worker with inline import
      this.worker = new Worker(new URL('../src/workers/executionWorker.js', import.meta.url), {
        type: 'module'
      });

      // Set up message listener
      this.worker.onmessage = (event) => {
        this.handleWorkerMessage(event.data);
      };

      this.worker.onerror = (error) => {
        console.error('Worker error:', error);
      };

      return true;
    } catch (error) {
      console.error('Failed to initialize worker:', error);
      return false;
    }
  }

  handleWorkerMessage(message) {
    const { type, payload } = message;

    // Call registered handlers
    if (this.messageHandlers[type]) {
      this.messageHandlers[type].forEach(handler => {
        handler(payload);
      });
    }
  }

  on(type, handler) {
    if (!this.messageHandlers[type]) {
      this.messageHandlers[type] = [];
    }
    this.messageHandlers[type].push(handler);
  }

  off(type, handler) {
    if (this.messageHandlers[type]) {
      this.messageHandlers[type] = this.messageHandlers[type].filter(h => h !== handler);
    }
  }

  sendMessage(type, payload) {
    if (this.worker) {
      this.worker.postMessage({ type, payload });
    }
  }

  initializeExecution(code, arrayData) {
    this.sendMessage('INIT', { code, arrayData });
  }

  parseAndExecute(code) {
    this.sendMessage('PARSE_AND_EXECUTE', { code });
  }

  executeStep(stepIndex, executionSteps) {
    this.sendMessage('EXECUTE_STEP', { stepIndex, executionSteps });
  }

  reset(arrayData) {
    this.sendMessage('RESET', { arrayData });
  }

  updateArray(arrayData) {
    this.sendMessage('UPDATE_ARRAY', { arrayData });
  }

  terminate() {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
  }
}

export const workerManager = new WorkerManager();
