import { io } from "socket.io-client";

export const initSocket = async () => {
  const options = {
    forceNew: true,
    reconnectionAttempts: 5,
    timeout: 10000,
    transports: ["websocket", "polling"],
  };
  const token = localStorage.getItem("codeforge_token");
  return io(import.meta.env.VITE_BACKEND_URL || "http://localhost:5000", {
    ...options,
    ...(token ? { auth: { token } } : {}),
  });
};
