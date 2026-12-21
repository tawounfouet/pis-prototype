const open = () =>
  new Promise((resolve, reject) => {
    const req = indexedDB.open("pis_files", 1);
    req.onupgradeneeded = () => req.result.createObjectStore("files");
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });

const run = async (mode, fn) => {
  const db = await open();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("files", mode);
    const req = fn(tx.objectStore("files"));
    const fail = () => { db.close(); reject(tx.error); };
    tx.oncomplete = () => { db.close(); resolve(req.result); };
    tx.onerror = fail;
    tx.onabort = fail;
  });
};

export const saveFile = (id, file) => run("readwrite", (s) => s.put(file, id));
export const getFile = (id) => run("readonly", (s) => s.get(id));
export const deleteFile = (id) => run("readwrite", (s) => s.delete(id));
export const clearFiles = () => run("readwrite", (s) => s.clear());
