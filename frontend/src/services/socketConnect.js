import { io } from "socket.io-client";

export const connectSocket = () => {
  return io(import.meta.env.VITE_BACKEND_URL, {
    auth: { token: localStorage.getItem("token") },
  });
};
