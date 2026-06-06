const button = document.getElementById("summarizeBtn");
const output = document.getElementById("output");

button.addEventListener("click", async () => {
    output.innerText = "Generating summary...";

    try {
        const [tab] = await chrome.tabs.query({
            active: true,
            currentWindow: true
        });

        chrome.tabs.sendMessage(
            tab.id,
            { action: "extractText" },

            async (response) => {

                if (chrome.runtime.lastError) {
                    output.innerText =
                        "Cannot access this page.\n\nTry opening a normal website.";
                    return;
                }

                if (!response || !response.text) {
                    output.innerText =
                        "Could not extract webpage text.";
                    return;
                }

                const pageText = response.text;

                const summary = await summarize(pageText);

                output.innerText = summary;
            }
        );

    } catch (error) {
        console.error(error);
        output.innerText = "Error: " + error.message;
    }
});

async function summarize(text) {

    const apiKey = "";

    try {

        const response = await fetch(
            "https://api.groq.com/openai/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${apiKey}`
                },
                body: JSON.stringify({
                    model: "llama-3.3-70b-versatile",
                    messages: [
                        {
                            role: "system",
                            content:
                                "You are a professional website summarizer. Create concise bullet-point summaries."
                        },
                        {
                            role: "user",
                            content:
                                `Summarize the following webpage in 5-10 clear bullet points:\n\n${text.slice(0, 10000)}`
                        }
                    ],
                    temperature: 0.3,
                    max_tokens: 500
                })
            }
        );

        const data = await response.json();

        console.log("Groq Response:", data);

        if (!response.ok) {
            return `API Error: ${data.error?.message || "Unknown error"}`;
        }

        return data.choices[0].message.content;

    } catch (error) {

        console.error(error);

        return "Error: " + error.message;
    }
}