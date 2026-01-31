<script lang="ts">
  import Counter from "./lib/Counter.svelte";
  import SimpleCounter from "./lib/SimpleCounter.svelte";
</script>

<main>
  <h1>Svelte 5 Counter</h1>

  <div class="cards">
    <div class="card">
      <h2 class="card-title">Optimistic Store Counter</h2>
      <Counter />
    </div>

    <div class="card">
      <h2 class="card-title">Pure Runes Counter</h2>
      <SimpleCounter />
    </div>
  </div>

  <p class="info">
    Left: Discriminated union state with optimistic updates.
    <br />
    Right: Pure Svelte 5 runes (<code>$state</code> / <code>$derived</code>).
  </p>
</main>

<style>
  main {
    max-width: 900px;
    margin: 0 auto;
    padding: 2rem;
    text-align: center;
  }

  h1 {
    font-size: 1.75rem;
    margin-bottom: 2rem;
  }

  .cards {
    display: flex;
    gap: 1.5rem;
    justify-content: center;
  }

  .card {
    flex: 1;
    max-width: 400px;
    min-height: 280px;
    padding: 2rem;
    border-radius: 12px;
    background: #242424;
  }

  .card-title {
    font-size: 1rem;
    color: #666;
    margin: 0 0 1rem 0;
    font-weight: normal;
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
