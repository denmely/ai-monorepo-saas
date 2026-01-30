import Link from "next/link";
import { Button } from "@workspace/ui/components/button";
import {
    LayoutDashboard,
    MessageSquare,
    Bot,
    Database,
    Settings,
    LogOut
} from "lucide-react";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen bg-background">
            {/* Sidebar */}
            <aside className="w-64 border-r bg-muted/20 hidden md:flex flex-col">
                <div className="p-6 h-14 flex items-center border-b px-6">
                    <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
                        <span className="text-xl text-emerald-600">ZapAutoBot</span>
                    </Link>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <Link href="/dashboard">
                        <Button variant="ghost" className="w-full justify-start gap-2">
                            <LayoutDashboard size={18} />
                            Visão Geral
                        </Button>
                    </Link>
                    <Link href="/dashboard/inbox">
                        <Button variant="ghost" className="w-full justify-start gap-2">
                            <MessageSquare size={18} />
                            Inbox Unificado
                        </Button>
                    </Link>
                    <Link href="/dashboard/agents">
                        <Button variant="ghost" className="w-full justify-start gap-2">
                            <Bot size={18} />
                            Meus Agentes
                        </Button>
                    </Link>
                    <Link href="/dashboard/knowledge">
                        <Button variant="ghost" className="w-full justify-start gap-2">
                            <Database size={18} />
                            Base de Conhecimento
                        </Button>
                    </Link>
                    <Link href="/dashboard/chat">
                        <Button variant="ghost" className="w-full justify-start gap-2">
                            <MessageSquare size={18} />
                            Chat de Teste
                        </Button>
                    </Link>
                    <Link href="/dashboard/settings">
                        <Button variant="ghost" className="w-full justify-start gap-2">
                            <Settings size={18} />
                            Configurações
                        </Button>
                    </Link>
                </nav>

                <div className="p-4 border-t">
                    <Button variant="outline" className="w-full justify-start gap-2 text-red-500 hover:text-red-600">
                        <LogOut size={18} />
                        Sair
                    </Button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
                {children}
            </main>
        </div>
    );
}
