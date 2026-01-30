import { Button } from "@workspace/ui/components/button";

export default function DashboardPage() {
    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold tracking-tight">Dashboard ✨</h1>
                <Button>Criar Novo Agente</Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {/* Placeholder cards */}
                <div className="rounded-xl border bg-card text-card-foreground shadow p-6">
                    <div className="text-sm font-medium text-muted-foreground">Total de Conversas</div>
                    <div className="text-2xl font-bold">1,234</div>
                    <div className="text-xs text-muted-foreground">+20.1% relação ao mês passado</div>
                </div>
                <div className="rounded-xl border bg-card text-card-foreground shadow p-6">
                    <div className="text-sm font-medium text-muted-foreground">Agentes Ativos</div>
                    <div className="text-2xl font-bold">3</div>
                    <div className="text-xs text-muted-foreground">+1 desde ontem</div>
                </div>
                <div className="rounded-xl border bg-card text-card-foreground shadow p-6">
                    <div className="text-sm font-medium text-muted-foreground">Resolução por AI</div>
                    <div className="text-2xl font-bold">85%</div>
                    <div className="text-xs text-muted-foreground">+2% aumento</div>
                </div>
            </div>
        </div>
    );
}
