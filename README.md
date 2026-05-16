# 🐛 BugSentinel – AI Bug Fix Assistant

An AI-powered bug detection and auto-fix tool built with **FastAPI** + **GPT-4** + **React**.  
Paste buggy code, get a detailed explanation of what's wrong, and receive corrected code instantly.

## ✨ Features

- 🔍 Detects bugs automatically across 7+ programming languages
- ⚡ Returns fixed code, bug list, and plain-English explanation
- 🧠 Powered by GPT-4 for accurate, context-aware fixes
- 🖥️ Clean terminal-inspired UI built with React + Vite

## 🛠️ Tech Stack

| Layer     | Technology        |
|-----------|-------------------|
| Backend   | Python, FastAPI   |
| AI        | OpenAI GPT-4      |
| Frontend  | React, Vite       |
| Styling   | Custom CSS        |

## 🚀 Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/yourusername/ai-bug-fix-assistant.git
cd ai-bug-fix-assistant
```

### 2. Backend Setup
```bash
cd backend
pip install -r requirements.txt
cp .env.example .env
# Add your OpenAI API key to .env
uvicorn main:app --reload
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure
```
ai-bug-fix-assistant/
├── backend/
│   ├── main.py          # FastAPI app with /api/fix-bug endpoint
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── components/
│   │       ├── CodeEditor.jsx
│   │       └── ResultPanel.jsx
│   ├── index.html
│   └── package.json
└── README.md
```

## 🔌 API Reference

### `POST /api/fix-bug`
```json
Request:
{
  "code": "your buggy code here",
  "error_message": "optional traceback/error",
  "language": "python"
}

Response:
{
  "fixed_code": "corrected code",
  "explanation": "what was wrong and what was fixed",
  "bugs_found": ["bug 1", "bug 2"]
}
```

## 📄 License
MIT
