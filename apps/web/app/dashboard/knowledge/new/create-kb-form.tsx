"use client";

import { useFormState, useFormStatus } from "react-dom";
import { createKnowledgeBase, CreateKBState } from "../../../actions/knowledge";
import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import { Textarea } from "@workspace/ui/components/textarea";
import { Label } from "@workspace/ui/components/label";
import Link from "next/link";

const initialState: CreateKBState = { message: null, errors: {} };

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending} className="bg-emerald-600 hover:bg-emerald-700">
            {pending ? "Criando..." : "Criar Base"}
        </Button>
    );
}

export function CreateKBForm() {
    const [state, formAction] = useFormState(createKnowledgeBase, initialState);

    return (
        <form action={formAction} className="space-y-6 max-w-xl bg-white p-8 rounded-lg border shadow-sm">
            {state.message && (
                <div className="bg-destructive/15 p-3 rounded text-destructive text-sm font-medium">
                    {state.message}
                </div>
            )}

            <div className="space-y-2">
                <Label htmlFor="name">Nome da Base</Label>
                <Input id="name" name="name" placeholder="Ex: Produtos da Loja" />
                {state.errors?.name && <p className="text-sm text-destructive">{state.errors.name[0]}</p>}
            </div>

            <div className="space-y-2">
                <Label htmlFor="description">Descrição (Opcional)</Label>
                <Textarea id="description" name="description" placeholder="Descrição breve..." />
            </div>

            <div className="flex justify-end gap-4 pt-4 border-t">
                <Link href="/dashboard/knowledge">
                    <Button variant="ghost">Cancelar</Button>
                </Link>
                <SubmitButton />
            </div>
        </form>
    );
}
