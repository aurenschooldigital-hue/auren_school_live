
import Groq from "groq-sdk";

import * as chatbotRepository from "../repositories/chatbotRepo.js";
import { generateEmbeddings } from "./embeddingService.js";

// ------------------------------------------
// GROQ CLIENT
// ------------------------------------------

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// ------------------------------------------
// ASK AI CHATBOT
// ------------------------------------------

export const askChatbotService = async (message) => {
  // 1. VALIDATE CUSTOMER MESSAGE

  if (!message || typeof message !== "string" || !message.trim()) {
    throw new Error("Please enter a question");
  }

  const userQuestion = message.trim();

  if (userQuestion.length > 2000) {
    throw new Error("Question cannot exceed 2000 characters");
  }

  // 2. GENERATE QUESTION EMBEDDING

  const embeddings = await generateEmbeddings([userQuestion]);

  const queryVector = embeddings[0];

  // 3. SEARCH RELEVANT KNOWLEDGE CHUNKS

  const relevantChunks =
    await chatbotRepository.searchRelevantKnowledgeChunksRepo(
      queryVector
    );







  // 4. HANDLE NO RELEVANT KNOWLEDGE

  if (!relevantChunks || relevantChunks.length === 0) {
    return {
      answer:
        "I don't have enough information to answer that accurately. Please submit your question through our official enquiry form.",
      links: [
        {
          label: "Admission Enquiry",
          url: "/enquiry#enquiry-form",
        },
      ],
    };
  }

  // 5. PREPARE KNOWLEDGE CONTEXT

  const knowledgeContext = relevantChunks
    .map(
      (chunk, index) =>
        `Knowledge ${index + 1}:\n${chunk.content}`
    )
    .join("\n\n");


  // 6. GENERATE ANSWER USING GROQ

  const completion = await groq.chat.completions.create({
    model:
      process.env.GROQ_MODEL || "openai/gpt-oss-120b",

    messages: [
      {
        role: "system",
        content: `
You are the official AI assistant for Auren Schools.

Your task is to answer customer questions using only the
provided school knowledge context.

Rules:
1. Answer only using the supplied knowledge context.
2. Never invent school information, fees, dates, facilities,
   admission details or other facts.
3. If the context does not contain the requested information,
   politely explain that you do not have enough information.
4. For fees, admission, transport, scholarships or seat
   availability questions where details are unavailable,
   tell customers to use the admission enquiry form.
   Never display placeholder URLs such as
   [INSERT OFFICIAL AUREN ENQUIRY FORM URL].
   Use only this frontend path: /enquiry#enquiry-form
5. Keep answers friendly, clear, positive and concise.
6. Prefer 1-3 sentences.
7. Do not claim that an enquiry has been submitted.
        `,
      },
      {
        role: "user",
        content: `
School Knowledge Context:

${knowledgeContext}

Customer Question:

${userQuestion}

Answer the customer using the supplied knowledge context.
        `,
      },
    ],

    temperature: 0.3,
    max_tokens: 300,
  });

  // 7. EXTRACT AI ANSWER

  const answer =
    completion.choices?.[0]?.message?.content?.trim();



  if (!answer) {
    throw new Error("Failed to generate chatbot response");
  }

  // 8. RETURN RESPONSE TO FRONTEND

const enquiryKeywords =
  /scholarship|fee|fees|transport|admission|seat availability/i;

const links = enquiryKeywords.test(userQuestion)
  ? [
      {
        label: "Admission Enquiry",
        url: "/enquiry",
      },
    ]
  : [];

  return {
    answer,
    links,
  };
};
