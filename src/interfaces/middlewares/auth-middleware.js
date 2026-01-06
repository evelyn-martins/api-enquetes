import { decode } from "../../utils/jwt/jwt-decode.js";

const authMiddleware = (req, res, next) => {
  const data = req.headers.authorization;
  if (!data) {
    return res.status(401).json({ message: "Não Autorizado" });
  }
  
  const token = data.startsWith("Bearer ")
    ? data.slice(7)
    : data;

  try {
    const decoded = decode(token);
    req.userId = decoded.userId;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Token inválido" });
  }
};

export { authMiddleware };
