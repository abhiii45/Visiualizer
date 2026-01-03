<script>
  import { createEventDispatcher } from 'svelte';

  export let isRunning = false;
  export let disabled = false;

  const dispatch = createEventDispatcher();

  const handlePlay = () => dispatch('play');
  const handlePause = () => dispatch('pause');
  const handleStep = () => dispatch('step');
  const handleReset = () => dispatch('reset');
</script>

<div class="flex flex-col gap-3">
  <button
    on:click={handlePlay}
    disabled={isRunning || disabled}
    class="w-full px-4 py-3 bg-green-600 hover:bg-green-700 disabled:bg-green-800 disabled:opacity-50 text-white font-semibold rounded-lg transition-colors"
  >
    ▶ Play
  </button>

  <button
    on:click={handlePause}
    disabled={!isRunning || disabled}
    class="w-full px-4 py-3 bg-yellow-600 hover:bg-yellow-700 disabled:bg-yellow-800 disabled:opacity-50 text-white font-semibold rounded-lg transition-colors"
  >
    ⏸ Pause
  </button>

  <button
    on:click={handleStep}
    disabled={disabled}
    class="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:opacity-50 text-white font-semibold rounded-lg transition-colors"
  >
    ➡ Step
  </button>

  <button
    on:click={handleReset}
    disabled={disabled}
    class="w-full px-4 py-3 bg-red-600 hover:bg-red-700 disabled:bg-red-800 disabled:opacity-50 text-white font-semibold rounded-lg transition-colors"
  >
    ↻ Reset
  </button>
</div>
