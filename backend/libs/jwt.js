import jwt from "jsonwebtoken";
import "dotenv/config";
import User from "../models/user.model.js";

const SECRET_KEY = process.env.JWT_KEY;

export const GenerateJWTtoken = (payload) => {
  const token = jwt.sign(payload, SECRET_KEY, { expiresIn: "24h" });
  // console.log("Generated Token:", token);
  return token;
};

// 2. Authenticate (Verify) a JWT
export const protect = async (req, res, next) => {
  const token = req.cookies?.jwt;

  if (!token) {
    return res
      .status(401)
      .json({ message: "Unauthorized - No token provided" });
  }

  try {
    const decoded = jwt.verify(token, SECRET_KEY);

    if (!decoded) {
      return res.status(401).json({ message: "Unauthorized - Invalid Token" });
    }

    const user = await User.findById(decoded._id).select("-password");
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};
