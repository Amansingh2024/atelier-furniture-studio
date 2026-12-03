'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot,
  Send,
  X,
  ArrowUpRight,
  Plus,
  Check,
  MessageCircle,
} from 'lucide-react';
import {
  FURNITURE_PIECES,
  MATERIAL_PILLARS,
  SHOWROOMS,
  type FurniturePiece,
} from '@/data/furniture';
import { useShortlist, type ShortlistEntry } from '@/components/shortlist-provider';
import { cn, assetPath } from '@/lib/utils';

// Default atelier WhatsApp concierge number (international format without +)
const WHATSAPP_NUMBER = '390289412240';

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  pieces?: FurniturePiece[];
  showContactLink?: boolean;
  showWhatsAppLink?: boolean;
}

const QUICK_PROMPTS = [
  'Suggest a lounge chair',
  'Available colors & finishes',
  'Custom sizes & lead time',
  'Showroom locations',
];

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.002 3C8.832 3 3 8.832 3 16c0 2.304.604 4.55 1.752 6.526L3.1 28.9l6.544-1.618A12.94 12.94 0 0 0 16.002 29C23.168 29 29 23.168 29 16S23.168 3 16.002 3Zm0 23.62a10.58 10.58 0 0 1-5.402-1.482l-.388-.23-3.882.96.986-3.784-.252-.398A10.57 10.57 0 0 1 5.38 16c0-5.856 4.764-10.62 10.622-10.62 5.856 0 10.62 4.764 10.62 10.62 0 5.856-4.764 10.62-10.62 10.62Zm5.826-7.958c-.32-.16-1.89-.932-2.182-1.038-.294-.106-.506-.16-.72.16-.212.32-.824 1.038-1.01 1.252-.186.212-.372.24-.692.08-.32-.16-1.35-.498-2.572-1.588-.95-.848-1.592-1.894-1.778-2.214-.186-.32-.02-.492.14-.652.144-.144.32-.372.48-.558.16-.186.212-.32.32-.532.106-.212.054-.398-.026-.558-.08-.16-.72-1.734-.986-2.374-.26-.624-.524-.54-.72-.55-.186-.01-.398-.01-.61-.01-.212 0-.558.08-.85.398-.294.32-1.118 1.092-1.118 2.662 0 1.57 1.144 3.088 1.304 3.302.16.212 2.25 3.436 5.452 4.818.762.328 1.356.524 1.82.672.764.242 1.46.208 2.01.126.614-.092 1.89-.772 2.156-1.518.266-.746.266-1.384.186-1.518-.08-.134-.294-.212-.614-.372Z" />
    </svg>
  );
}

