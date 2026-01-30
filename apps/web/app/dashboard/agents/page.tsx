import Link from "next/link";
import { getAgents } from "../../actions/agents";
import { Button } from "@workspace/ui/components/button";
import { Plus } from "lucide-react";

export const dynamic = 'force-dynamic';

export default async function AgentsPage() {
    const agents = await getAgents();

    return (
        <div className="container mx-auto py-10 px-6">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Meus Agentes</h1>
                    <p className="text-muted-foreground">Gerencie seus assistentes de IA</p>
                </div>

                <Link href="/dashboard/agents/new">
                    <Button className="gap-2">
                        <Plus size={16} />
                        Novo Agente
                    </Button>
                </Link>
            </div>

            {agents.length === 0 ? (
                <div className="flex flex-col items-center justify-center border-2 border-dashed rounded-lg p-12 text-center bg-muted/5">
                    <h3 className="text-lg font-semibold mb-2">Nenhum agente criado</h3>
                    <p className="text-muted-foreground mb-6 max-w-sm">
                        Crie seu primeiro agente de IA para começar a automatizar seu atendimento.
                    </p>
                    <Link href="/dashboard/agents/new">
                        <Button>Criar Primeiro Agente</Button>
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {agents.map((agent) => (
                        <div key={agent.id} className="group relative rounded-xl border bg-card text-card-foreground shadow-sm hover:shadow-md transition-all p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-lg">
                                    {agent.name.charAt(0).toUpperCase()}
                                </div>
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${agent.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                                    {agent.isActive ? 'Ativo' : 'Inativo'}
                                </span>
                            </div>

                            <h3 className="font-semibold text-lg mb-1">{agent.name}</h3>
                            <p className="text-sm text-muted-foreground line-clamp-2 mb-4 h-10">
                                {agent.description || "Sem descrição"}
                            </p>

                            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                                <span className="capitalize bg-muted px-2 py-0.5 rounded">{agent.personality}</span>
                                <span>•</span>
                                <span>{agent.model}</span>
                            </div>

                            <div className="flex gap-2 w-full pt-2 border-t mt-2">
                                <Link href={`/dashboard/agents/${agent.id}`} className="w-full">
                                    <Button variant="outline" size="sm" className="w-full">Gerenciar</Button>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
