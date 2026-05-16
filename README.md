# 🧠 SecondBrain

A full-stack web app to save, organize, and share your digital brain — YouTube videos, tweets, and more — all in one place.

## ✨ Features

- 🔐 **Auth** — Register & login with JWT authentication
- ➕ **Add Content** — Save YouTube videos and tweets with title, link, and tags
- 🗂️ **Dashboard** — View all your saved content in a clean card layout
- 🗑️ **Delete Content** — Remove content instantly from the UI
- 🔗 **Share Brain** — Generate a shareable link for your entire brain
- 📋 **Copy to Clipboard** — One-click share link copy

---

## 🛠️ Tech Stack

### Frontend
- React + TypeScript
- Tailwind CSS
- Axios
- Vite

### Backend
- Node.js + Express
- TypeScript
- MongoDB + Mongoose
- JWT Authentication

---

## 📁 Folder Structure

```
SecondBrain/
├── Backend/
│   ├── src/
│   │   ├── Config/        # DB connection
│   │   ├── Controller/    # Route handlers
│   │   ├── Middleware/    # Auth middleware
│   │   ├── Models/        # Mongoose schemas
│   │   ├── route/         # Express routes
│   │   └── app.ts         # Entry point
│   ├── tsconfig.json
│   └── package.json
│
└── Frontend/
    └── my-app/
        ├── src/
        │   ├── Component/     # Reusable UI components
        │   ├── icons/         # SVG icons
        │   ├── Page/          # Dashboard, SignIn, SignUp
        │   └── Services/      # API calls (axios)
        ├── index.html
        └── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB Atlas account

### 1. Clone the repo
```bash
git clone https://github.com/yourusername/Second-Brain.git
cd Second-Brain
```

### 2. Setup Backend
```bash
cd Backend
npm install
```

Create a `.env` file in `Backend/`:
```env
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_jwt_secret
PORT=3000
```

Start the backend:
```bash
npx ts-node src/app.ts
```

### 3. Setup Frontend
```bash
cd Frontend/my-app
npm install
```

Create a `.env` file in `Frontend/my-app/`:
```env
VITE_BACKEND_URL=http://localhost:3000/api
```

Start the frontend:
```bash
npm run dev
```

---

## 🌐 Deployment

| Service | Platform |
|---|---|
| Frontend | [Vercel](https://vercel.com) |
| Backend | [Render](https://render.com) |
| Database | [MongoDB Atlas](https://mongodb.com/atlas) |

### Environment Variables

**Render (Backend):**
```
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_jwt_secret
```

**Vercel (Frontend):**
```
VITE_BACKEND_URL=https://your-backend.onrender.com/api
```

---

## 📡 API Endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/register` | ❌ | Register user |
| POST | `/api/login` | ❌ | Login user |
| POST | `/api/newContent` | ✅ | Add content |
| GET | `/api/content` | ✅ | Get all content |
| DELETE | `/api/deleteContent/:id` | ✅ | Delete content |
| POST | `/api/share` | ✅ | Toggle brain sharing |
| GET | `/api/share/:shareLink` | ❌ | Get shared brain |

---

## 📸 Screenshots

<img width="1379" height="829" alt="image" src="https://github.com/user-attachments/assets/ac88a3d5-8ea8-493d-86d0-bd3f0c5254ae" />

---
<img width="801" height="750" alt="image" src="https://github.com/user-attachments/assets/85b73a13-9a05-4f2e-9b0b-16a02f68b54d" />

---
<img width="1867" height="887" alt="image" src="https://github.com/user-attachments/assets/6a87bed2-ff47-42b5-9a4d-24e927e9a82f" />
---
## 📄 License

MIT © [Aditya Raut](https://github.com/adityaraut649)
