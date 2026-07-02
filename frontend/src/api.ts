const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000';

export async function fetchLabelers(project?: string) {
  const url = new URL('/labelers', API_BASE);
  if (project) url.searchParams.set('project', project);
  const res = await fetch(url, { cache: 'no-store' });
  return res.json();
}

export async function fetchMetrics(params: Record<string, any>) {
  const url = new URL('/metrics', API_BASE);
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, String(v));
  });
  const res = await fetch(url, { cache: 'no-store' });
  return res.json();
}

export async function fetchBottlenecks(params: Record<string, any>) {
  const url = new URL('/bottlenecks', API_BASE);
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, String(v));
  });
  const res = await fetch(url, { cache: 'no-store' });
  return res.json();
}
