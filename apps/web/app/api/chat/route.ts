import { streamText, tool } from "ai";
import { z } from "zod";
import { getModel } from "@workspace/ai";
import { searchKnowledge } from "@workspace/ai/tools/searchKnowledge";

export async function POST(req: Request) {
    const { messages, agentId, knowledgeBaseIds } = await req.json();

    // Get agent config (hardcoded for MVP)
    const systemPrompt = `Você é um assistente útil e amigável. Responda em português brasileiro.
Quando precisar de informações específicas sobre produtos ou políticas, use a ferramenta de busca.`;

    const result = streamText({
        model: getModel("gpt-4o-mini"),
        system: systemPrompt,
        messages,
        tools: {
            searchKnowledge: tool({
                description: "Busca informações na base de conhecimento do cliente. Use para responder perguntas sobre produtos, preços, políticas, etc.",
                parameters: z.object({
                    query: z.string().describe("A pergunta ou termo de busca"),
                }),
                execute: async ({ query }) => {
                    const kbIds = knowledgeBaseIds || [];
                    if (kbIds.length === 0) {
                        return { results: [], message: "Nenhuma base de conhecimento configurada." };
                    }
                    const results = await searchKnowledge(query, kbIds, 3);
                    return {
                        results: results.map(r => ({
                            title: r.title,
                            content: r.content,
                            type: r.type,
                            price: r.price,
                        }))
                    };
                },
            }),
        },
        maxSteps: 3,
    });

    return result.toDataStreamResponse();
}
