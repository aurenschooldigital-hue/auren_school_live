
import { pipeline, env } from "@xenova/transformers";

// ------------------------------------------
// LOCAL EMBEDDING MODEL CONFIGURATION
// ------------------------------------------

env.allowLocalModels = false;

const EMBEDDING_MODEL = "Xenova/all-MiniLM-L6-v2";

let embeddingPipeline = null;

// ------------------------------------------
// LOAD LOCAL EMBEDDING MODEL
// ------------------------------------------

const getEmbeddingPipeline = async () => {
  if (!embeddingPipeline) {
    embeddingPipeline = await pipeline(
      "feature-extraction",
      EMBEDDING_MODEL
    );
  }

  return embeddingPipeline;
};

// ------------------------------------------
// GENERATE EMBEDDINGS
// ------------------------------------------

export const generateEmbeddings = async (chunks) => {
  if (!Array.isArray(chunks) || chunks.length === 0) {
    throw new Error("Chunks are required for embedding generation");
  }

  const extractor = await getEmbeddingPipeline();

  const embeddings = [];

  for (const chunk of chunks) {
    if (!chunk || typeof chunk !== "string") {
      throw new Error("Invalid text chunk provided");
    }

    const output = await extractor(chunk, {
      pooling: "mean",
      normalize: true,
    });

    const embedding = Array.from(output.data);

    if (embedding.length !== 384) {
      throw new Error("Invalid embedding dimensions generated");
    }

    embeddings.push(embedding);
  }

  return embeddings;
};

