# 🚀 JSON Schema Forge — Web UI  
Generate JSON Schema, TypeScript interfaces, and Python Pydantic models from JSON samples.

This is the official **Next.js + TypeScript** frontend for **JSON Schema Forge**, a developer tool that analyzes JSON samples and generates clean, reliable schemas and type definitions automatically.

---

## ✨ Features

- 🧩 Convert raw JSON into:
  - **JSON Schema (2020-12)**
  - **TypeScript interfaces**
  - **Python Pydantic models**
- ⚡ Real-time API integration with FastAPI backend
- 🌓 Full Light/Dark mode support
- 📤 Copy-to-clipboard for all outputs
- 📝 JSON editor with validation feedback
- 🎛 Configurable options:
  - Root type name
  - Output formats (Schema / TS / Python)
- 🎨 Clean UI built with **Tailwind CSS + shadcn/ui**
- 🧱 Code highlighting & scrollable code blocks

---

## 🏗 Tech Stack

**Frontend**
- Next.js 14 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide Icons
- next-themes
- Sonner (toasts)

**Backend (separate repo)**
- FastAPI
- Pydantic v2
- Uvicorn

---

## 📦 Installation

Clone the repo:

```bash
git clone https://github.com/YOUR_USERNAME/json-schema-forge-web.git
cd json-schema-forge-web
```
Install dependencies:
```bash
npm install
# or
pnpm install
```
Start development:
```bash
npm run dev
```
The app will be live at:
```bash
http://localhost:3000
```

🔌 Backend API Setup
This frontend communicates with a FastAPI backend.
Default API URL:
```bash
http://localhost:8000/generate
```
If you deploy your backend, update the URL inside the fetch request in:
```bash
/app/page.tsx
```

🧩 Related Repositories
🔙 Backend API
https://github.com/mahmoudalshukri/json-schema-forge-api

🤝 Contributing
Contributions are welcome!
Fork the repo
Create a feature branch
Submit a pull request

⭐ Show Your Support
- If you find this tool useful, please consider:
- ⭐ Starring the repo
- 🔄 Sharing it with other developers
- 💬 Suggesting improvements
