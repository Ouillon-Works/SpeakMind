const DB_NAME = 'speakmind-audio';
const STORE = 'clips';

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
    req.onblocked = () => reject(new Error('IndexedDB open blocked'));
  });
}

function tx(db, mode, fn) {
  return new Promise((resolve, reject) => {
    const t = db.transaction(STORE, mode);
    const store = t.objectStore(STORE);
    let out;
    try {
      out = fn(store);
    } catch (error) {
      reject(error);
      return;
    }
    t.oncomplete = () => resolve(out && out.result !== undefined ? out.result : out);
    t.onerror = () => reject(t.error);
    t.onabort = () => reject(t.error || new Error('IndexedDB transaction aborted'));
  });
}

export async function saveAudio(blob) {
  const db = await openDB();
  let id;
  try {
    id = 'a_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    await tx(db, 'readwrite', (store) => store.put({ id, blob, createdAt: Date.now() }));
  } finally {
    db.close();
  }
  await pruneAudio(50);
  return id;
}

export async function getAudio(id) {
  const db = await openDB();
  try {
    return await new Promise((resolve, reject) => {
      const req = db.transaction(STORE, 'readonly').objectStore(STORE).get(id);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  } finally {
    db.close();
  }
}

export async function deleteAudio(id) {
  const db = await openDB();
  try {
    await tx(db, 'readwrite', (store) => store.delete(id));
  } finally {
    db.close();
  }
}

export async function pruneAudio(keep = 50) {
  const db = await openDB();
  try {
    const all = await new Promise((resolve, reject) => {
      const req = db.transaction(STORE, 'readonly').objectStore(STORE).getAll();
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    all.sort((a, b) => b.createdAt - a.createdAt);
    const stale = all.slice(keep);
    if (stale.length > 0) {
      await tx(db, 'readwrite', (store) => {
        for (const s of stale) store.delete(s.id);
      });
    }
  } finally {
    db.close();
  }
}
