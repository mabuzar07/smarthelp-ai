import { Request, Response } from "express";
import User from "../models/User.model";
import { hashPassword, comparePassword } from "../utils/validation.util";
import { generateToken } from "../utils/response.util";
import { AuthRequest } from "../types/auth.types";

export class AuthController {
  /**
   * @swagger
   * /auth/register:
   *   post:
   *     summary: Register a new user
   *     tags: [Auth]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - email
   *               - password
   *             properties:
   *               email:
   *                 type: string
   *               password:
   *                 type: string
   *     responses:
   *       201:
   *         description: User registered successfully
   *       400:
   *         description: User already exists
   *       500:
   *         description: Server error
   */
  public async register(req: Request, res: Response): Promise<void> {
    try {
      const { email, password } = req.body;
      const existingUser = await User.findOne({ username: email });

      if (existingUser) {
        res.status(400).json({ success: false, message: "User already exists" });
        return;
      }

      const hashedPassword = await hashPassword(password);
      const newUser = new User({ username: email, password: hashedPassword });
      await newUser.save();

      const token = generateToken(newUser._id.toString());

      res.status(201).json({
        success: true,
        message: "User registered successfully",
        token,
        user: { id: newUser._id, username: newUser.username },
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Error registering user",
        error: (error as Error).message,
      });
    }
  }

  /**
   * @swagger
   * /auth/login:
   *   post:
   *     summary: Authenticate user and get JWT
   *     tags: [Auth]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - email
   *               - password
   *             properties:
   *               email:
   *                 type: string
   *               password:
   *                 type: string
   *     responses:
   *       200:
   *         description: Successful login
   *       401:
   *         description: Invalid credentials
   *       500:
   *         description: Server error
   */
  public async login(req: Request, res: Response): Promise<void> {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ username: email });

      if (!user || !(await comparePassword(password, user.password))) {
        res.status(401).json({ success: false, message: "Invalid credentials" });
        return;
      }

      const token = generateToken(user._id.toString());

      res.status(200).json({
        success: true,
        message: "Login successful",
        token,
        user: { id: user._id, username: user.username },
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Error logging in",
        error: (error as Error).message,
      });
    }
  }
}