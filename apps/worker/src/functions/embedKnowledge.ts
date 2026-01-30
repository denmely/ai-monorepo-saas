import { inngest } from "@workspace/ai";
import { generateEmbedding } from "@workspace/ai";
import { db, knowledgeItems } from "@workspace/db";
import { eq } from "drizzle-orm";

export const embedKnowledge = inngest.createFunction(
    { id: "embed-knowledge-item" },
    { event: "knowledge/item.created" },
    async ({ event, step }) => {
        const { itemId } = event.data;

        // Fetch the item
        const item = await step.run("fetch-item", async () => {
            const [result] = await db
                .select()
                .from(knowledgeItems)
                .where(eq(knowledgeItems.id, itemId))
                .limit(1);
            return result;
        });

        if (!item) {
            return { error: "Item not found" };
        }

        // Generate text to embed (combine title + content for products)
        const textToEmbed = item.title
            ? `${item.title}\n${item.content}`
            : item.content;

        // Generate embedding
        const embedding = await step.run("generate-embedding", async () => {
            return generateEmbedding(textToEmbed);
        });

        // Save embedding to DB
        await step.run("save-embedding", async () => {
            await db
                .update(knowledgeItems)
                .set({ embedding })
                .where(eq(knowledgeItems.id, itemId));
        });

        return { success: true, itemId, embeddingLength: embedding.length };
    }
);
