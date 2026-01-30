import { db, knowledgeItems } from "@workspace/db";
import { sql } from "drizzle-orm";
import { generateEmbedding } from "./index";

export interface SearchResult {
    id: string;
    title: string | null;
    content: string;
    type: string;
    price: string | null;
    similarity: number;
}

export async function searchKnowledge(
    query: string,
    knowledgeBaseIds: string[],
    limit = 5
): Promise<SearchResult[]> {
    // Generate embedding for the query
    const queryEmbedding = await generateEmbedding(query);
    const embeddingStr = `[${queryEmbedding.join(",")}]`;

    // Vector similarity search using pgvector
    const results = await db.execute(sql`
    SELECT 
      id,
      title,
      content,
      type,
      price,
      1 - (embedding <=> ${embeddingStr}::vector) as similarity
    FROM knowledge_items
    WHERE knowledge_base_id = ANY(${knowledgeBaseIds}::uuid[])
      AND embedding IS NOT NULL
    ORDER BY embedding <=> ${embeddingStr}::vector
    LIMIT ${limit}
  `);

    return results.rows as SearchResult[];
}
