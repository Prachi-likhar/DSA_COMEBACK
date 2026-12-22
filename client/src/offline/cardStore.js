const DB_NAME = 'dsa-quest-offline';
const DB_VERSION = 1;
const STORE_NAME = 'revision_cards';
const META_KEY = 'dsa_quest_cards_synced_at';

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'slug' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveCardsOffline(cards, syncedAt = new Date().toISOString()) {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    for (const card of cards) {
      store.put(card);
    }
    await new Promise((resolve, reject) => {
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
    localStorage.setItem(META_KEY, syncedAt);
    db.close();
  } catch (err) {
    console.warn('Could not save cards to IndexedDB:', err);
  }
}

export async function getOfflineCards() {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    const req = store.getAll();
    const items = await new Promise((resolve, reject) => {
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
    db.close();
    return items.sort((a, b) => (a.order || 0) - (b.order || 0));
  } catch {
    return [];
  }
}

export async function getOfflineCardBySlug(slug) {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    const req = store.get(slug);
    const item = await new Promise((resolve, reject) => {
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
    db.close();
    return item;
  } catch {
    return null;
  }
}

export async function updateOfflineCardNote(slug, whatILearned) {
  const existing = await getOfflineCardBySlug(slug);
  if (existing) {
    existing.whatILearned = whatILearned;
    await saveCardsOffline([existing], localStorage.getItem(META_KEY) || new Date().toISOString());
  }
}

export function getLastCardsSync() {
  return localStorage.getItem(META_KEY);
}
