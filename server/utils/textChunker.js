
// ------------------------------------------
// TEXT CHUNKING CONFIGURATION
// ------------------------------------------

const CHUNK_SIZE = Number(process.env.RAG_CHUNK_SIZE) || 1000;
const CHUNK_OVERLAP =
  Number(process.env.RAG_CHUNK_OVERLAP) || 200;

// ------------------------------------------
// SPLIT TEXT INTO CHUNKS
// ------------------------------------------

export const splitTextIntoChunks = (text) => {
  if (!text || typeof text !== "string") {
    throw new Error("Valid text is required for chunking");
  }

  if (
    CHUNK_SIZE <= 0 ||
    CHUNK_OVERLAP < 0 ||
    CHUNK_OVERLAP >= CHUNK_SIZE
  ) {
    throw new Error("Invalid chunk size or overlap configuration");
  }

  const cleanText = text
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  if (!cleanText) {
    return [];
  }

  const chunks = [];
  let start = 0;

  while (start < cleanText.length) {
    let end = Math.min(start + CHUNK_SIZE, cleanText.length);

    // Try to avoid cutting words or paragraphs in half
    if (end < cleanText.length) {
      const searchStart = start + Math.floor(CHUNK_SIZE * 0.7);

      const paragraphBreak = cleanText.lastIndexOf("\n\n", end);
      const lineBreak = cleanText.lastIndexOf("\n", end);
      const sentenceBreak = cleanText.lastIndexOf(". ", end);
      const wordBreak = cleanText.lastIndexOf(" ", end);

      const bestBreak = Math.max(
        paragraphBreak,
        lineBreak,
        sentenceBreak,
        wordBreak
      );

      if (bestBreak > searchStart) {
        end = bestBreak + 1;
      }
    }

    const chunk = cleanText.slice(start, end).trim();

    if (chunk) {
      chunks.push(chunk);
    }

    if (end >= cleanText.length) {
      break;
    }

    start = end - CHUNK_OVERLAP;

    // Prevent an infinite loop
    if (start <= 0) {
      start = end;
    }
  }

  return chunks;
};
