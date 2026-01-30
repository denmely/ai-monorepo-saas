"use server";

import { db, knowledgeBases, knowledgeItems, organizations } from "@workspace/db";
import { inngest } from "@workspace/ai";
import { eq, desc } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

// Mock Organization ID (until Auth is ready)
async function getMockOrgId() {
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

// =====================
// Knowledge Base CRUD
// =====================

const createKBSchema = z.object({
    name: z.string().min(1, "Name is required"),
    description: z.string().optional(),
});

export type CreateKBState = {
    errors?: { name?: string[]; description?: string[]; _form?: string[] };
    message?: string | null;
};

export async function createKnowledgeBase(prevState: CreateKBState, formData: FormData): Promise<CreateKBState> {
    const validated = createKBSchema.safeParse({
        name: formData.get("name"),
        description: formData.get("description"),
    });

    if (!validated.success) {
        return { errors: validated.error.flatten().fieldErrors, message: "Validation failed" };
    }

    const orgId = await getMockOrgId();

    try {
        await db.insert(knowledgeBases).values({
            organizationId: orgId,
            name: validated.data.name,
            description: validated.data.description,
            type: "general",
        });
    } catch (error) {
        console.error("DB Error:", error);
        return { message: "Failed to create Knowledge Base" };
    }

    revalidatePath("/dashboard/knowledge");
    redirect("/dashboard/knowledge");
}

export async function getKnowledgeBases() {
    const orgId = await getMockOrgId();
    return db.select().from(knowledgeBases)
        .where(eq(knowledgeBases.organizationId, orgId))
        .orderBy(desc(knowledgeBases.createdAt));
}

export async function getKnowledgeBase(id: string) {
    const [kb] = await db.select().from(knowledgeBases).where(eq(knowledgeBases.id, id)).limit(1);
    return kb;
}

export async function deleteKnowledgeBase(id: string) {
    await db.delete(knowledgeItems).where(eq(knowledgeItems.knowledgeBaseId, id));
    await db.delete(knowledgeBases).where(eq(knowledgeBases.id, id));
    revalidatePath("/dashboard/knowledge");
}

// =====================
// Knowledge Items CRUD
// =====================

export async function getKnowledgeItems(kbId: string) {
    return db.select().from(knowledgeItems)
        .where(eq(knowledgeItems.knowledgeBaseId, kbId))
        .orderBy(desc(knowledgeItems.createdAt));
}

// Add Paragraph
const paragraphSchema = z.object({
    title: z.string().optional(),
    content: z.string().min(5, "Content must have at least 5 characters"),
});

export async function createParagraphItem(kbId: string, formData: FormData) {
    const validated = paragraphSchema.safeParse({
        title: formData.get("title"),
        content: formData.get("content"),
    });

    if (!validated.success) {
        return { errors: validated.error.flatten().fieldErrors };
    }

    const [inserted] = await db.insert(knowledgeItems).values({
        knowledgeBaseId: kbId,
        type: "paragraph",
        title: validated.data.title || null,
        content: validated.data.content,
    }).returning();

    // Trigger embedding generation
    await inngest.send({
        name: "knowledge/item.created",
        data: { itemId: inserted.id },
    });

    revalidatePath(`/dashboard/knowledge/${kbId}`);
    return { success: true };
}

// Add Product
const productSchema = z.object({
    title: z.string().min(1, "Product name is required"),
    content: z.string().min(5, "Description is required"),
    price: z.string().optional(),
    paymentMethod: z.string().optional(),
    faq: z.string().optional(),
});

export async function createProductItem(kbId: string, formData: FormData) {
    const validated = productSchema.safeParse({
        title: formData.get("title"),
        content: formData.get("content"),
        price: formData.get("price"),
        paymentMethod: formData.get("paymentMethod"),
        faq: formData.get("faq"),
    });

    if (!validated.success) {
        return { errors: validated.error.flatten().fieldErrors };
    }

    const [inserted] = await db.insert(knowledgeItems).values({
        knowledgeBaseId: kbId,
        type: "product",
        title: validated.data.title,
        content: validated.data.content,
        price: validated.data.price || null,
        paymentMethod: validated.data.paymentMethod || null,
        faq: validated.data.faq || null,
    }).returning();

    // Trigger embedding generation
    await inngest.send({
        name: "knowledge/item.created",
        data: { itemId: inserted.id },
    });

    revalidatePath(`/dashboard/knowledge/${kbId}`);
    return { success: true };
}

export async function deleteKnowledgeItem(id: string, kbId: string) {
    await db.delete(knowledgeItems).where(eq(knowledgeItems.id, id));
    revalidatePath(`/dashboard/knowledge/${kbId}`);
}
