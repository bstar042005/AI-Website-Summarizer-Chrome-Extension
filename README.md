# AI Website Summarizer Chrome Extension

## Overview

AI Website Summarizer is a Chrome Extension that extracts the content of any webpage and generates a concise summary using the Groq API and Llama language models.

The extension helps users quickly understand lengthy articles, blogs, documentation pages, and other web content without reading the entire page.

---

## Features

* Extracts text from any webpage
* Generates AI-powered summaries
* Clean and simple user interface
* Fast summarization using Groq API
* Works on articles, blogs, news websites, and documentation pages
* Displays summaries directly inside the extension popup

---

## Tech Stack

### Frontend

* HTML
* CSS
* JavaScript

### Chrome Extension APIs

* Tabs API
* ActiveTab Permission
* Content Scripts
* Runtime Messaging

### AI Model

* Groq API
* Llama 3.3 70B Versatile

---

## Project Structure

```bash
AI-WEBSITE-SUMMARIZER/
│
├── manifest.json
├── index.html
├── index.js
├── style.css
└── content.js
```

---

## How It Works

1. User opens any webpage.
2. Clicks the extension icon.
3. Presses the "Summarize Page" button.
4. Content script extracts webpage text.
5. Extracted content is sent to the Groq API.
6. Llama model generates a summary.
7. Summary is displayed in the extension popup.

---

## Installation

### Clone the Repository

```bash
git clone https://github.com/your-username/AI-Website-Summarizer.git
```

### Add Your Groq API Key

Open:

```javascript
index.js
```

Replace:

```javascript
const apiKey = "YOUR_GROQ_API_KEY";
```

with your actual Groq API key.

---

### Load Extension in Chrome

1. Open Chrome.
2. Navigate to:

```text
chrome://extensions
```

3. Enable Developer Mode.
4. Click "Load unpacked".
5. Select the project folder.
6. The extension is now ready to use.

---

## Permissions Used

| Permission       | Purpose                             |
| ---------------- | ----------------------------------- |
| activeTab        | Access current webpage              |
| tabs             | Get active tab information          |
| host_permissions | Access webpage content and Groq API |

---

## Example Workflow

```text
Webpage
   ↓
Content Script
   ↓
Extract Text
   ↓
Groq API
   ↓
Llama Model
   ↓
Generated Summary
   ↓
Extension Popup
```

---

## Future Improvements

* Copy Summary Button
* Download Summary as PDF
* Dark Mode
* Multi-language Summaries
* Key Points Extraction
* Sentiment Analysis
* YouTube Video Summarization
* Custom Summary Length (Short/Medium/Detailed)

---

## Learning Outcomes

This project demonstrates:

* Chrome Extension Development
* JavaScript Async Programming
* API Integration
* DOM Manipulation
* Browser Messaging
* Prompt Engineering
* Generative AI Applications
