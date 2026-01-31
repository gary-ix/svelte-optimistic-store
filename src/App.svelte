<script lang="ts">
  import { QueryClient, QueryClientProvider } from '@tanstack/svelte-query';
  import Counter from './lib/Counter.svelte';

  const queryClient = new QueryClient();
</script>

<QueryClientProvider client={queryClient}>
  <main>
    <h1>TanStack Svelte Query Counter</h1>
    <div class="card">
      <Counter />
    </div>
    <p class="info">
      Uses <code>createQuery</code> + <code>createMutation</code> with optimistic updates.
      <br />
      Svelte 5 runes: <code>$derived</code> for doubleCount.
    </p>
  </main>
</QueryClientProvider>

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
