let serverCount = 0;

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function maybeFail() {
  if (Math.random() < 0.5) throw new Error("Server error");
}

async function handleMessage(msg: {
  type: string;
  id: string;
  payload?: number;
}) {
  switch (msg.type) {
    case "fetch": {
      await delay(200);
      maybeFail();
      return serverCount;
    }
    case "update": {
      await delay(200);
      maybeFail();
      serverCount = msg.payload!;
      return serverCount;
    }
    default:
      throw new Error(`Unknown message type: ${msg.type}`);
  }
}

interface SharedWorkerGlobalScope {
  onconnect: ((e: MessageEvent) => void) | null;
}
declare const self: SharedWorkerGlobalScope;

self.onconnect = (e: MessageEvent) => {
  const port = e.ports[0];
  port.onmessage = async (event: MessageEvent) => {
    const { type, id, payload } = event.data;
    try {
      const result = await handleMessage({ type, id, payload });
      port.postMessage({ id, result });
    } catch (err) {
      port.postMessage({ id, error: (err as Error).message });
    }
  };
};
