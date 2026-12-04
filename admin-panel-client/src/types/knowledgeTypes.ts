export type KnowledgeSourceType = "PDF" | "DOCX" | "TEXT";
export type KnowledgeStatus = "Active" | "Inactive";
export type KnowledgeProcessingStatus =
  | "Pending"
  | "Processing"
  | "Completed"
  | "Failed";

export interface KnowledgeChunk {
  _id: string;
  documentId: string;
  chunkIndex: number;
  content: string;
  metadata: {
    title: string;
    sourceType: KnowledgeSourceType;
  };
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface KnowledgeDocument {
  _id: string;
  title: string;
  description: string;
  sourceType: KnowledgeSourceType;
  content: string;
  fileUrl: string | null;
  publicId: string | null;
  fileName: string | null;
  fileSize: number;
  totalChunks: number;
  status: KnowledgeStatus;
  processingStatus: KnowledgeProcessingStatus;
  processingError: string | null;
  isDeleted: boolean;
  createdBy?: string | null;
  updatedBy?: string | null;
  processingStartedAt?: string | null;
  processedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface KnowledgeDocumentDetail extends KnowledgeDocument {
  chunks: KnowledgeChunk[];
}

export interface CreateKnowledgePayload {
  title: string;
  description?: string;
  sourceType: KnowledgeSourceType;
  content?: string;
  status?: KnowledgeStatus;
  file?: File;
}

export interface UpdateKnowledgePayload {
  title?: string;
  description?: string;
  sourceType?: KnowledgeSourceType;
  content?: string;
  status?: KnowledgeStatus;
  file?: File;
}

export interface ChatbotAskResponse {
  success: boolean;
  message: string;
  data: {
    answer: string;
    links: Array<string | { title?: string; label?: string; url?: string }>;
  };
}