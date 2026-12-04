import { apiClient } from "@/lib/apiClient";
import { SummaryApi } from "@/lib/summaryApi";
import { ApiResponse } from "@/types/authTypes";
import {
  ChatbotAskResponse,
  CreateKnowledgePayload,
  KnowledgeDocument,
  KnowledgeDocumentDetail,
  KnowledgeStatus,
  UpdateKnowledgePayload,
} from "@/types/knowledgeTypes";

function buildKnowledgeFormData(
  payload: CreateKnowledgePayload | UpdateKnowledgePayload
): FormData {
  const formData = new FormData();

  if (payload.title !== undefined) {
    formData.append("title", payload.title);
  }
  if (payload.description !== undefined) {
    formData.append("description", payload.description);
  }
  if (payload.sourceType !== undefined) {
    formData.append("sourceType", payload.sourceType);
  }
  if (payload.content !== undefined) {
    formData.append("content", payload.content);
  }
  if (payload.status !== undefined) {
    formData.append("status", payload.status);
  }
  if (payload.file instanceof File) {
    formData.append("file", payload.file); // Matches uploadKnowledgeDocument.single("file")
  }

  return formData;
}

export const knowledgeService = {
  getAll: (params?: {
    status?: string;
    sourceType?: string;
    processingStatus?: string;
  }) =>
    apiClient<ApiResponse<KnowledgeDocument[]>>(SummaryApi.getAllKnowledge, {
      params,
    }),

  getById: (id: string) =>
    apiClient<ApiResponse<KnowledgeDocumentDetail>>(
      SummaryApi.getKnowledgeById(id)
    ),

  create: (payload: CreateKnowledgePayload) => {
    const formData = buildKnowledgeFormData(payload);
    return apiClient<ApiResponse<KnowledgeDocument>>(
      SummaryApi.createKnowledge,
      { data: formData }
    );
  },

  update: (id: string, payload: UpdateKnowledgePayload) => {
    const formData = buildKnowledgeFormData(payload);
    return apiClient<ApiResponse<KnowledgeDocument>>(
      SummaryApi.updateKnowledge(id),
      { data: formData }
    );
  },

  updateStatus: (id: string, status: KnowledgeStatus) =>
    apiClient<ApiResponse<KnowledgeDocument>>(
      SummaryApi.updateKnowledgeStatus(id),
      { data: { status } }
    ),

  remove: (id: string) =>
    apiClient<ApiResponse>(SummaryApi.deleteKnowledge(id)),

  askChatbot: (message: string) =>
    apiClient<ChatbotAskResponse>(SummaryApi.askChatbot, {
      data: { message },
    }),
};