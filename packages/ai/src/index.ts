import { createOpenAI } from "@ai-sdk/openai";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { embed, type LanguageModel } from "ai";

export * from "./inngest";

// Create providers with API keys from environment
const openai = createOpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

const google = createGoogleGenerativeAI({
    apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
});

// Model registry for multi-model support
export const models: Record<string, LanguageModel> = {
    "gpt-4o": openai("gpt-4o"),
    "gpt-4o-mini": openai("gpt-4o-mini"),
    "gemini-2.0-flash": google("gemini-2.0-flash-001"),
    "gemini-1.5-pro": google("gemini-1.5-pro"),
};

export type ModelId = keyof typeof models;

// Embedding generation - using Google embedding model
const embeddingModel = google.embedding("gemini-embedding-001");

export async function generateEmbedding(text: string): Promise<number[]> {
    const { embedding } = await embed({
        model: embeddingModel,
        value: text,
        providerOptions: {
            google: {
                outputDimensionality: 1536,
            },
        },
    });
    return embedding;
}

// Helper to get model by ID
export function getModel(modelId: string): LanguageModel {
    const model = models[modelId as ModelId] || models["gemini-2.0-flash"];
    if (!model) {
        throw new Error(`Model ${modelId} not found and default model missing`);
    }
    return model;
}
