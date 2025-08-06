import { Request, Response } from "express";
import { ChatService } from "../services/chat.service";

export class ChatController {
  private chatService: ChatService;

  constructor() {
    this.chatService = new ChatService();
  }

  /**
   * @swagger
   * /chat/send:
   *   post:
   *     summary: Send a message and receive an AI-generated response
   *     tags: [Chat]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - userId
   *               - message
   *             properties:
   *               userId:
   *                 type: string
   *               message:
   *                 type: string
   *     responses:
   *       200:
   *         description: AI-generated response returned
   *       400:
   *         description: Missing required fields
   *       500:
   *         description: Server error
   */
  public async sendMessage(req: Request, res: Response): Promise<void> {
    try {
      const { userId, message } = req.body;

      if (!userId || !message) {
        res.status(400).json({ success: false, message: "userId and message are required" });
        return;
      }

      const chatLog = await this.chatService.saveMessage(userId, message);
      const response = await this.chatService.generateResponse(message);

      res.status(200).json({ success: true, chatLog, response });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Error processing your request",
        error: (error as Error).message,
      });
    }
  }

  /**
   * @swagger
   * /chat/history/{userId}:
   *   get:
   *     summary: Retrieve chat history for a user
   *     tags: [Chat]
   *     parameters:
   *       - in: path
   *         name: userId
   *         required: true
   *         schema:
   *           type: string
   *         description: User ID to fetch chat history
   *     responses:
   *       200:
   *         description: List of chat messages
   *       404:
   *         description: No history found
   *       500:
   *         description: Server error
   */
  public async getChatHistory(req: Request, res: Response): Promise<void> {
    try {
      const { userId } = req.params;

      if (!userId) {
        res.status(400).json({ success: false, message: "userId is required" });
        return;
      }

      const history = await this.chatService.getChatHistory(userId);
      res.status(200).json({ success: true, history });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Error retrieving chat history",
        error: (error as Error).message,
      });
    }
  }
}