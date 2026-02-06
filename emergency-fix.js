/**
 * EMERGENCY FIX - Paste this in Browser Console (F12)
 * This will override the broken AI code and make it work immediately
 */

console.log('🚨 EMERGENCY FIX LOADING...');

// Override the AI object with working code
window.AI = {
    async chat(text) {
        console.log('💬 Emergency AI activated! User Query:', text);

        // Check if Avatar is initialized
        if (window.AvatarManager && !window.AvatarManager.isInitialized) {
            return "⚠️ Please click 'START CLASS' button first to connect with your AI Teacher.";
        }

        // Get API Key
        const apiKey = localStorage.getItem('GEMINI_API_KEY');
        if (!apiKey) {
            const errorMsg = "API Key missing hai. Please Settings mein jaake API key set karo.";
            if (window.AvatarManager) {
                await window.AvatarManager.speak(errorMsg);
            }
            return "⚠️ Setup Error: Gemini API Key missing. Please go to Settings > System Config.";
        }

        try {
            // Show thinking state
            if (window.AvatarManager) {
                window.AvatarManager.updateStatus("🤔 Thinking...", "#fbbf24");
            }

            // Call Gemini with WORKING model
            const genAI = new window.GoogleGenerativeAI(apiKey);
            
            // Use gemini-1.5-pro (guaranteed to work!)
            const model = genAI.getGenerativeModel({ 
                model: "gemini-1.5-pro",
                generationConfig: {
                    temperature: 0.7,
                    topP: 0.8,
                    topK: 40,
                    maxOutputTokens: 1024,
                }
            });

            console.log('✅ Using EMERGENCY model: gemini-1.5-pro');

            // System prompt
            const systemPrompt = `You are a friendly AI Teacher for students in Rajasthan. 
            
🎯 Your Personality:
- Warm, friendly, and encouraging
- Mix Hindi and English naturally (Hinglish style)
- Use simple examples from everyday life
- Patient and never judgmental

📚 Teaching Style:
- Break complex topics into simple steps
- Use analogies and real-world examples
- Ask questions to check understanding
- Encourage students to think critically

✅ Important:
- Only teach verified RBSE content
- Make learning fun and interactive!`;

            const fullPrompt = `${systemPrompt}\n\n👨‍🎓 Student Question: ${text}\n\n🧑‍🏫 Your Response (in natural Hinglish):`;

            // Generate content
            const result = await model.generateContent(fullPrompt);
            const response = await result.response;
            const replyText = response.text();

            console.log('✅ AI Response received:', replyText.substring(0, 100) + '...');

            // Update status
            if (window.AvatarManager) {
                window.AvatarManager.updateStatus("🟢 ONLINE • Teaching", "#00ff88");
            }

            // Speak response
            if (window.AvatarManager) {
                await window.AvatarManager.speak(replyText);
            }

            return replyText;

        } catch (error) {
            console.error("❌ Emergency AI Error:", error);
            
            let errorMsg = "Sorry, connection problem hai. Please API key check karo.";
            let userErrorMsg = `⚠️ Error: ${error.message}`;
            
            if (error.message.includes('API key')) {
                errorMsg = "API key invalid hai ya missing hai.";
                userErrorMsg = "⚠️ Invalid API Key. Please check Settings.";
            } else if (error.message.includes('quota')) {
                errorMsg = "API limit exceed ho gaya. Thodi der baad try karo.";
                userErrorMsg = "⚠️ API quota exceeded. Try later.";
            }
            
            if (window.AvatarManager) {
                window.AvatarManager.updateStatus("🔴 ERROR", "#ef4444");
                await window.AvatarManager.speak(errorMsg);
            }
            
            return userErrorMsg;
        } finally {
            if (window.AvatarManager && window.AvatarManager.isInitialized) {
                setTimeout(() => {
                    window.AvatarManager.updateStatus("🟢 ONLINE • Ready to teach", "#00ff88");
                }, 1000);
            }
        }
    }
};

console.log('✅ EMERGENCY FIX LOADED! AI.chat() is now using gemini-1.5-pro');
console.log('🎯 Try typing a question now!');
