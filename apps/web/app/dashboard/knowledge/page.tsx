import Link from "next/link";
import { getKnowledgeBases } from "../../actions/knowledge";
import { Button } from "@workspace/ui/components/button";
import { Plus, Database, Folder } from "lucide-react";

export const dynamic = 'force-dynamic';

export default async function KnowledgePage() {
    const knowledgeBases = await getKnowledgeBases();

    return (
        <div className="container mx-auto py-10 px-6">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Base de Conhecimento</h1>
                    <p className="text-muted-foreground">Organize informações e produtos para seus agentes</p>
                </div>
                <Link href="/dashboard/knowledge/new">
                    <Button className="gap-2">
                        <Plus size={16} />
                        Nova Base
                    </Button>
                </Link>
            </div>

            {knowledgeBases.length === 0 ? (
                <div className="flex flex-col items-center justify-center border-2 border-dashed rounded-lg p-12 text-center bg-muted/5">
                    <Database className="h-12 w-12 text-muted-foreground mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Nenhuma base criada</h3>
                    <p className="text-muted-foreground mb-6 max-w-sm">
                        Crie uma base de conhecimento para alimentar seus agentes com dados.
                    </p>
                    <Link href="/dashboard/knowledge/new">
                        <Button>Criar Primeira Base</Button>
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {knowledgeBases.map((kb) => (
                        <Link key={kb.id} href={`/dashboard/knowledge/${kb.id}`}>
                            <div className="group rounded-xl border bg-card text-card-foreground shadow-sm hover:shadow-md transition-all p-6 cursor-pointer hover:border-emerald-500">
                                <div className="flex items-start gap-4 mb-4">
                                    <div className="h-10 w-10 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600">
                                        <Folder size={20} />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg group-hover:text-emerald-600 transition-colors">{kb.name}</h3>
                                        <p className="text-sm text-muted-foreground line-clamp-2">
                                            {kb.description || "Sem descrição"}
                                        </p>
                                    </div>
                                </div>
                                <div className="text-xs text-muted-foreground">
                                    Criado em {new Date(kb.createdAt).toLocaleDateString('pt-BR')}
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