function buildWhatsAppUrl(shortlist: ShortlistEntry[]): string {
  if (shortlist.length === 0) {
    const msg =
      'Hello Atelier Studio, I would like to inquire about your furniture collection and private viewing options.';
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  }

  const lines = shortlist.map(
    (entry) =>
      `- ${entry.quantity}x ${entry.piece.name} (${entry.swatchName})`
  );
  const msg = `Hello Atelier Studio, I would like a specification dossier & consultation for:\n${lines.join(
    '\n'
  )}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

function generateAtelierReply(
  rawQuery: string,
  shortlist: ShortlistEntry[]
): Omit<ChatMessage, 'id' | 'role'> {
  const q = rawQuery.toLowerCase().trim();

  // Check for specific furniture piece names
  const directPiece = FURNITURE_PIECES.find(
    (p) =>
      q.includes(p.name.toLowerCase()) ||
      q.includes(p.id.split('-')[0])
  );
  if (directPiece) {
    const finishes = directPiece.swatches.map((s) => s.name).join(', ');
    return {
      text: `${directPiece.name} (${directPiece.collection}) — ${directPiece.description}\n\nDimensions: ${directPiece.dimensions}\nFinishes: ${finishes}\nLead time: ${directPiece.leadTime}.`,
      pieces: [directPiece],
      showContactLink: true,
    };
  }

  // Greetings
  if (/^(hi|hello|hey|namaste|hii|hola|good\s)/.test(q)) {
    return {
      text: 'Welcome to Atelier Studio. I can help you explore seating, dining tables, finish swatches, custom dimensions, or connect you directly with our showroom team.',
      pieces: [FURNITURE_PIECES[0], FURNITURE_PIECES[2]],
    };
  }

  // Chairs / seating / sofa
  if (
    /(chair|kursi|seating|lounge|sofa|couch|living|dikhao|suggest|recommend)/.test(
      q
    )
  ) {
    const wantsSofa = /(sofa|couch|living)/.test(q);
    const wantsDining = /(dining|vespera)/.test(q);
    const matched = wantsSofa
      ? FURNITURE_PIECES.filter((p) => p.id === 'sora-modular-sofa')
      : wantsDining
      ? FURNITURE_PIECES.filter(
          (p) => p.category === 'Dining' || p.id === 'arcadia-dining-table'
        )
      : FURNITURE_PIECES.filter((p) => p.category === 'Seating');

    return {
      text: wantsSofa
        ? 'For living spaces, the Sora Modular Sofa pairs Belgian linen or moss mohair with a recessed walnut plinth. You can switch its colors live in the Collection section.'
        : 'Here are our signature seating editions. Click any color dot in the Collection grid to preview finishes live, or add a piece directly below:',
      pieces: matched.slice(0, 2),
    };
  }

  // Tables
  if (/(table|travertine|monolith|arcadia|coffee|dining)/.test(q)) {
    const tables = FURNITURE_PIECES.filter((p) => p.category === 'Tables');
    return {
      text: 'We craft both stone and solid-oak tables: the Monolith Travertine Table (Tivoli limestone) and the Arcadia Dining Table (quarter-sawn white oak or smoked walnut).',
      pieces: tables,
    };
  }

  // Colors / finishes / materials
  if (
    /(color|colour|finish|swatch|wood|oak|walnut|linen|boucle|stone|material|rang)/.test(
      q
    )
  ) {
    return {
      text: `Every edition is offered in curated architectural finishes:\n• Timber: ${MATERIAL_PILLARS[0].origin}\n• Textiles: Belgian flax linen, virgin wool bouclé & Tuscan saddle leather\n• Stone: Honed Tivoli travertine & Pietra Grey\n\nClick any circular color dot on a furniture card to preview that finish immediately.`,
      showContactLink: true,
    };
  }

  // Custom / dimensions / lead time / shipping / CAD
  if (
    /(custom|size|dimension|lead|time|ship|delivery|cad|bim|revit|trade|sample)/.test(
      q
    )
  ) {
    return {
      text: 'All pieces are made to order (typically 4–10 weeks depending on joinery & stone). Dining tables and sofas can be customized in 10 cm increments, and we ship complimentary swatch boxes + 2D/3D CAD/BIM files within 48 hours.',
      showContactLink: true,
      showWhatsAppLink: true,
    };
  }

  // Showrooms / contact / whatsapp / price / quote
  if (
    /(showroom|address|location|milan|kyoto|new york|contact|whatsapp|phone|price|cost|kitne|rate|quote)/.test(
      q
    )
  ) {
    const roomSummary = SHOWROOMS.map((s) => `${s.city}: ${s.address}`).join(
      '\n'
    );
    return {
      text: `Our editions are crafted by commission—no standard retail pricing is listed online. Our concierges prepare tailored dossiers for private & trade projects:\n\n${roomSummary}`,
      showContactLink: true,
      showWhatsAppLink: true,
    };
  }

  // Shortlist check
  if (/(shortlist|saved|selected|cart)/.test(q)) {
    if (shortlist.length === 0) {
      return {
        text: 'Your shortlist is currently empty. Add any chair, sofa, or table from the Collection section and you can send it straight to WhatsApp or our Contact page.',
      };
    }
    const items = shortlist
      .map((s) => `• ${s.quantity}× ${s.piece.name} (${s.swatchName})`)
      .join('\n');
    return {
      text: `You have ${shortlist.reduce(
        (a, b) => a + b.quantity,
        0
      )} shortlisted edition(s):\n${items}`,
      showContactLink: true,
      showWhatsAppLink: true,
    };
  }

  // Fallback intelligent response
  return {
    text: 'I can help with furniture recommendations, finish swatches, custom dimensions, CAD/BIM files, or showroom appointments. Would you like to explore our seating, tables, or message our team directly on WhatsApp?',
    pieces: [FURNITURE_PIECES[0], FURNITURE_PIECES[2]],
    showContactLink: true,
    showWhatsAppLink: true,
  };
}

export function FloatingConcierge() {
  const { shortlist, addToShortlist } = useShortlist();
  const [chatOpen, setChatOpen] = React.useState(false);
  const [input, setInput] = React.useState('');
  const [isTyping, setIsTyping] = React.useState(false);
  const [addedId, setAddedId] = React.useState<string | null>(null);
  const [messages, setMessages] = React.useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Hello — I am your Studio AI Concierge. Ask me about our chairs, sofas, finish colors, custom dimensions, or showroom appointments.',
    },
  ]);

  const scrollRef = React.useRef<HTMLDivElement | null>(null);
  const whatsappUrl = React.useMemo(
    () => buildWhatsAppUrl(shortlist),
    [shortlist]
  );

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, chatOpen]);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setChatOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const sendPrompt = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    window.setTimeout(() => {
      const reply = generateAtelierReply(trimmed, shortlist);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          ...reply,
        },
      ]);
      setIsTyping(false);
    }, 360);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendPrompt(input);
  };

  const handleQuickAdd = (piece: FurniturePiece) => {
    addToShortlist(piece, piece.swatches[0].name);
    setAddedId(piece.id);
    window.setTimeout(() => {
      setAddedId((cur) => (cur === piece.id ? null : cur));
    }, 1200);
  };

  return (
    <div className="fixed right-[calc(1rem+env(safe-area-inset-right))] bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 flex flex-col items-end gap-3 sm:right-5 sm:bottom-5">
      {/* AI Concierge Popover Window */}
      <AnimatePresence>
        {chatOpen && (
          <motion.section
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Studio AI Concierge"
            className="flex h-[min(470px,calc(100dvh-7.5rem))] w-[calc(100vw-2rem)] max-w-[380px] flex-col overflow-hidden border border-zinc-200 bg-[#faf9f6] text-zinc-950 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900/80">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-950 text-[11px] font-semibold tracking-wider text-white dark:bg-zinc-100 dark:text-zinc-950">
                  AI
                </span>
                <div>
                  <p className="text-xs font-normal uppercase tracking-[0.16em]">
                    AI Concierge
                  </p>
                  <p className="text-[10px] font-light text-emerald-700 dark:text-emerald-400">
                    Atelier Assistant · Online
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Close AI chat"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-300 text-zinc-600 transition-colors hover:border-zinc-950 hover:text-zinc-950 dark:border-zinc-700 dark:text-zinc-300"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-4"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    'flex flex-col gap-2',
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  )}
                >
                  <div
                    className={cn(
                      'max-w-[88%] whitespace-pre-line px-3.5 py-2.5 text-xs leading-relaxed',
                      msg.role === 'user'
                        ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                        : 'border border-zinc-200 bg-white font-light text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200'
                    )}
                  >
                    {msg.text}
                  </div>

                  {/* Recommended Piece Mini Cards */}
                  {msg.pieces && msg.pieces.length > 0 && (
                    <div className="w-[88%] space-y-2">
                      {msg.pieces.map((piece) => {
                        const isAdded = addedId === piece.id;
                        return (
                          <div
                            key={piece.id}
                            className="group flex items-center justify-between gap-2.5 border border-zinc-200 bg-white p-2 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600"
                          >
                            <div className="flex items-center gap-2.5">
                              <div className="h-11 w-14 shrink-0 overflow-hidden">
                                <img
                                  src={assetPath(piece.swatches[0].image)}
                                  alt={piece.name}
                                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                                />
                              </div>
                              <div className="min-w-0">
                                <p className="truncate text-xs font-normal">
                                  {piece.name}
                                </p>
                                <p className="truncate text-[10px] font-light text-zinc-500">
                                  {piece.swatches.length} finishes · {piece.category}
                                </p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleQuickAdd(piece)}
                              className={cn(
                                'inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] uppercase tracking-[0.1em]',
                                isAdded
                                  ? 'border-emerald-700 bg-emerald-700 text-white'
                                  : 'border-zinc-300 hover:border-zinc-950 dark:border-zinc-700'
                              )}
                            >
                              {isAdded ? (
                                <Check className="h-3 w-3" />
                              ) : (
                                <Plus className="h-3 w-3" />
                              )}
                              <span>{isAdded ? 'Added' : 'Save'}</span>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Helpful Quick Links */}
                  {(msg.showContactLink || msg.showWhatsAppLink) && (
                    <div className="flex flex-wrap gap-2">
                      {msg.showWhatsAppLink && (
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-white transition-opacity hover:opacity-90"
                        >
                          <MessageCircle className="h-3 w-3" />
                          <span>Chat on WhatsApp</span>
                        </a>
                      )}
                      {msg.showContactLink && (
                        <Link
                          href="/contact"
                          onClick={() => setChatOpen(false)}
                          className="inline-flex items-center gap-1 rounded-full border border-zinc-300 bg-white px-3 py-1 text-[10px] uppercase tracking-[0.12em] text-zinc-800 transition-colors hover:border-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
                        >
                          <span>Contact Page</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="inline-flex items-center gap-1 border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400 [animation-delay:120ms]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400 [animation-delay:240ms]" />
                </div>
              )}
            </div>

            {/* Suggested Prompt Chips */}
            <div className="flex gap-1.5 overflow-x-auto border-t border-zinc-200/80 bg-white/70 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900/40">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendPrompt(prompt)}
                  className="shrink-0 rounded-full border border-zinc-300 bg-white px-2.5 py-1 text-[10px] text-zinc-700 transition-colors hover:border-zinc-950 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-zinc-200 bg-white px-3 py-2.5 dark:border-zinc-800 dark:bg-zinc-950"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask AI about chairs, colors, sizes..."
                aria-label="Ask Studio AI Concierge"
                className="flex-1 bg-transparent text-base outline-none placeholder:text-zinc-400 sm:text-xs"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-950 text-white transition-opacity disabled:opacity-35 dark:bg-zinc-100 dark:text-zinc-950"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Action Buttons Stack: AI Assistant + Direct WhatsApp */}
      <div className="flex items-center gap-2.5">
        {/* AI Symbol Toggle Button */}
        <button
          type="button"
          onClick={() => setChatOpen((prev) => !prev)}
          aria-expanded={chatOpen}
          aria-label="Toggle Studio AI chat"
          className="group inline-flex h-12 items-center gap-2 rounded-full border border-zinc-300 bg-white pr-4 pl-2 text-xs uppercase tracking-[0.14em] text-zinc-950 shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:hover:border-zinc-300"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950">
            <Bot className="h-4 w-4" />
            <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-zinc-900" />
          </span>
          <span className="font-medium tracking-[0.12em]">
            {chatOpen ? 'Close AI' : 'AI'}
          </span>
        </button>

        {/* Direct WhatsApp Symbol Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="Chat directly on WhatsApp"
          aria-label="Chat directly on WhatsApp"
          className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#20BD5A] focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
        >
          <WhatsAppIcon className="h-6 w-6" />
          <span className="pointer-events-none absolute right-14 whitespace-nowrap rounded-full bg-zinc-950 px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100">
            WhatsApp Concierge
          </span>
        </a>
      </div>
    </div>
  );
}

