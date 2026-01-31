// Fake server-side state with simulated network delay
let serverCount = 0;

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchCount(): Promise<number> {
  await delay(300);
  return serverCount;
}

export async function updateCount(newCount: number): Promise<number> {
  await delay(800); // Longer delay so you can see the optimistic update
  serverCount = newCount;
  return serverCount;
}
