# 🔷 System Design Visualizer

A full-stack MERN app to visually design and document system architectures using drag-and-drop components.

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)

---

### 1. Clone / Extract

```bash
cd system-design-visualizer
```

### 2. Setup Environment

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env` if needed (default uses `localhost:27017`):
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/system-design-visualizer
```

### 3. Install Dependencies

```bash
# Install backend
cd backend && npm install

# Install frontend
cd ../frontend && npm install
```

### 4. Start MongoDB

Make sure MongoDB is running:
```bash
# macOS (Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Or use Docker
docker run -d -p 27017:27017 --name mongo mongo:7
```

### 5. Run the App

**Terminal 1 – Backend:**
```bash
cd backend
npm run dev
# API running at http://localhost:5000
```

**Terminal 2 – Frontend:**
```bash
cd frontend
npm run dev
# App running at http://localhost:3000
```

Open **http://localhost:3000** in your browser.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🧩 Drag & Drop | 8 component types: API, DB, Cache, Queue, Load Balancer, CDN, Client, Microservice |
| 🔗 Connections | Connect nodes with directional arrows |
| ✏️ Node Editing | Double-click to rename & add description |
| 💾 Save & Load | Persist diagrams to MongoDB |
| 📤 Export PNG | Download diagram as high-res image |
| 🗺️ Minimap | Overview of entire diagram |
| 🔍 Zoom & Pan | Full canvas navigation |

---

## 🗂️ Project Structure

```
system-design-visualizer/
├── backend/
│   ├── models/
│   │   └── Diagram.js          # Mongoose schema
│   ├── routes/
│   │   └── diagrams.js         # REST API routes
│   ├── .env.example
│   ├── package.json
│   └── server.js               # Express app
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── CustomNode.jsx   # React Flow node
│   │   │   ├── DiagramCanvas.jsx # Main canvas
│   │   │   ├── NodeEditModal.jsx # Edit popup
│   │   │   ├── SaveLoadModal.jsx # Save/Load UI
│   │   │   ├── Sidebar.jsx      # Component palette
│   │   │   └── Toolbar.jsx      # Top bar
│   │   ├── utils/
│   │   │   ├── api.js           # Axios API client
│   │   │   └── nodeConfig.js    # Node type definitions
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
└── README.md
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/diagrams` | List all diagrams |
| POST | `/api/diagrams` | Save new diagram |
| GET | `/api/diagrams/:id` | Get diagram by ID |
| PUT | `/api/diagrams/:id` | Update diagram |
| DELETE | `/api/diagrams/:id` | Delete diagram |
| GET | `/health` | Health check |

---

## 🎨 Node Types

- ⚡ **API Server** – REST/GraphQL endpoint
- 🗄️ **Database** – SQL/NoSQL store
- ⚡ **Cache** – Redis/Memcached
- 📬 **Message Queue** – Kafka/RabbitMQ
- ⚖️ **Load Balancer** – Traffic distribution
- 💻 **Client** – Browser/Mobile app
- 🌐 **CDN** – Content Delivery Network
- 🔧 **Microservice** – Independent service

---

## 💡 Tips

- **Double-click** a node to edit its name and description
- **Delete/Backspace** removes selected nodes or edges
- **Shift+click** for multi-select
- **Scroll** to zoom, **drag** to pan
- Use **Save/Load** buttons to persist and reload diagrams
- **Export PNG** captures the full canvas at 2x resolution
