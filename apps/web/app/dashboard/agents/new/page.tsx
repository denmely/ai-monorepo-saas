import { CreateAgentForm } from "./create-agent-form";

export default function NewAgentPage() {
    return (
        <div className="container mx-auto py-10 px-6">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight mb-2">Novo Agente</h1>
                <p className="text-muted-foreground">Crie um novo assistente de IA para sua organização.</p>
            </div>

            <CreateAgentForm />
        </div>
    );
}
