# SmartHelp AI - Backend

SmartHelp is an AI-powered assistant platform that integrates knowledge bases, vector search, and chat interfaces to help users find answers quickly and intelligently.

## 🚀 Features

- User authentication and authorization (JWT)
- AI Chat powered by OpenAI / embedding model
- Embedding storage and search for documents
- Vector database integration
- Chat sessions and knowledge base management
- Centralized error handling, request validation, and logging
- Secure API routes

## ⚙️ Tech Stack

- **Node.js** + **Express.js**
- **TypeScript**
- **MongoDB** (or compatible vector store)
- **OpenAI API** (or alternative AI service)
- **JWT** for authentication
- **Swagger** for API documentation
- **Jest** for testing

## 📦 Setup Instructions

### 1. Clone the repository
```bash
git clone <repo-url>
cd smarthelp-ai-backend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment variables
Copy `.env.example` to `.env` and update:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/smarthelp
JWT_SECRET=your_jwt_secret
OPENAI_API_KEY=your_openai_key
```

### 4. Run the app
```bash
npm run dev
```

API available at `http://localhost:5000`

---

## 📁 Project Structure

```
src/
├── config/         # Database and env config
├── controllers/    # Route handlers
├── middleware/     # Auth, error, validation
├── routes/         # API route definitions
├── services/       # AI & business logic
├── utils/          # Helper functions
└── app.ts          # Main Express app
```

---

## 📚 API Documentation

Swagger UI is available at:
```
http://localhost:5000/api-docs
```

---

## 🧪 Testing

Run tests using:

```bash
npm run test
```

---

## 📜 License

MIT License.