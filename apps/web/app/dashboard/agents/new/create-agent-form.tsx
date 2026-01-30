"use client";

import { useFormState, useFormStatus } from "react-dom";
import { createAgent, CreateAgentState } from "../../../actions/agents";
import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import { Textarea } from "@workspace/ui/components/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@workspace/ui/components/select";
import { Label } from "@workspace/ui/components/label";
import Link from "next/link";

const initialState: CreateAgentState = {
    message: null,
    errors: {},
};

function SubmitButton() {
    const { pending } = useFormStatus();

    return (
        <Button type="submit" disabled={pending} className="bg-emerald-600 hover:bg-emerald-700">
            {pending ? "Criando Agente..." : "Criar Agente"}
        </Button>
    );
}

export function CreateAgentForm() {
    const [state, formAction] = useFormState(createAgent, initialState);

    return (
        <form action={formAction} className="space-y-6 max-w-2xl bg-white p-8 rounded-lg border shadow-sm">

            {state.message && (
                <div className="bg-destructive/15 p-3 rounded text-destructive text-sm font-medium">
                    {state.message}
                </div>
            )}

            <div className="space-y-2">
                <Label htmlFor="name">Nome do Agente</Label>
                <Input
                    id="name"
                    name="name"
                    placeholder="Ex: Atendente Loja 1"
                    aria-describedby="name-error"
                />
                {state.errors?.name && (
                    <p id="name-error" className="text-sm text-destructive">{state.errors.name[0]}</p>
                )}
            </div>

            <div className="space-y-2">
                <Label htmlFor="description">Descrição Interna (Opcional)</Label>
                <Input
                    id="description"
                    name="description"
                    placeholder="Ex: Agente focado em tirar dúvidas de pré-vendas"
                    aria-describedby="description-error"
                />
                {state.errors?.description && (
                    <p id="description-error" className="text-sm text-destructive">{state.errors.description[0]}</p>
                )}
            </div>

            <div className="space-y-2">
                <Label htmlFor="systemPrompt">Instruções Principais (Prompt de Sistema)</Label>
                <Textarea
                    id="systemPrompt"
                    name="systemPrompt"
                    placeholder="Você é um assistente útil e amigável da loja ZapAutoBot. Seu objetivo é ajudar clientes a..."
                    className="min-h-[150px]"
                    aria-describedby="systemPrompt-error"
                />
                {state.errors?.systemPrompt && (
                    <p id="systemPrompt-error" className="text-sm text-destructive">{state.errors.systemPrompt[0]}</p>
                )}
                <p className="text-xs text-muted-foreground">Descreva como o agente deve se comportar e o que ele sabe.</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="personality">Personalidade</Label>
                    <Select name="personality" defaultValue="classic">
                        <SelectTrigger>
                            <SelectValue placeholder="Selecione uma personalidade" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="classic">Clássico (Equilibrado)</SelectItem>
                            <SelectItem value="intelligent">Inteligente & Técnico</SelectItem>
                            <SelectItem value="empathic">Empático</SelectItem>
                            <SelectItem value="friendly">Amigável & Casual</SelectItem>
                            <SelectItem value="formal">Formal</SelectItem>
                        </SelectContent>
                    </Select>
                    {state.errors?.personality && (
                        <p className="text-sm text-destructive">{state.errors.personality[0]}</p>
                    )}
                </div>
            </div>

            <div className="flex items-center justify-end gap-4 pt-4 border-t">
                <Link href="/dashboard/agents">
                    <Button variant="ghost">Cancelar</Button>
                </Link>
                <SubmitButton />
            </div>
        </form>
    );
}
