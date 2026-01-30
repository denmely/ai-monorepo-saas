import { CreateKBForm } from "./create-kb-form";

export default function NewKnowledgeBasePage() {
    return (
        <div className="container mx-auto py-10 px-6">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight mb-2">Nova Base de Conhecimento</h1>
                <p className="text-muted-foreground">Crie uma pasta para organizar informações e produtos.</p>
            </div>
            <CreateKBForm />
        </div>
    );
}
