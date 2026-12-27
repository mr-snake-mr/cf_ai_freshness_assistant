# cf_ai_freshness_assistant

<p align="center">
  <a href="https://cf-ai-freshness-assistant.nagaadarsh354.workers.dev"><img src="https://img.shields.io/badge/LIVE_DEMO-OPEN_THE_APP-00E676?style=for-the-badge&amp;labelColor=043C2A&amp;logo=googlechrome&amp;logoColor=white" alt="Open the live live_demo" height="46"></a>
</p>

<h3 align="center"><a href="https://cf-ai-freshness-assistant.nagaadarsh354.workers.dev">&#9654; Live demo: cf-ai-freshness-assistant.nagaadarsh354.workers.dev</a></h3>


> 🍎 AI-powered food freshness analyzer built on Cloudflare Workers AI

## 🌐 Live Demo

🔗 https://cf-ai-freshness-assistant.nagaadarsh354.workers.dev

---

## 📋 Project Overview

FreshAI analyzes food images to determine freshness, shelf life, storage tips, and recipe suggestions using AI vision and language models.

---

## ✨ Features

* 📸 Drag & Drop image upload
* 🔍 AI Vision Analysis using LLaVA
* 📊 Freshness Score (0–100%)
* ⏰ Shelf Life Prediction
* 💡 Storage Tips
* 🍳 Recipe Suggestions
* 💬 Follow-up Chat (nutrition, recipes, storage)

---

## 🏗️ Architecture

User Browser
↓
Cloudflare Workers (Edge)
├── LLaVA Vision Model (Image Analysis)
├── Llama 3.3 70B (Text Generation)
└── KV Namespace (Conversation Memory)

---

## ✅ Cloudflare Requirements

| Requirement | Implementation                                               |
| ----------- | ------------------------------------------------------------ |
| LLM         | ✅ Llama 3.3 70B (`@cf/meta/llama-3.3-70b-instruct-fp8-fast`) |
| Workflow    | ✅ Workers orchestrating vision + LLM                         |
| Input       | ✅ Image upload + Chat                                        |
| Memory      | ✅ KV Namespace                                               |

### Bonus

* 🖼️ Vision AI (LLaVA 1.5)
* 📱 Responsive UI
* 🎨 Modern design

---

## 🚀 Getting Started

### Prerequisites

* Node.js 18+
* Cloudflare account
* Wrangler CLI

---

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/cf_ai_freshness_assistant.git
cd cf_ai_freshness_assistant

npm install

npx wrangler login

npx wrangler kv namespace create "CONVERSATIONS"

# Add KV ID to wrangler.toml

npm run dev

npm run deploy
```

---

## 🧪 Usage

1. Upload Image (drag & drop)
2. View Freshness Analysis
3. Ask questions in chat

### Example Questions

* What's the nutrition value?
* How should I store this?
* What recipes can I make?
* Is it safe to eat?

---

## 📁 Project Structure

```
cf_ai_freshness_assistant/
├── src/
│   └── index.ts
├── wrangler.toml
├── package.json
├── README.md
└── PROMPTS.md
```

---

## 🛠️ Tech Stack

* Runtime: Cloudflare Workers
* AI Models:

  * LLaVA 1.5 (Vision)
  * Llama 3.3 70B (Text)
* Storage: Cloudflare KV
* Frontend: HTML/CSS/JS

---

## 📊 API Endpoints

| Endpoint     | Method | Description   |
| ------------ | ------ | ------------- |
| /            | GET    | Frontend      |
| /api/analyze | POST   | Analyze image |
| /api/chat    | POST   | Chat          |

---

## 🔮 Future Improvements

* Time-based freshness tracking
* R2 storage integration
* Analytics dashboard
* More natural LLM responses

---

## 📄 License

MIT

---

## 👤 Author

Nagaadarsh
GitHub: @nagaadarsh354

Built with ☁️ Cloudflare Workers AI
