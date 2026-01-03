<script>
  export let data = [];
  export let currentLine = 0;
  export let highlightedIndices = [];
  export let isSorted = false;


  // Always use the passed-in data prop for visualization

  const getItemColor = (index) => {
    // Highlight currently accessed elements
    if (highlightedIndices.includes(index)) {
      return 'bg-red-500 ring-2 ring-red-300';
    }

    // Highlight sorted elements
    if (isSorted && index < data.length) {
      return 'bg-green-500';
    }

    // Default color
    return 'bg-blue-500 hover:bg-blue-600';
  };

  const getBarHeight = (value) => {
    if (data.length === 0) return 0;
    const maxVal = Math.max(...data);
    return (value / maxVal) * 100;
  };
</script>


<div class="flex flex-col flex-1 h-full w-full p-4 bg-slate-800 rounded-lg shadow-lg">
  <!-- Centered Heading -->
  <h2 class="text-sm font-bold text-white mb-3 uppercase tracking-wide text-center w-full">Visualization</h2>

  <!-- Centered Array Values (Flex, Equal Spacing) -->
  <div class="flex justify-center items-center gap-6 mb-6">
    {#each data as value}
      <span class="text-lg font-mono text-white px-3 py-1 bg-slate-700 rounded">{value}</span>
    {/each}
  </div>

  <!-- Array Elements Grid (Value + Index) -->
  <div class="mb-6">
    <div class="grid grid-cols-5 gap-4 justify-items-center">
      {#each data as value, idx}
        <div class="flex flex-col items-center">
          <span class="text-base font-semibold text-white bg-slate-700 rounded px-4 py-2">{value}</span>
          <span class="text-xs text-slate-400 mt-1">Index {idx}</span>
        </div>
      {/each}
    </div>
    <div class="text-xs text-slate-400 text-center mt-2 font-semibold uppercase tracking-wider">Array Elements</div>
  </div>

  <!-- Metadata Section (3-column grid, centered) -->
  <div class="grid grid-cols-3 gap-2 text-center mt-auto">
    <div>
      <div class="text-xs text-slate-400 uppercase font-semibold">Size</div>
      <div class="text-base text-white font-bold">{data.length}</div>
    </div>
    <div>
      <div class="text-xs text-slate-400 uppercase font-semibold">Line</div>
      <div class="text-base text-white font-bold">{currentLine}</div>
    </div>
    <div>
      <div class="text-xs text-slate-400 uppercase font-semibold">Status</div>
      <div class="text-base text-white font-bold">
        {isSorted ? 'Sorted' : 'Unsorted'}
      </div>
    </div>
  </div>
</div>
