const DB_NAME = "pte-mock-audio";
const DB_VERSION = 1;
const STORE = "recordings";

function openDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB is not available"));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("IndexedDB error"));
  });
}

async function withStore(mode, fn) {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, mode);
      const store = tx.objectStore(STORE);
      const request = fn(store);
      tx.oncomplete = () => {
        db.close();
        resolve(request?.result);
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error ?? new Error("IndexedDB transaction failed"));
      };
      tx.onabort = () => {
        db.close();
        reject(tx.error ?? new Error("IndexedDB transaction aborted"));
      };
    });
  } catch {
    return null;
  }
}

export function putRecording(key, blob) {
  return withStore("readwrite", (store) => store.put(blob, key));
}

export function getRecording(key) {
  return withStore("readonly", (store) => store.get(key));
}

export function deleteRecording(key) {
  return withStore("readwrite", (store) => store.delete(key));
}

export function recordingKey(context, itemId, setId) {
  return context === "mock" ? `mock:${setId}:${itemId}` : `drill:${itemId}`;
}
