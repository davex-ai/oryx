let refreshPromise: Promise<boolean> | null = null;

async function tryRefresh(): Promise<boolean> {
  if (!refreshPromise) {
    refreshPromise = fetch("/api/auth/refresh", { method: "POST" })
      .then((res) => res.ok)
      .catch(() => false)
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
}

export async function apiFetch(input: string, init?: RequestInit): Promise<Response> {
  let res = await fetch(input, init);

  if (res.status === 401 && !input.includes("/api/auth/")) {
    const refreshed = await tryRefresh();
    if (refreshed) {
      res = await fetch(input, init);
    }
  }

  return res;
}
