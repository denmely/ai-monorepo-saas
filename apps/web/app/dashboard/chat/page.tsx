"use client";

import { useChat } from "ai/react";
import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import { Send, Bot, User } from "lucide-react";
import { useRef, useEffect } from "react";

export default function ChatPage() {
    const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
        api: "/api/chat",
        body: {
            knowledgeBaseIds: [], // Will be dynamically set later
        },
    });

    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    return (
        <div className="flex flex-col h-[calc(100vh-64px)]">
            {/* Header */}
            <div className="p-4 border-b bg-white">
                <h1 className="text-xl font-semibold">Chat de Teste</h1>
                <p className="text-sm text-muted-foreground">Converse com o agente para testar a IA</p>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                {messages.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                        <Bot className="h-12 w-12 mb-4 text-emerald-500" />
                        <p className="text-lg font-medium">Olá! Como posso ajudar?</p>
                        <p className="text-sm">Digite sua mensagem abaixo para começar.</p>
                    </div>
                )}

                {messages.map((message) => (
                    <div
                        key={message.id}
                        className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                        {message.role === "assistant" && (
                            <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0">
                                <Bot size={16} />
                            </div>
                        )}
                        <div
                            className={`max-w-[70%] rounded-2xl px-4 py-2 ${message.role === "user"
                                    ? "bg-emerald-600 text-white rounded-br-md"
                                    : "bg-white border shadow-sm rounded-bl-md"
                                }`}
                        >
                            <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                        </div>
                        {message.role === "user" && (
                            <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 flex-shrink-0">
                                <User size={16} />
                            </div>
                        )}
                    </div>
                ))}

                {isLoading && (
                    <div className="flex gap-3 justify-start">
                        <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                            <Bot size={16} />
                        </div>
                        <div className="bg-white border shadow-sm rounded-2xl rounded-bl-md px-4 py-2">
                            <div className="flex gap-1">
                                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                            </div>
                        </div>
                    </div>
                )}

                <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="p-4 border-t bg-white">
                <div className="flex gap-2">
                    <Input
                        value={input}
                        onChange={handleInputChange}
                        placeholder="Digite sua mensagem..."
                        className="flex-1"
                        disabled={isLoading}
                    />
                    <Button type="submit" disabled={isLoading || !input.trim()} className="bg-emerald-600 hover:bg-emerald-700">
                        <Send size={18} />
                    </Button>
                </div>
            </form>
        </div>
    );
}
