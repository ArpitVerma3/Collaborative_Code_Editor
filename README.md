# CodeForge 🛠️

CodeForge is a **real‑time collaborative code editor** — multiple users join a shared room and edit code together, with every keystroke synced live across everyone in the room.

Built with **React + Vite** on the frontend and **Node.js + Express + Socket.IO** on the backend.

> Repo: https://github.com/ArpitVerma3/Collaborative_Code_Editor

---

## ✨ Features

- **Real‑time collaborative editing** — code changes broadcast to every client in the room via Socket.IO.
- **Room‑based sessions** — create a room with an auto‑generated **UUID** or join an existing one with a Room ID + username.
- **Live participant list** — see who is in the room, each shown with a generated **avatar** (`react-avatar`).
- **Join / leave notifications** — toast alerts (`react-hot-toast`) when someone enters or leaves.
- **Copy Room ID** — one click to copy the room link/ID and invite others.
- **CodeMirror editor** — line numbers, autocompletion, bracket matching, and auto‑close brackets, styled with the **Dracula** theme.
- **C++ syntax highlighting** (active). Language packages for **JavaScript** and **Python** are installed and ready to be wired in.

---

## 📦 Tech Stack

**Frontend** (`client/`)
- React 19 + Vite
- React Router DOM (routing: home `/`, editor `/editor/:roomId`)
- `@uiw/react-codemirror` + CodeMirror language/theme extensions
- Socket.IO client
- React Hot Toast, React Avatar, Bootstrap, uuid

**Backend** (`server/`)
- Node.js + Express 5
- Socket.IO (rooms, join/leave, `code-change` broadcast)

---

## 🔌 How It Works

The client opens a WebSocket to the server and emits a `join` event with the room ID and username. The server tracks users per room and notifies everyone via a `joined` event. As a user types, the editor emits `code-change`, which the server relays to all *other* clients in the same room. Leaving the page fires `disconnecting`, so remaining users get a `disconnected` update.

---

## 👤 Author

**Arpit Verma**

## 📄 License

ISC
