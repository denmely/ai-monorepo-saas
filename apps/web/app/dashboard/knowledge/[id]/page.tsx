import { notFound } from "next/navigation";
import { getKnowledgeBase, getKnowledgeItems } from "../../../actions/knowledge";
import { Button } from "@workspace/ui/components/button";
import { Plus, ArrowLeft, FileText, Package, Trash2 } from "lucide-react";
import Link from "next/link";
import { AddParagraphForm } from "./add-paragraph-form";
import { AddProductForm } from "./add-product-form";

export const dynamic = 'force-dynamic';

type PageProps = {
    params: Promise<{ id: string }>;
};

export default async function KnowledgeBaseDetailPage({ params }: PageProps) {
    const { id } = await params;
    const kb = await getKnowledgeBase(id);
    if (!kb) notFound();

    const items = await getKnowledgeItems(id);

    return (
        <div className="container mx-auto py-10 px-6">
            {/* Header */}
            <div className="mb-8">
                <Link href="/dashboard/knowledge" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-4">
                    <ArrowLeft size={16} className="mr-1" /> Voltar
                </Link>
                <h1 className="text-3xl font-bold tracking-tight mb-2">{kb.name}</h1>
                <p className="text-muted-foreground">{kb.description || "Sem descrição"}</p>
            </div>

            {/* Add Item Section */}
            <div className="grid md:grid-cols-2 gap-6 mb-10">
                <div className="p-6 border rounded-lg bg-card">
                    <h3 className="font-semibold mb-4 flex items-center gap-2">
                        <FileText size={18} className="text-blue-500" />
                        Adicionar Parágrafo
                    </h3>
                    <AddParagraphForm kbId={id} />
                </div>

                <div className="p-6 border rounded-lg bg-card">
                    <h3 className="font-semibold mb-4 flex items-center gap-2">
                        <Package size={18} className="text-emerald-500" />
                        Adicionar Produto
                    </h3>
                    <AddProductForm kbId={id} />
                </div>
            </div>

            {/* Items List */}
            <div>
                <h2 className="text-xl font-semibold mb-4">Itens ({items.length})</h2>
                {items.length === 0 ? (
                    <div className="text-center py-12 border-2 border-dashed rounded-lg text-muted-foreground">
                        Nenhum item adicionado ainda. Use os formulários acima.
                    </div>
                ) : (
                    <div className="space-y-4">
                        {items.map((item) => (
                            <div key={item.id} className="flex items-start gap-4 p-4 border rounded-lg bg-white">
                                <div className={`h-8 w-8 rounded flex items-center justify-center ${item.type === 'product' ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-100 text-blue-600'}`}>
                                    {item.type === 'product' ? <Package size={16} /> : <FileText size={16} />}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="font-medium">{item.title || "Sem título"}</span>
                                        <span className="text-xs px-2 py-0.5 rounded bg-muted capitalize">{item.type}</span>
                                        {item.price && <span className="text-xs text-emerald-600 font-medium">R$ {item.price}</span>}
                                    </div>
                                    <p className="text-sm text-muted-foreground line-clamp-2">{item.content}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
