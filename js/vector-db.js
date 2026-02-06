/**
 * Vector Database for AI Teacher (Admin)
 * Uses IndexedDB + Gemini Embeddings for RAG (semantic search)
 */

const VECTOR_DB_NAME = 'ai_teacher_vector_db';
const VECTOR_STORE = 'chunks';
const DB_VERSION = 1;
const EMBED_MODEL = 'text-embedding-004';
const EMBED_API = 'https://generativelanguage.googleapis.com/v1beta/models/' + EMBED_MODEL + ':embedContent';

function openDB() {
    return new Promise((resolve, reject) => {
        const req = indexedDB.open(VECTOR_DB_NAME, DB_VERSION);
        req.onerror = () => reject(req.error);
        req.onsuccess = () => resolve(req.result);
        req.onupgradeneeded = (e) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains(VECTOR_STORE)) {
                const store = db.createObjectStore(VECTOR_STORE, { keyPath: 'id' });
                store.createIndex('createdAt', 'createdAt', { unique: false });
            }
        };
    });
}

async function getEmbedding(text, apiKey, taskType = 'RETRIEVAL_DOCUMENT', title = '') {
    const url = EMBED_API + '?key=' + encodeURIComponent(apiKey);
    const body = {
        content: { parts: [{ text: text.substring(0, 20000) }] },
        taskType: taskType
    };
    if (taskType === 'RETRIEVAL_DOCUMENT' && title) body.title = title;
    const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    });
    if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error?.message || res.statusText || 'Embedding failed');
    }
    const data = await res.json();
    return data.embedding?.values || [];
}

function cosineSimilarity(a, b) {
    if (a.length !== b.length || a.length === 0) return 0;
    let dot = 0, normA = 0, normB = 0;
    for (let i = 0; i < a.length; i++) {
        dot += a[i] * b[i];
        normA += a[i] * a[i];
        normB += b[i] * b[i];
    }
    const denom = Math.sqrt(normA) * Math.sqrt(normB);
    return denom === 0 ? 0 : dot / denom;
}

const VectorDB = {
    async addChunk(title, text, apiKey) {
        if (!apiKey) throw new Error('Gemini API Key required. Save it in Admin Settings.');
        const embedding = await getEmbedding(text, apiKey, 'RETRIEVAL_DOCUMENT', title);
        const chunk = {
            id: 'chunk_' + Date.now() + '_' + Math.random().toString(36).slice(2),
            title: title || 'Untitled',
            text: text.substring(0, 50000),
            embedding: embedding,
            createdAt: Date.now()
        };
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(VECTOR_STORE, 'readwrite');
            const store = tx.objectStore(VECTOR_STORE);
            const req = store.add(chunk);
            req.onsuccess = () => { db.close(); resolve(chunk.id); };
            req.onerror = () => { db.close(); reject(req.error); };
        });
    },

    async search(query, apiKey, topK = 5) {
        if (!apiKey) return [];
        const queryEmbedding = await getEmbedding(query, apiKey, 'RETRIEVAL_QUERY');
        const db = await openDB();
        const all = await new Promise((resolve, reject) => {
            const tx = db.transaction(VECTOR_STORE, 'readonly');
            const store = tx.objectStore(VECTOR_STORE);
            const req = store.getAll();
            req.onsuccess = () => { db.close(); resolve(req.result || []); };
            req.onerror = () => { db.close(); reject(req.error); };
        });
        const withScore = all.map(chunk => ({
            ...chunk,
            score: cosineSimilarity(chunk.embedding, queryEmbedding)
        }));
        withScore.sort((a, b) => b.score - a.score);
        return withScore.slice(0, topK).map(({ id, title, text, score }) => ({ id, title, text, score }));
    },

    async getCount() {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(VECTOR_STORE, 'readonly');
            const store = tx.objectStore(VECTOR_STORE);
            const req = store.count();
            req.onsuccess = () => { db.close(); resolve(req.result); };
            req.onerror = () => { db.close(); reject(req.error); };
        });
    },

    async getAll() {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(VECTOR_STORE, 'readonly');
            const store = tx.objectStore(VECTOR_STORE);
            const req = store.getAll();
            req.onsuccess = () => { db.close(); resolve(req.result || []); };
            req.onerror = () => { db.close(); reject(req.error); };
        });
    },

    async clearAll() {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(VECTOR_STORE, 'readwrite');
            const store = tx.objectStore(VECTOR_STORE);
            const req = store.clear();
            req.onsuccess = () => { db.close(); resolve(); };
            req.onerror = () => { db.close(); reject(req.error); };
        });
    }
};

if (typeof window !== 'undefined') window.VectorDB = VectorDB;
