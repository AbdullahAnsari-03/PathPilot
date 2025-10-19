
  <h1>PathPilot 🚀</h1>

---

## 📖 About

PathPilot helps you build **custom learning roadmaps** for any tech career goal.  
Tell us your target role, current skills, and interests—our engine breaks the journey into **clear, achievable milestones** and lets you track progress as you learn.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🔐 **Auth** | Secure JWT-based registration & login |
| 🗺️ **Roadmaps** | Auto-generated, step-by-step learning paths |
| ✅ **Progress** | Mark milestones complete; visual completion bars |
| 📊 **Dashboard** | Central hub for all roadmaps & stats |
| 🎨 **UI/UX** | React + Tailwind, dark-mode ready, fully responsive |
| 🚀 **Performance** | Vite-powered HMR & optimized production builds |

---

## 🏗️ Tech Stack

| Layer | Tech |
|-------|------|
| **Frontend** | React 18, Vite, Tailwind CSS, Axios |
| **Backend** | Node.js, Express, JWT, Bcrypt |
| **Database** | MongoDB (Mongoose ODM) |
| **DevOps** | Docker-Compose, GitHub Actions (CI) |

---

## 🚀 Quick Start

### 1. Clone & Install
```bash
git clone https://github.com/your-username/pathpilot.git
cd pathpilot
npm install
cd client && npm install
```

### 2. Environment Variables
Create `.env` files:

**server/.env**
```
MONGO_URI=mongodb://
JWT_SECRET=super-secret-jwt-key
PORT=5000
```

**client/.env**
```
VITE_API_URL=http://localhost:5000/api
```

### 3. Run Dev Servers
```bash
# Terminal 1 – API
npm run dev

# Terminal 2 – React
cd client
npm run dev
```
Client runs on [http://localhost:5173](http://localhost:5173)  
Server runs on [http://localhost:5000](http://localhost:5000)

---

## 🗂️ Project Structure
```
pathpilot/
├── client/               # React (Vite) frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   └── utils/
│   └── tailwind.config.js
├── server/               # Express backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── tests/
├── docker-compose.yml
└── README.md
```
<div align="center">
  Made with ❤️ by Abdullah Ansari
</div>

<div align="center">
  ⭐ Star us on GitHub — it motivates!
</div>
