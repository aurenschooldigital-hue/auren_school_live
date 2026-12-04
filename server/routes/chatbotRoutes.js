
import express from "express";

import {
  askChatbotController,
} from "../controllers/chatbotController.js";

const router = express.Router();

// ------------------------------------------
// ASK AI CHATBOT
// ------------------------------------------

router.post("/ask", askChatbotController);

export default router;
