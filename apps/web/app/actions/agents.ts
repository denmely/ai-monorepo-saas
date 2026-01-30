"use server";

import { db, agents, organizations } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

// Schema for creating an agent
const createAgentSchema = z.object({
    name: z.string().min(1, "Name is required"),
    description: z.string().optional(),
    systemPrompt: z.string().min(10, "Instructions must be at least 10 characters"),
    personality: z.enum(["classic", "intelligent", "empathic", "friendly", "formal"]),
});

export type CreateAgentState = {
    errors?: {
        name?: string[];
        description?: string[];
        systemPrompt?: string[];
        personality?: string[];
        _form?: string[];
    };
    message?: string | null;
};

// Mock Organization ID for MVP (until Auth is ready)
const MOCK_ORG_ID = "00000000-0000-0000-0000-000000000000";

async function getMockOrg() {
    // Ensure mock org exists
    const existing = await db.select().from(organizations).where(eq(organizations.slug, "demo-org")).limit(1);
    if (existing.length > 0) return existing[0].id;

    const [newOrg] = await db.insert(organizations).values({
        name: "Demo Organization",
        slug: "demo-org",
        plan: "pro",
        credits: 1000,
    }).returning();
    return newOrg.id;
}

export async function createAgent(prevState: CreateAgentState, formData: FormData): Promise<CreateAgentState> {
    const validatedFields = createAgentSchema.safeParse({
        name: formData.get("name"),
        description: formData.get("description"),
        systemPrompt: formData.get("systemPrompt"),
        personality: formData.get("personality"),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Missing Fields. Failed to Create Agent.",
        };
    }

    const { name, description, systemPrompt, personality } = validatedFields.data;
    const orgId = await getMockOrg();

    try {
        await db.insert(agents).values({
            organizationId: orgId,
            name,
            description,
            systemPrompt,
            personality,
            isActive: true,
            model: "gpt-4o", // Default
        });
    } catch (error) {
        console.error("Database Error:", error);
        return {
            message: "Database Error: Failed to Create Agent.",
        };
    }

    revalidatePath("/dashboard/agents");
    redirect("/dashboard/agents");
}

export async function getAgents() {
    const orgId = await getMockOrg();
    try {
        return await db.select().from(agents)
            .where(eq(agents.organizationId, orgId))
            .orderBy(desc(agents.createdAt));
    } catch (error) {
        console.error("Failed to fetch agents:", error);
        throw new Error("Failed to fetch agents.");
    }
}

export async function deleteAgent(id: string) {
    try {
        await db.delete(agents).where(eq(agents.id, id));
        revalidatePath("/dashboard/agents");
    } catch (error) {
        console.error("Failed to delete agent:", error);
        throw new Error("Failed to delete agent");
    }
}
