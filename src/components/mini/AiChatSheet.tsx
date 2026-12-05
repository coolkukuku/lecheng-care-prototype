import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";
import { ArrowUp, ArrowUpRight, FileText, Layers2, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePrototype } from "@/context/prototype-context";
import { assistantReply, type AssistantSource } from "@/lib/assistant-reply";

interface Message { id: number; role: "user" | "assistant"; text: string; sources: AssistantSource[] }

export function AiChatSheet({ open, onOpenChange, container }: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  container: HTMLDivElement | null;
}) {
  const { reports, compareRecords, medications, push } = usePrototype();
  const reducedMotion = useReducedMotion();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [pending, setPending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const counter = useRef(0);
  const pendingRef = useRef(false);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  useEffect(() => {
    if (open) scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: reducedMotion ? "instant" : "smooth" });
  }, [messages, pending, open, reducedMotion]);

  const send = (value: string) => {
    const question = value.trim();
    if (!question || pendingRef.current) return;
    pendingRef.current = true;
    const previous = [...messages].reverse().find((m) => m.role === "user")?.text ?? "";
    const answer = assistantReply(question, { reports, compareRecords, medications }, previous);
    setMessages((items) => [...items, { id: ++counter.current, role: "user", text: question, sources: [] }]);
    setInput("");
    setPending(true);
    timer.current = setTimeout(() => {
      setMessages((items) => [...items, { id: ++counter.current, role: "assistant", ...answer }]);
      pendingRef.current = false;
      setPending(false);
    }, 450);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal container={container}>
        <Dialog.Overlay className="absolute inset-0 z-50 bg-ink/25 backdrop-blur-[2px]" />
        <Dialog.Content aria-describedby={undefined} onOpenAutoFocus={(event) => event.preventDefault()} className="absolute inset-x-0 bottom-0 z-50 h-1/2 outline-none">
          <MotionConfig reducedMotion="user">
            <motion.div initial={{ y: reducedMotion ? 0 : 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: "spring", damping: 30, stiffness: 300 }} className="assistant-sheet flex h-full flex-col overflow-hidden rounded-t-[24px] border-t border-border bg-card text-foreground">
              <motion.div drag="y" dragConstraints={{ top: 0, bottom: 0 }} dragElastic={0.15} onDragEnd={(_, info) => { if (info.offset.y > 40 || info.velocity.y > 350) onOpenChange(false); }} className="flex h-5 shrink-0 touch-none items-center justify-center cursor-grab" aria-hidden="true">
                <span className="h-1 w-9 rounded-full bg-border" />
              </motion.div>
              <header className="flex shrink-0 items-center justify-between border-b border-border/60 px-5 pb-3">
                <div className="flex items-center gap-2.5">
                  <div><Dialog.Title className="text-[16px] font-semibold text-ink">AI 小助手</Dialog.Title></div>
                </div>
                <Dialog.Close asChild><Button variant="ghost" size="icon" aria-label="关闭AI对话" title="关闭" className="rounded-full text-muted-foreground"><X /></Button></Dialog.Close>
              </header>
              <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4" role="log" aria-label="AI对话记录" aria-live="polite">
                {messages.length === 0 ? <div>
                  <p className="text-[19px] font-semibold leading-relaxed text-ink">让健康记录，<br />更容易读懂。</p>
                  <p className="mt-1 text-[12px] text-muted-foreground">想了解哪份病历，或哪次比对？</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {[{ text: "查看最近病历", icon: FileText }, { text: "查看比对记录", icon: Layers2 }].map(({ text, icon: Icon }) => <Button key={text} variant="outline" onClick={() => send(text)} className="h-9 rounded-lg px-3 text-[12px] shadow-none"><Icon />{text}</Button>)}
                  </div>
                </div> : <div className="space-y-4">{messages.map((message) => <div key={message.id} className={message.role === "user" ? "ml-8 flex justify-end" : "mr-2"}>
                  <div className={message.role === "user" ? "max-w-full rounded-2xl rounded-br-sm bg-secondary px-3 py-2 text-[14px] leading-6" : "text-[14px] leading-6"}>
                    {message.role === "assistant" && <div className="mb-1 flex items-center gap-1.5 text-[10px] font-medium text-primary"><Sparkles className="h-3 w-3" />AI 小助手</div>}
                    <p className="whitespace-pre-line break-words">{message.text}</p>
                    {message.sources.map((source) => <Button key={source.id} variant="link" onClick={() => { onOpenChange(false); push(source.kind === "report" ? { name: "reportDetail", reportId: source.id } : { name: "aiCompareHistory" }); }} className="mt-2 h-auto max-w-full justify-start gap-1 p-0 text-left text-[12px] whitespace-normal"><FileText className="shrink-0" />{source.title}<ArrowUpRight className="shrink-0" /></Button>)}
                  </div>
                </div>)}</div>}
                {pending && <p className="mt-3 text-[12px] text-muted-foreground" role="status">正在查阅记录…</p>}
              </div>
              <form className="shrink-0 border-t border-border/60 px-4 pb-3 pt-2" onSubmit={(event) => { event.preventDefault(); send(input); }}>
                <div className="flex min-h-11 items-center gap-2 rounded-full border border-border bg-background py-1 pl-4 pr-1">
                  <input aria-label="询问病历或比对记录" value={input} onChange={(event) => setInput(event.target.value)} placeholder="询问病历或比对记录…" maxLength={500} className="min-w-0 flex-1 bg-transparent text-[14px] outline-none placeholder:text-muted-foreground" />
                  <Button type="submit" size="icon" disabled={!input.trim() || pending} aria-label="发送消息" title="发送" className="h-9 w-9 shrink-0 rounded-full shadow-none"><ArrowUp /></Button>
                </div>
                <p className="mt-1.5 text-center text-[10px] text-muted-foreground">仅供参考，不替代医生诊断</p>
              </form>
            </motion.div>
          </MotionConfig>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
