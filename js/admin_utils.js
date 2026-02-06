function toggleSidebar() {
    const sidebar = document.querySelector('.admin-sidebar');
    if (sidebar) sidebar.classList.toggle('active');
}

function showToast(m) {
    let t = document.getElementById('admin-toast');
    if (!t) {
        t = document.createElement('div');
        t.id = 'admin-toast';
        t.style = "position:fixed; bottom:20px; right:20px; background:var(--primary); color:white; padding:10px 20px; border-radius:10px; z-index:9999; transition:opacity 0.3s; pointer-events:none;";
        document.body.appendChild(t);
    }
    t.innerText = m; t.style.opacity = '1';
    setTimeout(() => t.style.opacity = '0', 3000);
}

async function hardResetDatabase() {
    if (typeof VectorDB !== 'undefined') {
        try {
            await VectorDB.clearAll();
            showToast("Vector database cleared.");
            const countEl = document.getElementById('sync-count');
            if (countEl) countEl.textContent = '0/0';
            const percentEl = document.getElementById('sync-percent');
            if (percentEl) percentEl.textContent = '0%';
        } catch (e) {
            showToast("Error: " + (e.message || "Could not clear DB"));
        }
    } else {
        showToast("Vector DB not loaded. Refresh the page.");
    }
}

// Settings Tab Switcher (Shared)
function switchSettingTab(tabName) {
    document.querySelectorAll('.setting-tab').forEach(t => {
        t.style.background = 'transparent';
        t.style.color = 'var(--text-muted)';
        t.classList.remove('active');
    });

    document.querySelectorAll('.setting-tab').forEach(t => {
        if (t.getAttribute('onclick') && t.getAttribute('onclick').includes(tabName)) {
            t.style.background = 'rgba(255,255,255,0.05)';
            t.style.color = 'white';
            t.classList.add('active');
        }
    });

    ['profile', 'security', 'notifications', 'system'].forEach(id => {
        const el = document.getElementById('tab-' + id);
        if (el) el.classList.add('hidden');
    });

    const activeEl = document.getElementById('tab-' + tabName);
    if (activeEl) activeEl.classList.remove('hidden');
};

function showVectorSyncModal() {
    const apiKey = localStorage.getItem('GEMINI_API_KEY');
    if (!apiKey) {
        showToast("Save Gemini API Key in Settings first.");
        return;
    }
    const overlay = document.createElement('div');
    overlay.id = 'vector-sync-overlay';
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.7);z-index:9998;display:flex;align-items:center;justify-content:center;padding:20px;';
    const box = document.createElement('div');
    box.style.cssText = 'background:var(--card-bg, #1e1e2e); border-radius:12px; padding:24px; max-width:500px; width:100%; border:1px solid rgba(255,255,255,0.1);';
    box.innerHTML = '<h4 style="margin:0 0 12px; color:#fff;">Add to Vector Database</h4><p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:12px;">Paste syllabus, notes or any text. It will be split into chunks and stored for AI context.</p><textarea id="vector-sync-text" placeholder="Paste content here..." style="width:100%; height:180px; background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.1); border-radius:8px; color:#fff; padding:10px; resize:vertical; box-sizing:border-box;"></textarea><div id="vector-sync-progress" style="font-size:0.85rem; color:var(--text-muted); margin:8px 0;"></div><div style="display:flex; gap:10px; margin-top:12px;"><button id="vector-sync-do" style="background:var(--primary); color:#fff; border:none; padding:10px 20px; border-radius:8px; cursor:pointer; font-weight:600;">Extract & Add</button><button id="vector-sync-cancel" style="background:transparent; color:var(--text-muted); border:1px solid rgba(255,255,255,0.2); padding:10px 20px; border-radius:8px; cursor:pointer;">Cancel</button></div>';
    overlay.appendChild(box);
    document.body.appendChild(overlay);

    const progressEl = document.getElementById('vector-sync-progress');
    const doBtn = document.getElementById('vector-sync-do');
    const cancelBtn = document.getElementById('vector-sync-cancel');

    cancelBtn.addEventListener('click', () => overlay.remove());
    overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.remove(); });

    doBtn.addEventListener('click', async () => {
        const text = document.getElementById('vector-sync-text').value.trim();
        if (!text) { showToast("Paste some content first."); return; }
        doBtn.disabled = true;
        const chunks = text.split(/\n\n+/).filter(s => s.trim().length > 0);
        if (chunks.length === 0) {
            chunks.push(text.substring(0, 15000));
        }
        let done = 0;
        progressEl.textContent = 'Adding 0/' + chunks.length + '...';
        try {
            for (let i = 0; i < chunks.length; i++) {
                const t = chunks[i].trim().substring(0, 15000);
                await VectorDB.addChunk('Chunk ' + (i + 1), t, apiKey);
                done++;
                progressEl.textContent = 'Added ' + done + '/' + chunks.length;
                const dot = document.getElementById('sync-status-dot');
                if (dot) dot.classList.add('active');
                const countEl = document.getElementById('sync-count');
                if (countEl) countEl.textContent = done + '/' + chunks.length;
            }
            showToast("Added " + chunks.length + " chunk(s) to Vector DB.");
            overlay.remove();
            if (typeof refreshVectorCount === 'function') refreshVectorCount();
        } catch (err) {
            progressEl.textContent = 'Error: ' + (err.message || err);
            showToast("Error: " + (err.message || err));
        }
        doBtn.disabled = false;
    });
}

