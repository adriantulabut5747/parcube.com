// A tiny hash router: #/timer, #/learn/pll/t and so on.
function read() {
  const h = location.hash.replace(/^#\/?/, '');
  const [path, query = ''] = h.split('?');
  return { parts: path.split('/').filter(Boolean), query: new URLSearchParams(query) };
}

export const route = $state(read());

if (typeof window !== 'undefined') {
  window.addEventListener('hashchange', () => {
    const r = read();
    route.parts = r.parts;
    route.query = r.query;
  });
}

export function go(path: string) {
  const target = '#/' + path.replace(/^#?\/?/, '');
  if (location.hash !== target) location.hash = target;
}

export function href(path: string) {
  return '#/' + path.replace(/^\/?/, '');
}
