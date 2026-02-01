const worker = new SharedWorker(new URL("./worker.ts", import.meta.url), {
  type: "module",
});

let nextId = 0;
const pending = new Map<
  string,
  { resolve: (v: number) => void; reject: (e: Error) => void }
>();

worker.port.onmessage = (event: MessageEvent) => {
  const { id, result, error } = event.data;
  const entry = pending.get(id);
  if (!entry) return;
  pending.delete(id);
  if (error !== undefined) {
    entry.reject(new Error(error));
  } else {
    entry.resolve(result);
  }
};

function send(type: string, payload?: number): Promise<number> {
  const id = String(nextId++);
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    worker.port.postMessage({ type, id, payload });
  });
}

export const workerApi = {
  fetch: () => send("fetch"),
  update: (n: number) => send("update", n),
};
