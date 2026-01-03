<script>
  export let variables = {};
  export let currentLine = 0;
</script>

<div class="bg-slate-700 rounded-lg p-3 text-sm space-y-2 h-full overflow-hidden flex flex-col">
  <div class="text-slate-300 flex-shrink-0">
    <strong class="text-white text-sm">Current Line:</strong>
    <span class="bg-slate-600 px-2 py-1 rounded inline-block ml-2 text-sm font-semibold">{currentLine}</span>
  </div>

  {#if Object.keys(variables).length > 0}
    <div class="border-t border-slate-600 pt-2 mt-2 flex-1 overflow-hidden flex flex-col">
      <strong class="text-white text-sm block mb-2 flex-shrink-0">Variables</strong>
      <div class="overflow-y-auto text-sm flex-1">
        {#each Object.entries(variables) as [key, value]}
          <div class="text-slate-300 bg-slate-600 rounded px-2 py-1 mb-1 text-sm break-words">
            <strong>{key}:</strong>
            <span class="text-blue-300 ml-1">{JSON.stringify(value).substring(0, 25)}</span>
          </div>
        {/each}
      </div>
    </div>
  {:else}
    <div class="text-slate-400 italic text-sm flex-1 flex items-center">No variables</div>
  {/if}
</div>
