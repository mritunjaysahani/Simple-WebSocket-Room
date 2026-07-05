# 💬 ChatRoom

A real-time chat application built using **React**, **TypeScript**, **Tailwind CSS**, **Node.js**, and **WebSockets**. It enables multiple users to communicate instantly through persistent WebSocket connections, delivering a fast and responsive messaging experience.

---

## ✨ Features

- ⚡ Real-time messaging using WebSockets
- 👥 Multiple clients can chat simultaneously
- 🎨 Clean UI with React + Tailwind CSS
- 📱 Responsive design
- 🔄 Persistent WebSocket connection
- 🛠️ Built with TypeScript

---

## 🛠️ Tech Stack

### Frontend
- React
- TypeScript
- Tailwind CSS
- Vite

### Backend
- Node.js
- WebSocket (`ws`)
- TypeScript

---

## 📁 Project Structure

```
chatroom/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── src/
│   └── package.json
│
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/chatroom.git
cd chatroom
```

---

## Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The WebSocket server will start on:

```
ws://localhost:8080
```

---

## Frontend Setup

Open a new terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open your browser:

```
http://localhost:5173
```

---

## 📡 How it Works

1. The frontend establishes a WebSocket connection with the backend.
2. Each connected client can send messages.
3. The server broadcasts incoming messages to all connected users.
4. Every connected client receives updates instantly without refreshing the page.

---

## 📸 Screenshots

Add screenshots of your application here.

Example:

```
screenshots/chatroom.png
```

---

## 🔮 Future Improvements

- User authentication
- Chat rooms
- Private messaging
- Online users indicator
- Typing status
- Emoji support
- Message timestamps
- Message persistence using a database
- File sharing

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature/new-feature
```

3. Commit your changes

```bash
git commit -m "Add new feature"
```

4. Push the branch

```bash
git push origin feature/new-feature
```

5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.
