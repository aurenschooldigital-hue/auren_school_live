
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const pdf = require("pdf-parse/lib/pdf-parse.js");

import mammoth from "mammoth";

// ------------------------------------------
// EXTRACT TEXT FROM PDF
// ------------------------------------------

const extractPdfText = async (fileBuffer) => {
  const result = await pdf(fileBuffer);

  return result.text?.trim() || "";
};

// ------------------------------------------
// EXTRACT TEXT FROM DOCX
// ------------------------------------------

const extractDocxText = async (fileBuffer) => {
  const result = await mammoth.extractRawText({
    buffer: fileBuffer,
  });

  return result.value?.trim() || "";
};

// ------------------------------------------
// EXTRACT DOCUMENT TEXT
// ------------------------------------------

export const extractDocumentText = async (
  fileBuffer,
  sourceType
) => {
  if (!fileBuffer) {
    throw new Error("Document file buffer is required");
  }

  let extractedText = "";

  switch (sourceType) {
    case "PDF":
      extractedText = await extractPdfText(fileBuffer);
      break;

    case "DOCX":
      extractedText = await extractDocxText(fileBuffer);
      break;

    default:
      throw new Error("Unsupported document type");
  }

  if (!extractedText) {
    throw new Error(
      "No readable text found. The document may be empty or scanned."
    );
  }

  return extractedText;
};
