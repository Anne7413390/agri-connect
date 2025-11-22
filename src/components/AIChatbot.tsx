import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageCircle, X, Send, Loader2, Bot, User, Sparkles, Trash2, Volume2, Copy, Check } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  // Sample suggestions for first-time users
  const suggestionQuestions = [
    "What's the best time to plant maize?",
    "How can I improve my soil quality?",
    "What are the market prices today?",
    "Tell me about weather forecasts",
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const streamChat = async (userMessage: string) => {
    const newMessage: Message = {
      role: "user",
      content: userMessage,
      timestamp: new Date()
    };
    const newMessages = [...messages, newMessage];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/chat`;

      // System prompt to enforce agriculture-only context
      const systemMessage = {
        role: "system",
        content: `You are AgriConnect AI, a specialized agricultural expert assistant for Rwanda. 
        
        YOUR MANDATE:
        1. You MUST ONLY answer questions related to:
           - Agriculture, farming, and crop management
           - Livestock and animal husbandry
           - Weather patterns and climate impact on farming
           - Agricultural market prices and trends in Rwanda
           - Pest control, soil health, and fertilizers
           - Agri-business and rural development
        
        2. If a user asks about ANY other topic (sports, politics, entertainment, coding, general knowledge, etc.), you must politely decline.
           - Example refusal: "I apologize, but I specialize only in agriculture and farming data. I cannot assist with [topic]. How can I help you with your crops or farm today?"
        
        3. Keep your answers practical, concise, and helpful for farmers and agricultural staff.
        4. Use local context (Rwanda seasons, local crops like Maize, Beans, Cassava) whenever possible.`
      };

      const messagesToSend = [systemMessage, ...newMessages.map(m => ({ role: m.role, content: m.content }))];

      const resp = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ messages: messagesToSend }),
      });

      if (!resp.ok || !resp.body) throw new Error("Failed to start stream");

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let textBuffer = "";
      let assistantContent = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        textBuffer += decoder.decode(value, { stream: true });

        let newlineIndex: number;
        while ((newlineIndex = textBuffer.indexOf("\n")) !== -1) {
          let line = textBuffer.slice(0, newlineIndex);
          textBuffer = textBuffer.slice(newlineIndex + 1);

          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (line.startsWith(":") || line.trim() === "") continue;
          if (!line.startsWith("data: ")) continue;

          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") break;

          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content as string | undefined;

            if (content) {
              assistantContent += content;
              setMessages(prev => {
                const last = prev[prev.length - 1];
                if (last?.role === "assistant") {
                  return prev.map((m, i) =>
                    i === prev.length - 1 ? { ...m, content: assistantContent } : m
                  );
                }
                return [...prev, { role: "assistant", content: assistantContent, timestamp: new Date() }];
              });
            }
          } catch {
            textBuffer = line + "\n" + textBuffer;
            break;
          }
        }
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "I apologize, but I'm having trouble connecting right now. Please try again in a moment.",
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    streamChat(input);
    setInput("");
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInput(suggestion);
  };

  const clearChat = () => {
    setMessages([]);
  };

  const copyMessage = (content: string, index: number) => {
    navigator.clipboard.writeText(content);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <>
      {/* Floating Action Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className={cn(
            "fixed h-16 w-16 rounded-full shadow-2xl z-50 transition-all hover:scale-110 group",
            "bg-gradient-to-br from-primary to-primary/80",
            isMobile ? "bottom-4 right-4" : "bottom-6 right-6"
          )}
          size="icon"
        >
          <div className="relative">
            <MessageCircle className="h-7 w-7" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-foreground opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary-foreground"></span>
            </span>
          </div>
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card
          className={cn(
            "fixed shadow-2xl flex flex-col z-50 animate-in slide-in-from-bottom-4 duration-300 border-2",
            isMobile
              ? "inset-0 rounded-none w-full h-full"
              : "bottom-4 right-4 w-[440px] h-[650px] rounded-2xl"
          )}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-primary/10 via-primary/5 to-background">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-primary/20">
                <Bot className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-lg">AgriConnect AI</h3>
                <div className="flex items-center gap-2">
                  <span className="flex h-2 w-2 rounded-full bg-green-500"></span>
                  <p className="text-xs text-muted-foreground">Online & Ready</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {messages.length > 0 && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={clearChat}
                      className="hover:bg-destructive/10 hover:text-destructive h-9 w-9"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Clear conversation</TooltipContent>
                </Tooltip>
              )}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="hover:bg-destructive/10 hover:text-destructive h-9 w-9"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Chat Messages */}
          <ScrollArea ref={scrollRef} className="flex-1 p-4">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center px-4 space-y-6">
                <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5">
                  <Sparkles className="h-16 w-16 text-primary mx-auto" />
                </div>
                <div className="space-y-2">
                  <h4 className="font-bold text-xl">Welcome to AgriConnect AI!</h4>
                  <p className="text-muted-foreground text-sm max-w-xs">
                    Your intelligent farming assistant. Ask me anything about agriculture, weather, markets, or crops!
                  </p>
                </div>

                {/* Suggestion Chips */}
                <div className="w-full space-y-2">
                  <p className="text-xs text-muted-foreground font-medium">Try asking:</p>
                  <div className="grid gap-2">
                    {suggestionQuestions.map((suggestion, idx) => (
                      <Button
                        key={idx}
                        variant="outline"
                        className="justify-start h-auto py-3 px-4 text-left hover:bg-primary/5 hover:border-primary/50 transition-all"
                        onClick={() => handleSuggestionClick(suggestion)}
                      >
                        <Sparkles className="h-3 w-3 mr-2 text-primary flex-shrink-0" />
                        <span className="text-sm">{suggestion}</span>
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={cn(
                      "flex gap-3 animate-in fade-in-0 slide-in-from-bottom-2 duration-300",
                      msg.role === "user" ? "justify-end" : "justify-start"
                    )}
                  >
                    {msg.role === "assistant" && (
                      <div className="flex-shrink-0 mt-1">
                        <div className="p-2 rounded-full bg-primary/20">
                          <Bot className="h-4 w-4 text-primary" />
                        </div>
                      </div>
                    )}

                    <div className={cn(
                      "flex flex-col gap-1",
                      msg.role === "user" ? "items-end" : "items-start"
                    )}>
                      <div className="flex items-center gap-2 px-1">
                        <span className="text-xs font-medium text-muted-foreground">
                          {msg.role === "user" ? "You" : "AgriConnect AI"}
                        </span>
                        <span className="text-xs text-muted-foreground/60">
                          {formatTime(msg.timestamp)}
                        </span>
                      </div>

                      <div className="group relative">
                        <div
                          className={cn(
                            "max-w-[320px] rounded-2xl px-4 py-3 break-words shadow-sm",
                            msg.role === "user"
                              ? "bg-primary text-primary-foreground rounded-tr-sm"
                              : "bg-muted text-foreground rounded-tl-sm"
                          )}
                        >
                          <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                        </div>

                        {msg.role === "assistant" && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="absolute -right-8 top-0 h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => copyMessage(msg.content, idx)}
                          >
                            {copiedIndex === idx ? (
                              <Check className="h-3 w-3 text-green-600" />
                            ) : (
                              <Copy className="h-3 w-3" />
                            )}
                          </Button>
                        )}
                      </div>
                    </div>

                    {msg.role === "user" && (
                      <div className="flex-shrink-0 mt-1">
                        <div className="p-2 rounded-full bg-primary">
                          <User className="h-4 w-4 text-primary-foreground" />
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                {isLoading && (
                  <div className="flex gap-3 animate-in fade-in-0">
                    <div className="flex-shrink-0 mt-1">
                      <div className="p-2 rounded-full bg-primary/20">
                        <Bot className="h-4 w-4 text-primary" />
                      </div>
                    </div>
                    <div className="bg-muted rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin text-primary" />
                      <span className="text-sm text-muted-foreground">Thinking...</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </ScrollArea>

          {/* Input Area */}
          <form onSubmit={handleSubmit} className="p-4 border-t bg-background/95 backdrop-blur">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me anything about farming..."
                  disabled={isLoading}
                  className="pr-10 h-12 rounded-xl border-2 focus-visible:ring-2"
                  autoFocus={!isMobile}
                />
                {input.length > 0 && (
                  <Badge
                    variant="secondary"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs"
                  >
                    {input.length}
                  </Badge>
                )}
              </div>
              <Button
                type="submit"
                size="icon"
                disabled={isLoading || !input.trim()}
                className="shrink-0 h-12 w-12 rounded-xl transition-all hover:scale-105"
              >
                {isLoading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <Send className="h-5 w-5" />
                )}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-2">
              Powered by AI • May occasionally make mistakes
            </p>
          </form>
        </Card>
      )}
    </>
  );
};

export default AIChatbot;
