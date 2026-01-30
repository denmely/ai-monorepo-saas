"use client";

import { useFormStatus } from "react-dom";
import { createParagraphItem } from "../../../actions/knowledge";
import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import { Textarea } from "@workspace/ui/components/textarea";
import { Label } from "@workspace/ui/components/label";
import { useRef } from "react";

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending} size="sm" className="bg-blue-600 hover:bg-blue-700">
            {pending ? "Salvando..." : "Adicionar"}
        </Button>
    );
}

export function AddParagraphForm({ kbId }: { kbId: string }) {
    const formRef = useRef<HTMLFormElement>(null);

    async function handleSubmit(formData: FormData) {
        const result = await createParagraphItem(kbId, formData);
        if (result.success) {
            formRef.current?.reset();
        }
    }

    return (
        <form ref={formRef} action={handleSubmit} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="para-title">Título (Opcional)</Label>
                <Input id="para-title" name="title" placeholder="Ex: Política de Trocas" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="para-content">Conteúdo</Label>
                <Textarea id="para-content" name="content" placeholder="Digite o texto..." className="min-h-[100px]" required />
            </div>
            <div className="flex justify-end">
                <SubmitButton />
            </div>
        </form>
    );
}
