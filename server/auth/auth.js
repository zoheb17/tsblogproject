import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";

// Extend Express Request type to include user property
declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}



const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      res.status(401).json({ msg: "Unauthorized: No token provided" });
      return;
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      res.status(401).json({ msg: "Unauthorized: Invalid token format" });
      return;
    }

    const decoded = jwt.verify(
      token,
      "abdullah"
    ) as JwtPayload;

    req.user = decoded;

    next();
  } catch (error) {
    console.error("Auth error:", error);
    res.status(401).json({ msg: "Unauthorized: Invalid or expired token" });
  }
};

export default authMiddleware;