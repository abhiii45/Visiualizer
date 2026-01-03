
<script>
  import { inputValue } from '../stores.js';
  let code = '';
  $: code = $inputValue;
  function handleInput(e) {
    inputValue.set(e.target.value);
  }
</script>

<textarea
  class="w-full h-full p-3 bg-slate-700 text-white font-mono rounded resize-none"
  bind:value={code}
  on:input={handleInput}
  spellcheck="false"
  style="word-wrap: break-word; white-space: pre-wrap;"
></textarea>