function refreshVectorCount() {
    if (typeof VectorDB === 'undefined') return;
    VectorDB.getCount().then(n => {
        const countEl = document.getElementById('sync-count');
        if (countEl) countEl.textContent = n + ' chunks';
        const percentEl = document.getElementById('sync-percent');
        if (percentEl) percentEl.textContent = (n > 0 ? 'Ready' : '0%');
        const dbCountEl = document.getElementById('vector-db-count');
        if (dbCountEl) dbCountEl.textContent = n;
    }).catch(() => {});
}

document.addEventListener('DOMContentLoaded', () => {
    const currentPath = window.location.pathname.split('/').pop();
    const menuItems = document.querySelectorAll('.menu-item');

    menuItems.forEach(item => {
        const href = item.getAttribute('href');
        if (href && (href === currentPath || (currentPath === '' && href === 'admin_dashboard.html'))) {
            item.classList.add('active');
            item.style.background = 'rgba(255,255,255,0.05)';
        } else {
            item.classList.remove('active');
            if (item.classList.contains('menu-item')) item.style.background = '';
        }
    });

    const startSyncBtn = document.getElementById('start-sync-btn');
    if (startSyncBtn) {
        startSyncBtn.addEventListener('click', () => {
            if (typeof VectorDB !== 'undefined') showVectorSyncModal();
            else showToast("Vector DB not loaded. Refresh the page.");
        });
    }
    const addChunkBtn = document.getElementById('add-vector-chunk-btn');
    if (addChunkBtn) {
        addChunkBtn.addEventListener('click', async () => {
            const apiKey = localStorage.getItem('GEMINI_API_KEY');
            if (!apiKey) { showToast("Save Gemini API Key in Settings first."); return; }
            const titleEl = document.getElementById('vector-chunk-title');
            const textEl = document.getElementById('vector-chunk-text');
            const title = (titleEl && titleEl.value.trim()) || 'Untitled';
            const text = (textEl && textEl.value.trim()) || '';
            if (!text) { showToast("Enter some content."); return; }
            addChunkBtn.disabled = true;
            addChunkBtn.textContent = 'Adding...';
            try {
                await VectorDB.addChunk(title, text, apiKey);
                showToast("Added to Vector DB.");
                if (textEl) textEl.value = '';
                if (titleEl) titleEl.value = '';
                refreshVectorCount();
            } catch (e) {
                showToast("Error: " + (e.message || e));
            }
            addChunkBtn.disabled = false;
            addChunkBtn.textContent = 'Add to Vector DB';
        });
    }
    refreshVectorCount();

    console.log('Admin Utils Loaded');
    if (typeof DB !== 'undefined') console.log('DB Service: Ready');
    if (typeof AI !== 'undefined') console.log('AI Service: Ready');
});
