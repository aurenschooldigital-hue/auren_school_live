
import * as chatbotService from "../services/chatbotService.js";

// ------------------------------------------
// ASK AI CHATBOT
// ------------------------------------------

export const askChatbotController = async (req, res) => {
  try {
    const { message } = req.body;

    const result = await chatbotService.askChatbotService(message);

    return res.status(200).json({
      success: true,
      message: "Chatbot response generated successfully",
      data: {
        answer: result.answer,
        links: result.links || [],
      },
    });
  } catch (error) {
    console.error("Chatbot Controller Error:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to generate chatbot response",
    });
  }
};
