"use client";

import { useLayoutEffect, useRef, useState } from "react";
import type { ConversationMessage } from "@guangmo/domain";
import { mockConversationService } from "@/services/mock-conversation-service";
import { MessageComposer } from "./message-composer";

export function ConversationWorkspace() {
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<ConversationMessage[]>([]);
  const [sendState, setSendState] = useState<"idle" | "sending" | "failed">("idle");
  const conversationId = useRef<string | null>(null);
  const sendInFlight = useRef(false);
  const logRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const log = logRef.current;
    if (log && messages.length) log.scrollTop = log.scrollHeight;
  }, [messages]);

  async function handleSend() {
    const content = draft.trim();
    if (!content || sendInFlight.current) return;

    // 两次提交可能发生在按钮禁用态渲染之前。
    sendInFlight.current = true;
    setSendState("sending");
    try {
      if (!conversationId.current) {
        const conversation = await mockConversationService.createConversation();
        conversationId.current = conversation.id;
      }
      const turn = await mockConversationService.sendMessage({
        conversationId: conversationId.current,
        content,
      });
      setMessages(previous => [...previous, ...turn]);
      setDraft(current => current === draft ? "" : current);
      setSendState("idle");
    } catch {
      setSendState("failed");
    } finally {
      sendInFlight.current = false;
    }
  }

  return (
    <div className="mx-auto grid h-full w-full max-w-conversation grid-rows-[minmax(0,1fr)_auto] gap-(--space-4)">
      <div
        ref={logRef}
        role="log"
        aria-label="对话记录"
        tabIndex={0}
        className="min-w-0 overflow-y-auto overscroll-y-contain focus-visible:control-focus"
      >
        {messages.length === 0 ? (
          <h1>你好，我是广莫。你现在最想理清或推进什么？</h1>
        ) : (
          <>
            <h1 className="sr-only">对话</h1>
            <ol className="grid gap-(--space-4)">
              {messages.map(message => (
                <li key={message.id} className="min-w-0">
                  <p className="detail text-secondary">{message.role === "user" ? "你" : "广莫"}</p>
                  <p className="whitespace-pre-wrap wrap-anywhere leading-(--leading-loose)">{message.content}</p>
                </li>
              ))}
            </ol>
          </>
        )}
      </div>
      <div>
        {sendState === "failed" && <p role="alert">消息发送失败，请重试。</p>}
        <MessageComposer
          value={draft}
          onValueChange={setDraft}
          onSend={handleSend}
          sending={sendState === "sending"}
        />
      </div>
    </div>
  );
}
