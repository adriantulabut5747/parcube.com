// Solves live in IndexedDB on this device only.
import type { Solve } from './stats';

const DB = 'parcube';
const STORE = 'solves';
let opening: Promise<IDBDatabase> | null = null;

function open(): Promise<IDBDatabase> {
  if (opening) return opening;
  opening = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => {
      const s = req.result.createObjectStore(STORE, { keyPath: 'id' });
      s.createIndex('session', ['puzzle', 'session']);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => { opening = null; reject(req.error); };
  });
  return opening;
}

function tx<T>(mode: IDBTransactionMode, run: (s: IDBObjectStore) => IDBRequest<T> | void): Promise<T | undefined> {
  return open().then((db) => new Promise((resolve, reject) => {
    const t = db.transaction(STORE, mode);
    const r = run(t.objectStore(STORE));
    t.oncomplete = () => resolve(r ? r.result : undefined);
    t.onerror = () => reject(t.error);
    t.onabort = () => reject(t.error);
  }));
}

export async function listSolves(puzzle: number, session: string): Promise<Solve[]> {
  const rows = await tx<Solve[]>('readonly', (s) => s.index('session').getAll([puzzle, session]));
  return (rows ?? []).sort((a, b) => a.at - b.at);
}

export const putSolve = (s: Solve) => tx('readwrite', (st) => st.put($state_snapshot_safe(s))).then(() => undefined);
export const deleteSolve = (id: string) => tx('readwrite', (st) => st.delete(id)).then(() => undefined);

export async function deleteSession(puzzle: number, session: string) {
  const rows = await listSolves(puzzle, session);
  await tx('readwrite', (st) => { for (const r of rows) st.delete(r.id); });
}

/** IndexedDB cannot store Svelte proxies, so copy plain values out. */
function $state_snapshot_safe(s: Solve): Solve {
  return { id: s.id, puzzle: s.puzzle, session: s.session, ms: s.ms, penalty: s.penalty, scramble: s.scramble, at: s.at };
}

export function newId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}
