/**
 * src/components/AIChatBot.jsx
 * MedikaGuard ID — AI Clinical Assistant Chatbot.
 */
'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  MessageSquare,
  Send,
  RefreshCw,
  AlertTriangle,
  Bot,
  User,
  ShieldCheck,
} from 'lucide-react';
import { sendChatMessage } from '@/lib/aiApi';

const BOT_NAME = 'MedikaGuard AI';

function UserBubble({ text }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[85%] rounded-md bg-[var(--brand-clinical)] text-white px-3.5 py-2.5 text-xs leading-relaxed shadow-xs whitespace-pre-wrap dark:text-[#0b0f17]">
        {text}
      </div>
    </div>
  );
}

function BotBubble({ text, isTyping }) {
  if (isTyping) {
    return (
      <div className="flex items-start gap-2">
        <div className="w-6 h-6 rounded bg-[var(--surface-subtle)] border border-[var(--border-hairline)] flex items-center justify-center text-[var(--brand-clinical)] shrink-0 mt-0.5">
          <Bot size={13} strokeWidth={1.75} />
        </div>
        <div className="rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)] px-3.5 py-2.5 text-xs text-[var(--text-secondary)] shadow-xs">
          <span className="inline-flex items-center gap-1 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-clinical)] animate-bounce" style={{ animationDelay: '0ms' }} />
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-clinical)] animate-bounce" style={{ animationDelay: '150ms' }} />
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-clinical)] animate-bounce" style={{ animationDelay: '300ms' }} />
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-2">
      <div className="w-6 h-6 rounded bg-[var(--surface-subtle)] border border-[var(--border-hairline)] flex items-center justify-center text-[var(--brand-clinical)] shrink-0 mt-0.5">
        <Bot size={13} strokeWidth={1.75} />
      </div>
      <div className="max-w-[88%] rounded-md bg-[var(--surface-subtle)] border border-[var(--border-hairline)] px-3.5 py-2.5 text-xs text-[var(--text-primary)] leading-relaxed shadow-xs whitespace-pre-wrap">
        {text}
      </div>
    </div>
  );
}

function ContextPill({ scanContext }) {
  if (!scanContext?.data) return null;
  const { drug_name } = scanContext.data;
  return (
    <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[10px] font-mono bg-white/10 text-white border border-white/20">
      <ShieldCheck size={11} strokeWidth={2} />
      <span className="truncate max-w-[12rem]">Konteks: {drug_name}</span>
    </div>
  );
}

export default function AIChatBot({ scanContext, initialQuestion = null }) {
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      content:
        scanContext?.data
          ? `Halo, saya siap membantu menjawab pertanyaan klinis seputar **${scanContext.data.drug_name}**.\n\nSilakan tanyakan mengenai aturan dosis, kemungkinan efek samping, atau interaksi obat.`
          : `Halo, saya asisten konsultasi digital **${BOT_NAME}**.\n\nSilakan lakukan pemindaian kemasan obat atau pilih sediaan di katalog untuk memulai konsultasi berbantuan inferensi cerdas.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState(null);

  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    if (initialQuestion) {
      setInput(initialQuestion);
      inputRef.current?.focus();
    }
  }, [initialQuestion]);

  const sendMessage = useCallback(
    async (overrideText) => {
      const userText = (overrideText || input).trim();
      if (!userText || isTyping) return;

      const newHistory = [...messages, { role: 'user', content: userText }];
      setMessages(newHistory);
      setInput('');
      setIsTyping(true);
      setError(null);

      try {
        const historyForApi = newHistory.map((m) => ({
          role: m.role === 'bot' ? 'model' : 'user',
          parts: [{ text: m.content }],
        }));

        const botReply = await sendChatMessage(userText, historyForApi, scanContext);
        setMessages((prev) => [...prev, { role: 'bot', content: botReply }]);
      } catch (err) {
        setError(err.message);
        setMessages((prev) => [
          ...prev,
          {
            role: 'bot',
            content: `Terjadi kendala koneksi: ${err.message}\n\nPastikan server backend aktif dan terhubung.`,
          },
        ]);
      } finally {
        setIsTyping(false);
        setTimeout(() => inputRef.current?.focus(), 100);
      }
    },
    [input, isTyping, messages, scanContext]
  );

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([
      {
        role: 'bot',
        content: scanContext?.data
          ? `Percakapan baru dimulai. Tanyakan apa saja mengenai sediaan **${scanContext.data.drug_name}**.`
          : `Percakapan baru dimulai. Silakan ajukan pertanyaan seputar informasi obat.`,
      },
    ]);
    setError(null);
  };

  return (
    <div className="flex flex-col rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] shadow-xs overflow-hidden h-[540px]">
      {/* ── Header ── */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border-hairline)] bg-[var(--brand-clinical)] text-white">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded bg-white/15 flex items-center justify-center font-bold text-xs">
            <Bot size={15} strokeWidth={2} />
          </div>
          <div>
            <p className="text-xs font-bold leading-tight">{BOT_NAME}</p>
            <span className="text-[10px] opacity-80 font-mono">
              {isTyping ? 'Menyusun tanggapan…' : 'Siap berkonsultasi'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ContextPill scanContext={scanContext} />
          <button
            type="button"
            onClick={clearChat}
            className="p-1 rounded bg-white/10 hover:bg-white/20 transition-colors text-white"
            title="Mulai percakapan baru"
            aria-label="Mulai percakapan baru"
          >
            <RefreshCw size={13} strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* ── Error Banner ── */}
      {error && (
        <div className="px-4 py-2 bg-amber-50 dark:bg-amber-950/30 border-b border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
          <AlertTriangle size={14} strokeWidth={2} className="shrink-0 text-amber-600 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* ── Messages Area ── */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.map((msg, idx) =>
          msg.role === 'user' ? (
            <UserBubble key={idx} text={msg.content} />
          ) : (
            <BotBubble key={idx} text={msg.content} />
          )
        )}
        {isTyping && <BotBubble isTyping />}
        <div ref={bottomRef} />
      </div>

      {/* ── Input Area ── */}
      <div className="border-t border-[var(--border-hairline)] p-2.5 bg-[var(--surface-subtle)]">
        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ketik pertanyaan medis (Enter untuk kirim)..."
            className="flex-1 min-h-[40px] px-3 text-xs bg-[var(--surface-card)] text-[var(--text-primary)] rounded border border-[var(--border-hairline)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--brand-clinical)] focus:ring-1 focus:ring-[var(--brand-clinical)]"
          />
          <button
            type="button"
            onClick={() => sendMessage()}
            disabled={!input.trim() || isTyping}
            className="min-h-[40px] min-w-[40px] p-2 rounded bg-[var(--brand-clinical)] text-white hover:bg-[var(--brand-clinical-hover)] disabled:opacity-40 transition-colors flex items-center justify-center"
            aria-label="Kirim pesan"
          >
            <Send size={14} strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  );
}
