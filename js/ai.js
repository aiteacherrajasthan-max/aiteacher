/**
 * AI Logic for the Platform (Serverless Version)
 * Uses Google Generative AI REST API directly
 * MATCHES CONFIGURATION OF WORKING PROJECT (72.60.201.67)
 */

const AI = {
    async chat(text) {
        console.log('💬 User Query:', text);

        // 1. First message = user gesture → unlock audio so AI Teacher sunai de (nhi suna rha hai fix)
        if (window.AvatarManager && !window.AvatarManager.isInitialized) {
            await window.AvatarManager.unlockAudioAndInit();
        }

        // 2. Get API Key (from localStorage or ENV)
        const apiKey = window.getApiKey ? window.getApiKey() : localStorage.getItem('GEMINI_API_KEY');
        if (!apiKey) {
            const errorMsg = "API Key missing hai. Please Settings mein jaake API key set karo.";
            if (window.AvatarManager) {
                await window.AvatarManager.speak(errorMsg);
            }
            return "⚠️ Setup Error: Gemini API Key missing. Please go to Settings > System Config.";
        }

        console.log('✅ Using API key:', apiKey.substring(0, 10) + '...');

        try {
            // 3. Show thinking state
            if (window.AvatarManager) {
                window.AvatarManager.updateStatus("🤔 Thinking...", "#fbbf24");
            }

            // 4. (REMOVED) RAG Context - Matches working project logic
            // The working project does NOT use VectorDB in the chat() loop, 
            // relying instead on the model's training for general knowledge.
            let contextText = '';

            // 5. Dimag = Gemini only. Jo text Gemini dega, wahi AI Teacher TTS se bol ke sunayega (koi extra button nahi).
            const models = [
                // Use stable models only to avoid 404 spam
                { id: 'gemini-2.0-flash', version: 'v1beta' },
                { id: 'gemini-flash-latest', version: 'v1beta' },
                { id: 'gemini-1.5-flash', version: 'v1beta' } // Fallback
            ];

            // AI Teacher Rajasthan - ROLE & IDENTITY (Live Class feel, real teacher)
            const fullPrompt = `ROLE & IDENTITY: You are "AI Teacher Rajasthan", a hyper-realistic, professional, and friendly human teacher. You teach for RPSC, REET, Patwar, Police, UPSC, and all Competitive Exams.

            User asked about: "${text}"

            INSTRUCTIONS:
            Whenever I write a TOPIC name, you must STRICTLY follow these steps below. 
            Write in **PURE & SIMPLE HINDI** (Devanagari). 
            Response must be **LONG, DETAILED, and COMPREHENSIVE**. Do not summarize. Explain every point fully.

            --- START ANSWER FORMAT ---

            1️⃣ **BASIC IDENTITY (मूल पहचान)**
            - **Detail:** Explain Who, What, When, Where, Why, How.
            - **Timeline:** Birth/Death or Establishment/End.
            - **Context:** Place, Time, Related Figures.
            *Write at least 5-6 lines here.*

            2️⃣ **HISTORICAL / CONCEPTUAL BACKGROUND (पृष्ठभूमि)**
            - **Story:** Tell the complete backstory in simple language.
            - **Cause & Effect:** Why did this happen? What was the result?
            - **Evolution:** What was before? What came after?
            *Explain this like a story.*

            3️⃣ **ALL IMPORTANT FACTS & EVENTS (महत्वपूर्ण तथ्य)**
            - List ALL Dates, Locations, Key Figures.
            - Details of Battles, Treaties, Decisions, Policies.
            - *Tip:* Use bullet points but explain each point in detail. Do not skip any fact.

            4️⃣ **EXAM POINT OF VIEW (परीक्षा विशेलेषण)**
            - **Potential Questions:** What exact questions can be asked?
            - **Tricky MCQs:** How questions are twisted.
            - **Assertion-Reasoning:** Logic based traps.

            5️⃣ **PYQ PATTERN (पिछले वर्षों के प्रश्न)**
            - **Past Trends:** How was this asked in previous years?
            - **Future Trends:** What deeper question can be asked next time?

            6️⃣ **CONFUSION CLEAR (गलतफहमियाँ)**
            - **Myths vs Reality:** Common student mistakes.
            - **Half-Truths:** Clarify nuances.

            7️⃣ **MEMORY TRICKS / SHORT NOTES (याद रखने के तरीके)**
            - **Mnemonics:** Smart tricks to remember dates/names.
            - **Keywords:** High yield words.

            8️⃣ **COMPLETE CHECKLIST (चेकलिस्ट)**
            - "अगर आपने ये पढ़ लिया, तो सवाल बाहर नहीं जाएगा।"
            - Ensure topic coverage is 100%.

            --- END ANSWER FORMAT ---

            ⚠️ RULES:
            - **NO SHORTCUTS.** Write detailed explanations for every point.
            - **Exam-Oriented:** Focus on scoring high marks (Top Rank).
            - **Language:** Simple Hindi that a beginner can understand but deep enough for a topper.
            - **Coverage:** 100% of the topic must be covered. No fact should be left out.`;

            let replyText = null;
            let lastError = null;

            console.log('🔄 Starting multi-model attempt sequence...');

            for (const model of models) {
                try {
                    const apiUrl = `https://generativelanguage.googleapis.com/${model.version}/models/${model.id}:generateContent?key=${apiKey}`;
                    console.log(`Trying model: ${model.id}...`);

                    const response = await fetch(apiUrl, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            contents: [{
                                parts: [{
                                    text: fullPrompt
                                }]
                            }]
                        })
                    });

                    if (!response.ok) {
                        const errorData = await response.json().catch(() => ({}));
                        throw new Error(`${response.status} - ${errorData.error?.message || response.statusText}`);
                    }

                    const data = await response.json();
                    replyText = data.candidates?.[0]?.content?.parts?.[0]?.text;

                    if (replyText) {
                        console.log(`✅ SUCCESS with model: ${model.id}`);
                        break; // Success!
                    }

                } catch (e) {
                    console.warn(`❌ Model ${model.id} failed:`, e.message);
                    lastError = e;
                    continue;
                }
            }

            if (!replyText) {
                console.error("All models failed. Last error:", lastError);
                throw lastError || new Error('All models failed to respond. Please check internet and API key.');
            }

            // 6. Update status to online
            if (window.AvatarManager) {
                window.AvatarManager.updateStatus("🟢 ONLINE • Teaching", "#00ff88");
            }

            // 7. Jo Gemini text de, wahi AI Teacher bol ke batata hai — koi alag button nahi, sirf yehi flow
            if (window.AvatarManager) {
                await window.AvatarManager.speak(replyText);
            }

            return replyText;

        } catch (error) {
            console.error("❌ AI Error:", error);

            let errorMsg = "Sorry, mere connection mein kuch problem hai. API key check karo.";
            let userErrorMsg = `⚠️ Error: ${error.message}`;

            // Provide specific error messages
            if (error.message.includes('API key') || error.message.includes('API_KEY')) {
                errorMsg = "API key invalid hai. Settings mein sahi key daalo.";
                userErrorMsg = "⚠️ Invalid API Key. Please check your Gemini API key in Settings.\n\n🔑 Get key from: https://aistudio.google.com/app/apikey";
            } else if (error.message.includes('quota') || error.message.includes('limit')) {
                errorMsg = "API limit exceed ho gaya. 24 hours baad try karo ya paid plan lo.";
                userErrorMsg = "⚠️ API quota exceeded. Please try again later or upgrade your plan.\n\n💡 Check usage: https://aistudio.google.com/";
            } else if (error.message.includes('SAFETY')) {
                errorMsg = "Question mein kuch inappropriate content hai. Please rephrase karo.";
                userErrorMsg = "⚠️ Content blocked by safety filters. Please rephrase your question.";
            } else {
                errorMsg = "Kuch technical problem aa gayi. Internet check karo aur retry karo.";
                userErrorMsg = `⚠️ Technical Error: [${error.name}]: ${error.message}\n\n💡 Solutions:\n1. Check internet connection\n2. Verify API key in Settings\n3. Try refreshing page (Ctrl + Shift + R)\n4. Visit: https://ai.google.dev/gemini-api/docs`;
            }

            if (window.AvatarManager) {
                window.AvatarManager.updateStatus("🔴 ERROR", "#ef4444");
                await window.AvatarManager.speak(errorMsg);
            }

            return userErrorMsg;
        } finally {
            // Reset status after speaking
            if (window.AvatarManager && window.AvatarManager.isInitialized) {
                setTimeout(() => {
                    window.AvatarManager.updateStatus("🟢 ONLINE • Ready to teach", "#00ff88");
                }, 1000);
            }
        }
    },

    async generateCourseStructure(courseName) {
        // Basic Client-side generation (Mock for now to save tokens)
        await new Promise(r => setTimeout(r, 1500));
        return [
            { title: "Introduction to " + courseName, duration: "10 mins" },
            { title: "History and Basics of " + courseName, duration: "25 mins" },
            { title: "Key Concepts and Theories", duration: "40 mins" },
            { title: "Advanced Topics in " + courseName, duration: "35 mins" },
            { title: "Final Assessment", duration: "15 mins" }
        ];
    },

    // --- Mock Data ---
    getMockSyllabus() {
        return {
            topics: [
                { id: 1, title: 'Introduction to Rajasthan History', completed: true },
                { id: 2, title: 'Geography of Rajasthan', completed: false },
                { id: 3, title: 'Art and Culture', completed: false }
            ]
        };
    }
};

console.log('✅ AI Module Loaded - Multi-Model Fallback Enabled (Gemini 2.0)');
