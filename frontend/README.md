# SmartHelp AI - Frontend

Frontend for the SmartHelp AI system that provides users with an interactive chat interface, authentication flow, and knowledge-based search experience.

## 🚀 Features

- Login & registration UI
- AI-powered chat interface
- Embedding file upload & response display
- Session-based chat history
- Responsive UI design

## ⚙️ Tech Stack

- **React.js**
- **TypeScript**
- **Axios** for API calls
- **React Router**
- **Context API** for state management
- **Material UI** or styled components

---

## 📦 Setup Instructions

### 1. Clone the repository
```bash
git clone <repo-url>
cd smarthelp-ai-frontend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Setup environment variables
Copy `.env.example` to `.env` and update:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Run the app
```bash
npm start
```

App available at: `http://localhost:3000`

---

## 🧠 AI Chat Integration

SmartHelp connects to a backend that uses OpenAI for generating intelligent responses and vector search for document embedding.

---

## 📜 License

MIT License.