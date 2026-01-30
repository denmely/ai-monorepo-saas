import { pgTable, text, timestamp, uuid, boolean, jsonb, vector, integer, pgEnum } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

// Enums
export const roleEnum = pgEnum("role", ["system", "user", "assistant", "function"]);
export const channelEnum = pgEnum("channel", ["whatsapp", "telegram", "messenger", "instagram", "web", "api"]);
export const personalityEnum = pgEnum("personality", ["classic", "intelligent", "empathic", "friendly", "formal"]);

// Organization (Tenant)
export const organizations = pgTable("organizations", {
    id: uuid("id").defaultRandom().primaryKey(),
    name: text("name").notNull(),
    slug: text("slug").unique().notNull(),
    plan: text("plan").default("free").notNull(),
    credits: integer("credits").default(100).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Users (Linked to Better Auth later, but basic structure here)
export const users = pgTable("users", {
    id: uuid("id").defaultRandom().primaryKey(),
    name: text("name"),
    email: text("email").unique().notNull(),
    organizationId: uuid("organization_id").references(() => organizations.id),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Agents
export const agents = pgTable("agents", {
    id: uuid("id").defaultRandom().primaryKey(),
    organizationId: uuid("organization_id").references(() => organizations.id).notNull(),
    name: text("name").notNull(),
    description: text("description"),
    isActive: boolean("is_active").default(true).notNull(),

    // Customization
    systemPrompt: text("system_prompt").notNull(), // "Instructions"
    personality: personalityEnum("personality").default("classic").notNull(),
    responseRestrictions: text("response_restrictions"), // Custom text for restrictions

    // Config
    model: text("model").default("gpt-4o").notNull(),

    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Agent API Keys (for external usage)
export const apiKeys = pgTable("api_keys", {
    id: uuid("id").defaultRandom().primaryKey(),
    agentId: uuid("agent_id").references(() => agents.id).notNull(),
    key: text("key").unique().notNull(), // Hashed in real app, plain for MVP/Demo if needed but let's assume we store it securely
    name: text("name").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Knowledge Bases
export const knowledgeBases = pgTable("knowledge_bases", {
    id: uuid("id").defaultRandom().primaryKey(),
    organizationId: uuid("organization_id").references(() => organizations.id).notNull(),
    name: text("name").notNull(),
    description: text("description"),
    type: text("type").notNull(), // "docs", "products", "utils"
    createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Relationship: Agents <-> Knowledge Bases (Many-to-Many)
export const agentsToKnowledgeBases = pgTable("agents_to_knowledge_bases", {
    agentId: uuid("agent_id").references(() => agents.id).notNull(),
    knowledgeBaseId: uuid("knowledge_base_id").references(() => knowledgeBases.id).notNull(),
}, (t) => ({
    pk: { columns: [t.agentId, t.knowledgeBaseId] },
}));

export const knowledgeItemTypeEnum = pgEnum("knowledge_item_type", ["paragraph", "product"]);

// Knowledge Items (The actual chunks/products)
export const knowledgeItems = pgTable("knowledge_items", {
    id: uuid("id").defaultRandom().primaryKey(),
    knowledgeBaseId: uuid("knowledge_base_id").references(() => knowledgeBases.id).notNull(),

    type: knowledgeItemTypeEnum("type").default("paragraph").notNull(),
    title: text("title"), // For products or named paragraphs
    content: text("content").notNull(), // The text chunk or product description

    // Product-specific fields (nullable for paragraphs)
    price: text("price"),
    paymentMethod: text("payment_method"),
    faq: text("faq"),

    metadata: jsonb("metadata"), // { original_url: "..." }

    // Embedding (1536 dimensions for OpenAI small-3)
    embedding: vector("embedding", { dimensions: 1536 }),

    createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Custom Actions (Tools)
export const actions = pgTable("actions", {
    id: uuid("id").defaultRandom().primaryKey(),
    agentId: uuid("agent_id").references(() => agents.id).notNull(),
    name: text("name").notNull(), // function_name
    description: text("description").notNull(),
    method: text("method").default("GET").notNull(),
    url: text("url").notNull(),
    headers: jsonb("headers"),
    bodySchema: jsonb("body_schema"), // Zod schema / JSON Schema of expected input
    createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Conversations
export const conversations = pgTable("conversations", {
    id: uuid("id").defaultRandom().primaryKey(),
    agentId: uuid("agent_id").references(() => agents.id).notNull(),
    channel: channelEnum("channel").notNull(),
    externalId: text("external_id").notNull(), // WhatsApp Phone Number, etc.

    status: text("status").default("active").notNull(), // "active", "waiting_human", "closed"

    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Messages
export const messages = pgTable("messages", {
    id: uuid("id").defaultRandom().primaryKey(),
    conversationId: uuid("conversation_id").references(() => conversations.id).notNull(),
    role: roleEnum("role").notNull(),
    content: text("content").notNull(),

    // Metadata for tool calls, usage, etc.
    metadata: jsonb("metadata"),

    createdAt: timestamp("created_at").defaultNow().notNull(),
});
