<script lang="ts">
  import { createQuery, createMutation, useQueryClient } from '@tanstack/svelte-query';
  import { fetchCount, updateCount } from './api';

  const queryClient = useQueryClient();

  // Query: fetch the current count from our fake server
  const count = createQuery(() => ({
    queryKey: ['count'],
    queryFn: fetchCount,
  }));

  // Local runes for derived state
  let localCount = $derived(count.data ?? 0);
  let doubleCount = $derived(localCount * 2);

  // Mutation with optimistic updates
  const mutation = createMutation(() => ({
    mutationFn: updateCount,
    onMutate: async (newCount: number) => {
      // Cancel in-flight queries so they don't overwrite our optimistic update
      await queryClient.cancelQueries({ queryKey: ['count'] });

      // Snapshot the previous value
      const previousCount = queryClient.getQueryData<number>(['count']);

      // Optimistically set the new value
      queryClient.setQueryData(['count'], newCount);

      return { previousCount };
    },
    onError: (_err: unknown, _newCount: number, context: { previousCount?: number } | undefined) => {
      // Roll back to the previous value on error
      if (context?.previousCount !== undefined) {
        queryClient.setQueryData(['count'], context.previousCount);
      }
    },
    onSettled: () => {
      // Refetch after error or success to ensure consistency
      queryClient.invalidateQueries({ queryKey: ['count'] });
    },
  }));

  function increment() {
    mutation.mutate(localCount + 1);
  }

  function decrement() {
    mutation.mutate(localCount - 1);
  }

  function reset() {
    mutation.mutate(0);
  }
</script>

<div class="counter">
  {#if count.isLoading}
    <p>Loading count...</p>
  {:else if count.isError}
    <p>Error: {count.error?.message}</p>
  {:else}
    <h2>Count: {localCount}</h2>
    <h3>Double: {doubleCount}</h3>

    <div class="buttons">
      <button onclick={decrement} disabled={mutation.isPending}>-1</button>
      <button onclick={reset} disabled={mutation.isPending}>Reset</button>
      <button onclick={increment} disabled={mutation.isPending}>+1</button>
    </div>

    {#if mutation.isPending}
      <p class="status pending">Updating...</p>
    {/if}
    {#if count.isFetching}
      <p class="status fetching">Syncing with server...</p>
    {/if}
  {/if}
</div>

<style>
  .counter {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
  }

  h2 {
    font-size: 2rem;
    margin: 0;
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
</style>
