const express = require("express");
const app = express();
const http = require("http");
const { Server } = require("socket.io");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

app.use(express.json());
app.use((request, response, next) => {
  response.header("Access-Control-Allow-Origin", request.headers.origin || "*");
  response.header("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  response.header("Access-Control-Allow-Headers", "Content-Type,Authorization");
  if (request.method === "OPTIONS") return response.sendStatus(204);
  next();
});

const dataDirectory = path.join(__dirname, "data");
const usersFile = path.join(dataDirectory, "users.json");
const roomsFile = path.join(dataDirectory, "rooms.json");
const tokenSecret = process.env.AUTH_SECRET || "codeforge-development-secret";

fs.mkdirSync(dataDirectory, { recursive: true });
const readStore = (file) => {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return {};
  }
};
const users = readStore(usersFile);
const savedRooms = readStore(roomsFile);
const persist = (file, value) => fs.writeFileSync(file, JSON.stringify(value, null, 2));

const hashPassword = (password, salt = crypto.randomBytes(16).toString("hex")) => ({
  salt,
  passwordHash: crypto.scryptSync(password, salt, 64).toString("hex"),
});
const passwordsMatch = (password, user) => {
  if (!user?.salt || !user?.passwordHash) return false;
  const hash = crypto.scryptSync(password, user.salt, 64);
  return crypto.timingSafeEqual(hash, Buffer.from(user.passwordHash, "hex"));
};
const createToken = (email) => {
  const payload = Buffer.from(JSON.stringify({ email, expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000 })).toString("base64url");
  const signature = crypto.createHmac("sha256", tokenSecret).update(payload).digest("base64url");
  return `${payload}.${signature}`;
};
const getEmailFromToken = (token) => {
  if (!token) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  const expected = crypto.createHmac("sha256", tokenSecret).update(payload).digest("base64url");
  if (signature.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return null;
  const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
  return data.expiresAt > Date.now() ? data.email : null;
};
const publicUser = (email) => ({ email });
const requireAuth = (request, response, next) => {
  const email = getEmailFromToken(request.headers.authorization?.replace("Bearer ", ""));
  if (!email || !users[email]) return response.status(401).json({ message: "Authentication required" });
  request.user = users[email];
  next();
};

app.post("/api/auth/register", (request, response) => {
  const email = String(request.body.email || "").trim().toLowerCase();
  const password = String(request.body.password || "");
  if (!email || !email.includes("@") || password.length < 6) return response.status(400).json({ message: "Use a valid email and a password with 6+ characters" });
  if (users[email]) return response.status(409).json({ message: "An account with this email already exists" });
  const passwordData = hashPassword(password);
  users[email] = { email, ...passwordData, createdAt: new Date().toISOString() };
  persist(usersFile, users);
  return response.status(201).json({ token: createToken(email), user: publicUser(email) });
});

app.post("/api/auth/login", (request, response) => {
  const email = String(request.body.email || "").trim().toLowerCase();
  const password = String(request.body.password || "");
  const user = users[email];
  if (!user || !passwordsMatch(password, user)) return response.status(401).json({ message: "Incorrect email or password" });
  return response.json({ token: createToken(email), user: publicUser(email) });
});

app.get("/api/auth/me", requireAuth, (request, response) => response.json({ user: publicUser(request.user.email) }));

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

io.use((socket, next) => {
  const email = getEmailFromToken(socket.handshake.auth?.token);
  socket.user = email && users[email] ? users[email] : null;
  next();
});

const userMap = {};
const connectedClients = (roomId) => {
  const clients = io.sockets.adapter.rooms.get(roomId);
  if (!clients) return [];
  return Array.from(clients).map((socketId) => {
    return {
      socketId,
      username: userMap[socketId],
    };
  });
};
io.on("connection", (socket) => {
  socket.on("join", ({ roomId, username }) => {
    const displayName = username || socket.user?.email || "Guest";
    userMap[socket.id] = displayName;
    socket.join(roomId);
    socket.emit("code-state", { code: savedRooms[roomId] || "" });
    const clients = connectedClients(roomId);
    //new user is joined notification to all
    clients.forEach(({ socketId }) => {
      io.to(socketId).emit("joined", {
        clients,
        username: displayName,
        socketId: socket.id,
      });
    });
  });
  socket.on('code-change', ({roomId, code})=>{
    savedRooms[roomId] = code;
    persist(roomsFile, savedRooms);
    socket.in(roomId).emit("code-change", { code });
  });

  // socket.on("code-change", ({socketId, code})=>{
  //   io.to(socketId).emit("sync-code", {code});
  // });
  socket.on("disconnecting", () => {
    const rooms = [...socket.rooms];
    rooms.forEach((roomId) => {
      socket.in(roomId).emit("disconnected", {
        socketId: socket.id,
        username: userMap[socket.id],
      });
    });
    delete userMap[socket.id];
    socket.leave();
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log("Server is Running"));
