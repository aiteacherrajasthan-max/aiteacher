/**
 * Avatar Manager - AI Teacher Rajasthan
 * Primary: Code-only SVG teacher avatar (real teacher feel, no API).
 * Optional: Video/Ready Player Me/D-ID overlay when configured.
 */

const AvatarManager = {
    videoElement: null,
    iframeElement: null,
    visualizerElement: null,
    teacherLayerElement: null, // SVG teacher avatar (always visible by default)
    isSpeaking: false,
    isInitialized: false,
    avatarMode: 'teacher', // 'teacher' (SVG), 'video', 'rpm', or 'did'

    config: {
        readyPlayerMeUrl: 'https://models.readyplayer.me/64bfa15f0e72c63d7c3934a6.glb',
        dIdApiKey: localStorage.getItem('DID_API_KEY') || '',
        idleVideo: 'https://storage.coverr.co/videos/6Yo0lkYlwltYo01QQ00I01h6qcvX3E7500RN/preview?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9',
        talkingVideo: 'https://storage.coverr.co/videos/BUawxu5lq018VkD5pBTJvHKOUOQNb7W2/preview?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9',
        voiceLang: 'hi-IN',
        voiceRate: 0.95,
        voicePitch: 1.0,
        voiceVolume: 1.0
    },

    async init(videoElemId) {
        console.log('🎭 Initializing AI Teacher Rajasthan Avatar...');

        this.videoElement = document.getElementById(videoElemId);
        this.iframeElement = document.getElementById('avatar-iframe');
        this.visualizerElement = document.getElementById('audio-visualizer');
        this.teacherLayerElement = document.getElementById('avatar-teacher-svg');

        // Prefer code-only teacher avatar (no external API)
        this.avatarMode = await this.detectBestAvatarMode();
        console.log(`✅ Avatar Mode: ${this.avatarMode}`);

        await this.loadAvatar();

        // No START button — audio unlock on first message send (user gesture)
        const teacherInfo = document.getElementById('teacher-info');
        const statusBadge = document.getElementById('status-badge');
        if (teacherInfo) teacherInfo.style.display = 'block';
        if (statusBadge) { statusBadge.style.display = 'flex'; statusBadge.style.alignItems = 'center'; }
        this.updateStatus("🟢 Ready", "#00ff88");
    },

    // Call on first Send click — unlocks browser audio so TTS works (nhi suna rha hai fix)
    async unlockAudioAndInit() {
        if (this.isInitialized) return;
        console.log('🔊 Unlocking audio (first message)...');

        // Unlock: browsers need real speech from user gesture; speak short word and wait
        const voices = window.speechSynthesis.getVoices();
        const utterance = new SpeechSynthesisUtterance("Ok");
        utterance.volume = 0.15; // Low — browser needs to actually play to unlock
        utterance.rate = 3;     // Fast (bohot tez, barely noticeable)
        if (voices.length > 0) {
            const en = voices.find(v => v.lang.startsWith('en')) || voices[0];
            if (en) utterance.voice = en;
        }

        await new Promise((resolve) => {
            utterance.onend = resolve;
            utterance.onerror = resolve;
            window.speechSynthesis.speak(utterance);
            setTimeout(resolve, 500); // Fallback
        });

        this.isInitialized = true;
        this.startAvatar();
        this.updateStatus("🟢 ONLINE • Teaching", "#00ff88");
        console.log('✅ Audio unlocked, TTS ready');
    },

    async detectBestAvatarMode() {
        if (this.config.dIdApiKey && this.config.dIdApiKey.length > 10) return 'did';
        // Default: code-only teacher SVG (no API, real teacher feel - student ko real teacher lage)
        return 'teacher';
    },

    async loadAvatar() {
        // Teacher SVG layer is always in DOM; show it by default
        if (this.teacherLayerElement) {
            this.teacherLayerElement.style.display = 'flex';
            this.teacherLayerElement.classList.remove('talking');
        }
        if (this.avatarMode === 'video' && this.videoElement) {
            this.videoElement.src = this.config.idleVideo;
            this.videoElement.loop = true;
            this.videoElement.muted = true;
            this.videoElement.style.display = 'block';
            try { await this.videoElement.play(); } catch (e) { console.log('Video autoplay waiting for user'); }
        } else if (this.avatarMode === 'rpm' && this.iframeElement) {
            this.iframeElement.src = `https://demo.readyplayer.me/avatar?frameApi&url=${encodeURIComponent(this.config.readyPlayerMeUrl)}`;
            this.iframeElement.style.display = 'block';
            if (this.teacherLayerElement) this.teacherLayerElement.style.display = 'none';
        } else if (this.avatarMode === 'did' && this.videoElement) {
            this.videoElement.style.display = 'block';
        }
        // teacher mode: only SVG, no video/iframe
    },

    async startAvatar() {
        if (this.avatarMode === 'teacher' && this.teacherLayerElement) {
            this.teacherLayerElement.style.display = 'flex';
            this.setVideoState('idle');
        }
        if (this.avatarMode === 'video' && this.videoElement) {
            this.videoElement.muted = false;
            this.setVideoState('idle');
        }
    },

    setVideoState(state) {
        // Sync teacher SVG avatar (talking animation)
        if (this.teacherLayerElement) {
            if (state === 'talking') {
                this.teacherLayerElement.classList.add('talking');
            } else {
                this.teacherLayerElement.classList.remove('talking');
            }
        }
        if (this.visualizerElement) {
            this.visualizerElement.style.display = state === 'talking' ? 'flex' : 'none';
        }
        // Optional video layer
        if (this.videoElement && this.avatarMode === 'video') {
            if (state === 'talking') {
                this.videoElement.style.filter = "brightness(1.15) saturate(1.2)";
                this.videoElement.style.transform = "scale(1.02)";
            } else {
                this.videoElement.style.filter = "brightness(1.0) saturate(1.0)";
                this.videoElement.style.transform = "scale(1.0)";
            }
        }
    },

    updateStatus(text, color) {
        const badge = document.getElementById('status-badge');
        const dot = badge?.querySelector('.status-dot');

        if (badge) {
            badge.style.display = 'flex';
            badge.style.alignItems = 'center';
            badge.innerHTML = `<span class="status-dot" style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: ${color}; margin-right: 6px; animation: pulse 2s infinite;"></span>${text}`;
            badge.style.color = color;
            badge.style.borderColor = color;
        }
    },

    async speak(text) {
        if (this.isSpeaking) {
            console.log('⏸️ Cancelling previous speech');
            window.speechSynthesis.cancel();
        }

        // Clean text for speech: Remove emojis, Markdown, special chars
        // Keeps Hindi/English text, numbers, and basic punctuation
        const speechText = text
            .replace(/[\u{1F600}-\u{1F6FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F1E0}-\u{1F1FF}]/gu, '') // Remove Emojis
            .replace(/[*#_`~>\-]/g, '') // Remove Markdown & bullets
            .replace(/[0-9]️⃣/g, '') // Remove keycap digits (1️⃣)
            .replace(/---/g, '') // Remove separators
            .replace(/\n/g, '. ') // Convert newlines to pauses
            .replace(/\s+/g, ' ') // Collapse spaces
            .trim();

        if (!speechText) {
            console.warn('⚠️ Empty text after cleaning, skipping speech');
            return;
        }

        // Chrome limit: Google voices stop at ~200 chars — split into chunks
        const CHUNK_LIMIT = 200; // Increased to handle Hindi better
        const chunks = this.splitForSpeech(speechText, CHUNK_LIMIT);
        console.log(`🗣️ Speaking (${speechText.length} chars, ${chunks.length} chunks): ${speechText.substring(0, 50)}...`);

        // Check if speech synthesis is available
        if (!('speechSynthesis' in window)) {
            console.error('❌ Speech Synthesis not supported in this browser');
            return;
        }

        // Speak chunks sequentially (Chrome limit fix)
        for (let i = 0; i < chunks.length; i++) {
            await this.speakWithWebSpeech(chunks[i]);
        }
    },

    // Split text for TTS (Chrome ~200 char limit per utterance)
    splitForSpeech(text, maxLen = 200) {
        if (!text || text.length <= maxLen) return text ? [text] : [];
        console.log(`Splitting text of length ${text.length} into chunks of ${maxLen}`);
        const chunks = [];
        const sentences = text.split(/[.!?।]+\s+/).map(s => s.trim()).filter(Boolean);
        let buf = '';
        for (const s of sentences) {
            const trial = buf ? buf + ' ' + s : s;
            if (trial.length <= maxLen) buf = trial;
            else {
                if (buf) chunks.push(buf);
                if (s.length <= maxLen) buf = s;
                else {
                    const words = s.split(/\s+/);
                    buf = '';
                    for (const w of words) {
                        if ((buf + ' ' + w).trim().length <= maxLen) buf = (buf + ' ' + w).trim();
                        else { if (buf) chunks.push(buf); buf = w; }
                    }
                }
            }
        }
        if (buf) chunks.push(buf);
        return chunks;
    },

    async speakWithWebSpeech(text) {
        return new Promise(async (resolve) => {
            // First, ensure voices are loaded
            let voices = window.speechSynthesis.getVoices();
            console.log(`🎵 Initial voices: ${voices.length}`);

            if (voices.length === 0) {
                console.log('⏳ Waiting for voices to load...');
                // Wait for voices to load (with timeout)
                voices = await new Promise((resolveVoices) => {
                    const checkVoices = () => {
                        const v = window.speechSynthesis.getVoices();
                        if (v.length > 0) {
                            resolveVoices(v);
                        }
                    };
                    window.speechSynthesis.addEventListener('voiceschanged', () => {
                        resolveVoices(window.speechSynthesis.getVoices());
                    }, { once: true });
                    // Also check immediately and after short delay (some browsers)
                    checkVoices();
                    setTimeout(checkVoices, 100);
                    setTimeout(checkVoices, 500);
                    // Fallback timeout
                    setTimeout(() => resolveVoices(window.speechSynthesis.getVoices()), 2000);
                });
            }

            console.log(`🎵 Voices ready: ${voices.length}`);

            // Now create and configure utterance
            const utterance = new SpeechSynthesisUtterance(text);
            this.setupUtterance(utterance, voices);
            let keepAlive = null;

            // Standard keep-alive to prevent garbage collection pause
            const startKeepAlive = () => {
                if (keepAlive) return;
                keepAlive = setInterval(() => {
                    if (window.speechSynthesis.paused) {
                        console.log('⚠️ Speech paused, resuming...');
                        window.speechSynthesis.resume();
                    }
                    if (!window.speechSynthesis.speaking && !window.speechSynthesis.pending) {
                        clearInterval(keepAlive);
                        keepAlive = null;
                    }
                }, 250);
            };

            // SAFETY TIMEOUT: Failure to start or end shouldn't block the queue
            const safetyTimeout = setTimeout(() => {
                if (this.isSpeaking) {
                    console.warn('⚠️ TTS chunk timed out (12s limit), forcing next chunk...');
                    window.speechSynthesis.cancel();
                    resolve();
                }
            }, 12000);

            utterance.onstart = () => {
                this.isSpeaking = true;
                this.setVideoState('talking');
                console.log('🎤 Started speaking');
                startKeepAlive();

                // Force check if paused immediately
                if (window.speechSynthesis.paused) window.speechSynthesis.resume();
            };

            utterance.onend = () => {
                clearTimeout(safetyTimeout);
                this.isSpeaking = false;
                this.setVideoState('idle');
                console.log('✅ Finished speaking chunk');
                if (keepAlive) {
                    clearInterval(keepAlive);
                    keepAlive = null;
                }
                resolve();
            };

            utterance.onerror = (error) => {
                clearTimeout(safetyTimeout);
                console.error('❌ Speech error:', error);
                console.error('Error details:', { type: error.error, message: error.message });
                this.isSpeaking = false;
                this.setVideoState('idle');
                if (keepAlive) {
                    clearInterval(keepAlive);
                    keepAlive = null;
                }
                resolve();
            };

            // Cancel any ongoing speech first
            if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
                window.speechSynthesis.cancel();
            }

            console.log('📢 Calling speechSynthesis.speak()...');
            window.speechSynthesis.speak(utterance);

            // Chrome bug fix: resume if paused
            setTimeout(() => {
                if (window.speechSynthesis.paused) {
                    console.log('⚠️ Speech paused, resuming...');
                    window.speechSynthesis.resume();
                }
            }, 100);
            // Ensure keepAlive starts even if onstart doesn't fire
            setTimeout(startKeepAlive, 200);
        });
    },

    setupUtterance(utterance, voices) {
        // Priority: Hindi (India) > English (India) > Any Hindi > Any English > Default
        const hindiInVoice = voices.find(v => v.lang === 'hi-IN');
        const englishInVoice = voices.find(v => v.lang === 'en-IN');
        const anyHindiVoice = voices.find(v => v.lang.startsWith('hi'));
        const anyEnglishVoice = voices.find(v => v.lang.startsWith('en'));
        const selectedVoice = hindiInVoice || englishInVoice || anyHindiVoice || anyEnglishVoice || voices[0];

        // Only set voice if we have a valid one (null voice = silent on some browsers)
        if (selectedVoice) {
            utterance.voice = selectedVoice;
            console.log(`🎵 Using voice: ${utterance.voice.name} (${utterance.voice.lang})`);
        } else {
            console.warn('⚠️ No voice found, using browser default');
        }

        utterance.rate = this.config.voiceRate;
        utterance.pitch = this.config.voicePitch;
        utterance.volume = 1.0; // Full volume — ensure not muted
    },

    // D-ID Integration (Optional - requires API key)
    async speakWithDID(text) {
        if (!this.config.dIdApiKey) {
            console.warn('D-ID API key not configured');
            return this.speakWithWebSpeech(text);
        }

        try {
            // D-ID API call would go here
            // For now, fallback to Web Speech
            return this.speakWithWebSpeech(text);
        } catch (error) {
            console.error('D-ID error:', error);
            return this.speakWithWebSpeech(text);
        }
    },

    // Stop speaking
    stop() {
        if (this.isSpeaking) {
            window.speechSynthesis.cancel();
            this.isSpeaking = false;
            this.setVideoState('idle');
        }
    }
};

// Expose globally so other scripts can call it
window.AvatarManager = AvatarManager;

// Auto-initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('📚 AI Teacher Platform Loading...');

    // Pre-load voices
    if ('speechSynthesis' in window) {
        window.speechSynthesis.getVoices();

        // Some browsers need voiceschanged event
        window.speechSynthesis.addEventListener('voiceschanged', () => {
            console.log('🎵 Voices loaded:', window.speechSynthesis.getVoices().length);
        });
    }

    // Initialize avatar manager
    AvatarManager.init('avatar-video');

    console.log('✅ AI Teacher Platform Ready!');
});
