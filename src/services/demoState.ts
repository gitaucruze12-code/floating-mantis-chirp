// Example data for trying the site. It lives in this browser only, never in the real database.
export const DEMO_STORE = 'adventra-example-data';
export const DEMO = { url: 'example', key: 'example' };

// Started with "npm run dev:local": everything goes to the test database on this computer.
export const isLocal = import.meta.env.DEV && import.meta.env.MODE === 'localdb';
export const LOCAL = { url: '/local-database', key: 'local' };

const readFlag = () => { try { return localStorage.getItem(DEMO_STORE) !== null; } catch { return false; } };
export const isDemo = !isLocal && readFlag();

export const startDemo = async () => {
  const { fillDemo } = await import('@/services/demo');
  fillDemo();
  window.location.assign('/admin');
};

export const stopDemo = () => {
  try {
    // Reference numbers from test requests would mean nothing in the real list.
    const refs = new Set(JSON.parse(localStorage.getItem(DEMO_STORE) ?? '{}').requests?.map((item: { ref: number }) => `ADV-${item.ref}`));
    const sent = JSON.parse(localStorage.getItem('adventra-my-requests') ?? '[]') as Array<{ ref: string }>;
    localStorage.setItem('adventra-my-requests', JSON.stringify(sent.filter((item) => !refs.has(item.ref))));
  } catch {
    // A damaged list is not worth keeping the example data for.
  }
  localStorage.removeItem(DEMO_STORE);
  window.location.reload();
};
