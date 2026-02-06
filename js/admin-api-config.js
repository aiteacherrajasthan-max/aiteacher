const GEMINI_STORAGE_KEY = 'GEMINI_API_KEY';

document.addEventListener('DOMContentLoaded', () => {
    const saveBtn = document.getElementById('save-api-config-btn');
    const geminiInput = document.getElementById('gemini-key-input');

    // Show hint if key already saved (we don't show the actual key for security)
    if (geminiInput && localStorage.getItem(GEMINI_STORAGE_KEY)) {
        geminiInput.placeholder = 'Key already saved — enter new key to replace';
    }

    if (saveBtn) {
        saveBtn.addEventListener('click', () => {
            const geminiKey = geminiInput.value.trim();

            if (!geminiKey) {
                if (typeof showToast === 'function') showToast("Gemini API Key is required.");
                else alert("Gemini API Key is required for the Brain to work.");
                return;
            }

            saveBtn.innerText = "Saving...";
            saveBtn.disabled = true;

            try {
                localStorage.setItem(GEMINI_STORAGE_KEY, geminiKey);
                if (typeof showToast === 'function') showToast("Gemini API Key saved. Chat will use it now.");
                saveBtn.innerText = "Saved!";
                geminiInput.value = '';
                geminiInput.placeholder = 'Key saved — enter new key to replace';
                setTimeout(() => {
                    saveBtn.innerText = "Save Configuration";
                    saveBtn.disabled = false;
                }, 2000);
            } catch (err) {
                console.error(err);
                if (typeof showToast === 'function') showToast("Failed to save: " + err.message);
                else alert("Failed to save: " + err.message);
                saveBtn.innerText = "Save Configuration";
                saveBtn.disabled = false;
            }
        });
    }
});
