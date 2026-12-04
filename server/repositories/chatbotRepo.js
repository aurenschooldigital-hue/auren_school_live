
import KnowledgeChunk from "../models/KnowledgeChunk.js";

// ------------------------------------------
// SEARCH RELEVANT KNOWLEDGE CHUNKS
// ------------------------------------------

export const searchRelevantKnowledgeChunksRepo = async (
  queryVector,
  topK = Number(process.env.RAG_TOP_K) || 5,
  similarityThreshold =
    Number(process.env.RAG_SIMILARITY_THRESHOLD) || 0.60
) => {
  if (!Array.isArray(queryVector) || queryVector.length !== 384) {
    throw new Error("Invalid query embedding vector");
  }

const results = await KnowledgeChunk.aggregate([
  {
    $vectorSearch: {
      index: "auren_vector_index",
      path: "embedding",
      queryVector,
      numCandidates: 100,
      limit: topK,
      filter: {
        isActive: true,
      },
    },
  },
  {
    $addFields: {
      similarityScore: {
        $meta: "vectorSearchScore",
      },
    },
  },
  {
    $project: {
      _id: 1,
      documentId: 1,
      chunkIndex: 1,
      content: 1,
      metadata: 1,
      similarityScore: 1,
    },
  },
]);



return results;
}
