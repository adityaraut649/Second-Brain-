import { Request, Response } from "express";
import User from "../Model/userModel";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { registerSchema } from "../Validation/authValidation";
import { z } from "zod";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

export const register = async (req: Request, res: Response) => {
  try {
    const validatedData = registerSchema.parse(req.body);
    const { username, email, password } = validatedData;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      res.status(400).json({ message: "Email already exists" });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ username, email, password: hashedPassword });
    await newUser.save();

    res
      .status(201)
      .json({ message: "User created successfully", userId: newUser._id });
  } catch (err: unknown) {
    if (err instanceof z.ZodError) {
      const errors = err.issues.map((e: z.ZodIssue) => ({
        field: e.path.join("."),
        message: e.message,
      }));

      res.status(400).json({ message: "Validation failed", errors });
      return;
    }
    if (err instanceof Error) {
      console.error("Registration error:", err.message);
    }
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ message: "Email and password are required" });
      return;
    }

    const user = await User.findOne({ email });

    if (!user || !user.password) {
      res.status(401).json({ message: "Invalid email or password" });
      return;
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      res.status(401).json({ message: "Invalid email or password" });
      return;
    }

    const token = jwt.sign({ userId: user._id }, JWT_SECRET, {
      expiresIn: "1h",
    });
    res
      .status(200)
      .json({ message: "Login successful", token, userId: user._id });
    return;
  } catch (err) {
    console.log("something wrong", err);
    res.status(500).json({
      message: "Something went wrong",
    });
    return;
  }
};

export const logout = async (req: Request, res: Response) => {
  res.status(200).json({ message: "Logout successful" });
  return;
}
