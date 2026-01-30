"use client";

import { useFormStatus } from "react-dom";
import { createProductItem } from "../../../actions/knowledge";
import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import { Textarea } from "@workspace/ui/components/textarea";
import { Label } from "@workspace/ui/components/label";
import { useRef } from "react";

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending} size="sm" className="bg-emerald-600 hover:bg-emerald-700">
            {pending ? "Salvando..." : "Adicionar"}
        </Button>
    );
}

export function AddProductForm({ kbId }: { kbId: string }) {
    const formRef = useRef<HTMLFormElement>(null);

    async function handleSubmit(formData: FormData) {
        const result = await createProductItem(kbId, formData);
        if (result.success) {
            formRef.current?.reset();
        }
    }

    return (
        <form ref={formRef} action={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="prod-title">Nome do Produto</Label>
                    <Input id="prod-title" name="title" placeholder="Ex: Curso de Python" required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="prod-price">Preço</Label>
                    <Input id="prod-price" name="price" placeholder="Ex: 197.00" />
                </div>
            </div>
            <div className="space-y-2">
                <Label htmlFor="prod-content">Descrição</Label>
                <Textarea id="prod-content" name="content" placeholder="Descrição detalhada do produto..." className="min-h-[80px]" required />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="prod-payment">Forma de Pagamento</Label>
                    <Input id="prod-payment" name="paymentMethod" placeholder="Ex: PIX, Cartão" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="prod-faq">FAQ (Dúvidas Comuns)</Label>
                    <Input id="prod-faq" name="faq" placeholder="Ex: Tem garantia?" />
                </div>
            </div>
            <div className="flex justify-end">
                <SubmitButton />
            </div>
        </form>
    );
}
