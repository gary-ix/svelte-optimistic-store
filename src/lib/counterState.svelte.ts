import { Store } from "./optimisticStore.svelte";

const fakeApi = {
  serverCount: 0,
  delay: (ms: number) => new Promise((resolve) => setTimeout(resolve, ms)),
  maybeFail() {
    if (Math.random() < 0.001) throw new Error("Server error");
  },
  async fetch() {
    await this.delay(300);
    this.maybeFail();
    return this.serverCount;
  },
  async update(n: number) {
    await this.delay(800);
    this.maybeFail();
    this.serverCount = n;
    return this.serverCount;
  },
};

export const counterStore = new Store({
  fetch: () => fakeApi.fetch(),
  mutations: (data, mutate) => ({
    increment: () => mutate(data + 1, (n) => fakeApi.update(n)),
    decrement: () => mutate(data - 1, (n) => fakeApi.update(n)),
    reset: () => mutate(0, (n) => fakeApi.update(n)),
  }),
  onError: (error) => {
    console.error(error);
  },
  onUpdate: (data) => {
    console.log("update", data);
  },
});

// export const counter = $derived(counterStore.state);
