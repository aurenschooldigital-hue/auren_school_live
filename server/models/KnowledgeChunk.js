
import mongoose from "mongoose";

const knowledgeChunkSchema = new mongoose.Schema(
  {
    documentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "KnowledgeDocument",
      required: true,
      index: true,
    },

    chunkIndex: {
      type: Number,
      required: true,
    },

    content: {
      type: String,
      required: true,
    },

    // OpenAI text-embedding-3-small produces 1536 dimensions by default
   embedding: {
  type: [Number],
  required: true,
  validate: {
    validator: function (value) {
      return value.length === 384;
    },
    message: "Embedding must contain exactly 384 dimensions",
  },
},

    metadata: {
      title: {
        type: String,
        default: "",
      },

      sourceType: {
        type: String,
        enum: ["PDF", "DOCX", "TEXT"],
        required: true,
      },
    },

    // Used to exclude inactive documents during vector search
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate chunk indexes within the same document
knowledgeChunkSchema.index(
  { documentId: 1, chunkIndex: 1 },
  { unique: true }
);

const KnowledgeChunk = mongoose.model(
  "KnowledgeChunk",
  knowledgeChunkSchema
);

export default KnowledgeChunk;
