<script lang="ts">
  import Counter from "./lib/Counter.svelte";
</script>

<main>
  <h1>Svelte 5 Counter</h1>
  <div class="card">
    <Counter />
  </div>
  <p class="info">
    Discriminated union state with optimistic updates.
    <br />
    Shared <code>.svelte.ts</code> module + <code>$state</code> /
    <code>$derived</code>.
  </p>
</main>

<style>
  main {
    max-width: 480px;
    margin: 0 auto;
    padding: 2rem;
    text-align: center;
  }

  h1 {
    font-size: 1.75rem;
    margin-bottom: 2rem;
  }

  .card {
    padding: 2rem;
    border-radius: 12px;
    background: #242424;
  }

  .info {
    margin-top: 2rem;
    color: #888;
    font-size: 0.85rem;
    line-height: 1.6;
  }

  code {
    background: #333;
    padding: 0.15rem 0.4rem;
    border-radius: 4px;
    font-size: 0.8rem;
  }
</style>
