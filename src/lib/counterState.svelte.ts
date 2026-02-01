import { Store } from "./optimisticStore.svelte";
import { workerApi } from "./workerClient";

export const counterStore = new Store({
  fetch: () => workerApi.fetch(),
  mutations: (data, mutate) => ({
    increment: () => mutate(data + 1, (n) => workerApi.update(n)),
    decrement: () => mutate(data - 1, (n) => workerApi.update(n)),
    reset: () => mutate(0, (n) => workerApi.update(n)),
  }),
  derived: (data) => ({
    double: data * 2,
    quad: data * 4,
    isEven: data % 2 === 0,
  }),
  onError: (error) => {
    console.error(error);
  },
  onUpdate: (data) => {
    console.log("update", data);
  },
});
