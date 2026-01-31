<script lang="ts">
  import { counterStore } from "./counterState.svelte.js";

  let counter = $derived(counterStore.state);
</script>

<div class="counterer">
  {#if counter.status === "loading"}
    {#if counter.retrying}
      <p class="retrying">
        Retrying... (attempt {counter.attempt}/{counter.maxAttempts})
      </p>
      <p class="error">{counter.error.message}</p>
    {:else}
      <p>Loading counter...</p>
    {/if}
  {:else if counter.status === "error"}
    <p>Error: {counter.error.message}</p>
  {:else}
    <h2 class:even={counter.isEven}>counter: {counter.data}</h2>
    <h3>Double: {counter.data * 2}</h3>
    <h3>Double Derived: {counter.double}</h3>
    <h3>Quad Derived: {counter.quad}</h3>
    <h3>Is Even: {counter.isEven}</h3>

    <div class="buttons">
      <button onclick={counter.decrement} disabled={counter.updating}>-1</button
      >
      <button onclick={counter.reset} disabled={counter.updating}>Reset</button>
      <button onclick={counter.increment} disabled={counter.updating}>+1</button
      >
    </div>

    <div class="status-container">
      {#if counter.error}
        <p class="status error">{counter.error}</p>
      {/if}
      {#if counter.updating}
        <p class="status pending">Updating...</p>
      {/if}
      {#if counter.syncing}
        <p class="status fetching">Syncing with server...</p>
      {/if}
    </div>
  {/if}
</div>

<style>
  .counterer {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    min-height: 220px;
  }

  h2 {
    font-size: 2rem;
    margin: 0;
    color: white;
  }

  h2.even {
    color: gold;
  }

  h3 {
    font-size: 1.25rem;
    margin: 0;
    color: #888;
  }

  .buttons {
    display: flex;
    gap: 0.5rem;
  }

  button {
    font-size: 1.25rem;
    padding: 0.5rem 1.25rem;
    cursor: pointer;
    border-radius: 8px;
    border: 1px solid transparent;
    background-color: #1a1a1a;
    color: #fff;
    transition: border-color 0.25s;
  }

  button:hover {
    border-color: #646cff;
  }

  button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .status-container {
    min-height: 1.5rem;
  }

  .status {
    font-size: 0.85rem;
    margin: 0;
  }

  .pending {
    color: #f0ad4e;
  }

  .fetching {
    color: #5bc0de;
  }

  .error {
    color: #d9534f;
  }

  .retrying {
    color: #f0ad4e;
  }
</style>
