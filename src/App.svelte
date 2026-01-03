
<script>
  import ArrayVisualizer from './lib/ArrayVisualizer.svelte';
  import StatePanel from './lib/StatePanel.svelte';

  // Bubble Sort generator
  function* bubbleSort(arr) {
    let a = arr.slice();
    let n = a.length;
    let fixed = [];
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        yield {
          array: a.slice(),
          highlight: [j, j + 1],
          line: 1,
          status: `Comparing a[${j}] and a[${j+1}]`
        };
        if (a[j] > a[j + 1]) {
          [a[j], a[j + 1]] = [a[j + 1], a[j]];
          yield {
            array: a.slice(),
            highlight: [j, j + 1],
            line: 2,
            status: `Swapped a[${j}] and a[${j+1}]`
          };
        }
      }
      fixed.push(n - i - 1);
      yield {
        array: a.slice(),
        highlight: fixed.slice(),
        line: 3,
        status: `Fixed position: ${n - i - 1}`
      };
    }
    yield {
      array: a.slice(),
      highlight: Array.from({ length: n }, (_, i) => i),
      line: 4,
      status: 'Sorted!'
    };
  }

  // Input parsing
  function parseInputArray(str) {
    return str.split(/[,\s]+/).map(Number).filter(x => !isNaN(x));
  }

  let input = '5,2,8,1,9';
  let generator = null;
  let step = null;
  let timer = null;
  let running = false;

  function handlePlay() {
    if (!generator) start();
    running = true;
    next();
  }

  function handlePause() {
    running = false;
    clearTimeout(timer);
  }

  function handleStep() {
    if (!generator) start();
    running = false;
    next();
  }

  function handleReset() {
    running = false;
    clearTimeout(timer);
    generator = null;
    step = null;
  }

  function start() {
    const arr = parseInputArray(input);
    generator = bubbleSort(arr);
    step = generator.next().value;
  }

  function next() {
    if (!generator) return;
    const result = generator.next();
    if (!result.done) {
      step = result.value;
      if (running) timer = setTimeout(next, 600);
    } else {
      step = result.value;
      running = false;
    }
  }
</script>

  <div class="min-h-screen w-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col overflow-hidden">
    <!-- Header -->
    <header class="bg-slate-800 border-b border-slate-700 px-6 py-3 shadow-lg flex-shrink-0">
      <h1 class="text-lg font-bold text-white">Live Algorithm Visual Debugger</h1>
    </header>

    <!-- Control Panel (Horizontal Top) -->
    <div class="bg-slate-750 border-b border-slate-700 px-6 py-3 flex-shrink-0 shadow">
      <div class="flex gap-3 items-center">
        <span class="text-xs font-semibold text-white">Controls:</span>
        <button on:click={handlePlay} class="bg-green-600 px-3 py-1 rounded">▶ Play</button>
        <button on:click={handlePause} class="bg-yellow-600 px-3 py-1 rounded">⏸ Pause</button>
        <button on:click={handleStep} class="bg-blue-600 px-3 py-1 rounded">➡ Step</button>
        <button on:click={handleReset} class="bg-red-600 px-3 py-1 rounded">↻ Reset</button>
      </div>
    </div>

    <!-- Main Content - 2 Sections with Proper Margins -->
    <div class="flex flex-1 overflow-hidden gap-6 px-0 py-6 w-full">
      <!-- Left Section - Array Input + Code Snippet -->
      <div class="flex-1 border-2 border-slate-600 rounded-lg p-4 flex flex-col overflow-hidden bg-slate-800 shadow-lg">
        <h2 class="text-sm font-bold text-white mb-3 flex-shrink-0 uppercase tracking-wide">Array Input</h2>
        <div class="mb-4">
          <textarea bind:value={input} class="bg-slate-800 p-2 rounded w-full h-16 font-mono"></textarea>
        </div>
        <h2 class="text-sm font-bold text-white mb-2 flex-shrink-0 uppercase tracking-wide">Bubble Sort Logic</h2>
        <pre class="bg-slate-900 rounded p-3 text-xs font-mono text-white overflow-x-auto">
<span class={step?.line === 0 ? 'bg-yellow-700/60' : ''}>for i = 0 to n-1</span>
<span class={step?.line === 1 ? 'bg-yellow-700/60' : ''}>  for j = 0 to n-i-2</span>
<span class={step?.line === 1 ? 'bg-yellow-700/60' : ''}>    if a[j] &gt; a[j+1]</span>
<span class={step?.line === 2 ? 'bg-yellow-700/60' : ''}>      swap a[j], a[j+1]</span>
<span class={step?.line === 3 ? 'bg-yellow-700/60' : ''}>  // next i, fix position</span>
<span class={step?.line === 4 ? 'bg-green-700/60' : ''}>// sorted!</span>
        </pre>
      </div>

      <!-- Right Section - Visualization + State -->
      <div class="flex-1 flex flex-col overflow-hidden gap-6">
        <!-- Array Visualization -->
        <div class="flex-1 border-2 border-slate-600 rounded-lg p-4 flex flex-col overflow-hidden bg-slate-800 shadow-lg">
          <h2 class="text-sm font-bold text-white mb-3 flex-shrink-0 uppercase tracking-wide">Visualization</h2>
          <div class="flex-1 overflow-hidden">
            <ArrayVisualizer
              data={step?.array || []}
              highlightedIndices={step?.highlight || []}
              currentLine={step?.line || 0}
              isSorted={step?.status === 'Sorted!'}
            />
          </div>
        </div>

        <!-- State Panel -->
        <div class="flex gap-6 flex-1 overflow-hidden">
          <div class="flex-1 border-2 border-slate-600 rounded-lg p-4 flex flex-col overflow-hidden bg-slate-800 shadow-lg">
            <h2 class="text-sm font-bold text-white mb-3 flex-shrink-0 uppercase tracking-wide">State</h2>
            <div class="flex-1 overflow-hidden">
              <StatePanel
                currentLine={step?.line || 0}
                variables={{ status: step?.status || '' }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

