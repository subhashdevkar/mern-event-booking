import jwt from "jsonwebtoken";

export const socketAuthMiddleware = (socket, next) => {
  console.log("Auth run");
  const tokenData = socket.handshake.auth?.token;
  console.log("token", tokenData);
  if (!tokenData) {
    return next(new Error("You are not authorised"));
  }
  try {
    const tokenDecode = jwt.verify(tokenData, process.env.JWT_KEY);
    socket.user = tokenDecode;
    console.log("Finish");
    next();
  } catch (error) {
    console.log("Evnt eroror", error);
    return next(new Error("invalid token"));
  }
};
