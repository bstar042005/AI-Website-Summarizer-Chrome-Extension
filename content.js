chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

    if (request.action === "extractText") {

        const pageText =
            document.querySelector("article")?.innerText ||
            document.querySelector("main")?.innerText ||
            document.body.innerText;

        sendResponse({
            text: pageText
                .replace(/\s+/g, " ")
                .trim()
                .slice(0, 10000)
        });
    }
});