
async function sendMessage() {
    const input = document.getElementById("userInput");
    const text = input.value.trim();
    if (!text) return;

    // Add user message
    addMsg(text, "user");

    // Filter forbidden content
    if (isForbidden(text)) {
        addMsg("🚫 LORD: لا يمكنني التعامل مع هذا النوع من المحتوى.", "bot");
        input.value = "";
        return;
    }

    input.value = "";

    // Call AI
    addMsg("...جارٍ التفكير 👑", "bot", true);
    const loadingMsg = document.querySelector(".loading");

    try {
        const reply = await callAI(text);
        loadingMsg.remove();
        addMsg(reply, "bot");
    } catch {
        loadingMsg.remove();
        addMsg("⚠️ حدث خطأ أثناء الاتصال بالذكاء الاصطناعي.", "bot");
    }
}

function addMsg(text, sender, loading=false) {
    const box = document.getElementById("chatBox");
    const div = document.createElement("div");
    div.className = "msg " + sender + (loading ? " loading" : "");
    div.textContent = text;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
}

function isForbidden(text) {
    const banned = ["جنس", "اباح", "مخدر"];
    return banned.some(b => text.includes(b));
}

// Replace this with your actual API key
const API_KEY = "ضع_المفتاح_هنا";

async function callAI(userText) {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + API_KEY
        },
        body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [
                { role: "system", content: "أنت LORD مساعد ذكي محترم وآمن." },
                { role: "user", content: userText }
            ]
        })
    });

    const data = await res.json();
    return data.choices?.[0]?.message?.content || "لم أفهم، كرر رسالتك.";
}
