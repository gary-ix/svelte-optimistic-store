<script lang="ts">
  let count = $state(0);
  let double = $derived(count * 2);
  let quad = $derived(double * 2);
  let isEven = $derived(count % 2 === 0);

  function increment() {
    count++;
  }

  function decrement() {
    count--;
  }

  function reset() {
    count = 0;
  }
</script>

<div class="counterer">
  <h2 class:even={isEven}>counter: {count}</h2>
  <h3>Double: {double}</h3>
  <h3>Quad: {quad}</h3>
  <h3>Is Even: {isEven}</h3>

  <div class="buttons">
    <button onclick={decrement}>-1</button>
    <button onclick={reset}>Reset</button>
    <button onclick={increment}>+1</button>
  </div>
</div>

<style>
  .counterer {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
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
</style>
