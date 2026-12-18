'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  Mail,
  RefreshCw,
  Trash2,
  Star,
  CheckCheck,
  Send,
  Building,
  Phone,
  Clock,
  Sparkles,
  ExternalLink,
  Copy,
  Check,
  ShieldCheck,
  Truck,
  FileCheck,
  Search,
  Inbox as InboxIcon
} from 'lucide-react';
import { InboxMessage } from '@/lib/email/types';

export default function InboxPageClient() {
  const [messages, setMessages] = useState<InboxMessage[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<InboxMessage | null>(null);
  const [filter, setFilter] = useState<'all' | 'order' | 'contact' | 'coa_request'>('all');
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isSendingTest, setIsSendingTest] = useState(false);

  const fetchMessages = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await fetch('/api/inbox');
      if (res.ok) {
        const data = await res.json();
        setMessages(data.messages || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const loadInitial = async () => {
      try {
        const res = await fetch('/api/inbox');
        if (res.ok && active) {
          const data = await res.json();
          setMessages(data.messages || []);
        }
      } catch (err) {
        console.error(err);
      }
    };
    loadInitial();
    const interval = setInterval(loadInitial, 4000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  // Derive current message directly during render without extra setState effect
  const activeMessage = selectedMessage || (messages.length > 0 ? messages[0] : null);

  const handleSelectMessage = async (msg: InboxMessage) => {
    setSelectedMessage(msg);
    if (!msg.read) {
      try {
        await fetch('/api/inbox', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: msg.id }),
        });
        setMessages((prev) =>
          prev.map((m) => (m.id === msg.id ? { ...m, read: true } : m))
        );
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await fetch('/api/inbox', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ markAll: true }),
      });
      setMessages((prev) => prev.map((m) => ({ ...m, read: true })));
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleStar = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await fetch('/api/inbox', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ toggleStarId: id }),
      });
      setMessages((prev) =>
        prev.map((m) => (m.id === id ? { ...m, starred: !m.starred } : m))
      );
      if (selectedMessage?.id === id) {
        setSelectedMessage((prev) => (prev ? { ...prev, starred: !prev.starred } : null));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await fetch(`/api/inbox?id=${id}`, { method: 'DELETE' });
      setMessages((prev) => prev.filter((m) => m.id !== id));
      if (selectedMessage?.id === id) {
        const remaining = messages.filter((m) => m.id !== id);
        setSelectedMessage(remaining.length > 0 ? remaining[0] : null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSendTestEmail = async () => {
    try {
      setIsSendingTest(true);
      const res = await fetch('/api/inbox', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Imperial College London Lab',
          email: 'bio.research@imperial.ac.uk',
          phone: '+44 20 7589 5111',
          institution: 'Imperial College London',
          subject: 'Priority Order: 2x Alluvi Retatrutide 40mg Pen Systems',
          compoundInterest: 'Alluvi Retatrutide 40mg Pen',
          message:
            'Testing instant reception in app for support@supplyretat.co.uk. Please confirm batch chromatogram release.',
        }),
      });
      if (res.ok) {
        const data = await res.json();
        await fetchMessages();
        if (data.message) {
          setSelectedMessage(data.message);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSendingTest(false);
    }
  };

  const filteredMessages = messages.filter((m) => {
    if (filter !== 'all' && m.formType !== filter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        m.fromName.toLowerCase().includes(q) ||
        m.fromEmail.toLowerCase().includes(q) ||
        m.subject.toLowerCase().includes(q) ||
        m.bodyText.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const unreadCount = messages.filter((m) => !m.read).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-600 to-blue-700 flex items-center justify-center text-white shadow-lg shadow-cyan-900/40">
            <Mail className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-xl font-bold text-white tracking-tight">
                Zoho Mail Communications Hub
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-950 border border-cyan-700 text-cyan-300 font-mono text-xs font-semibold">
                support@supplyretat.co.uk
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Live In-App Receiver Active · All Website Forms Connected</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleSendTestEmail}
            disabled={isSendingTest}
            className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-2 transition-all shadow-md shadow-cyan-500/20 disabled:opacity-50"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{isSendingTest ? 'Sending...' : 'Transmit Test Form Email'}</span>
          </button>

          <button
            onClick={fetchMessages}
            className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl transition-colors border border-slate-700"
            title="Refresh Mailbox"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin text-cyan-400' : ''}`} />
          </button>
        </div>
      </div>

      {/* Main Mailbox Workspace */}
      <div className="bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl flex flex-col md:flex-row min-h-[640px] overflow-hidden">
        {/* Left Side: Message List */}
        <div className="w-full md:w-5/12 lg:w-4/12 border-r border-slate-800 flex flex-col bg-slate-950/80">
          {/* Search & Tabs */}
          <div className="p-3 border-b border-slate-800 space-y-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search messages, institutions, orders..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1">
                {(['all', 'order', 'contact', 'coa_request'] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setFilter(t)}
                    className={`px-2 py-0.5 rounded text-[11px] capitalize transition-colors ${
                      filter === t
                        ? 'bg-cyan-500/20 text-cyan-300 font-semibold border border-cyan-500/40'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {t === 'coa_request' ? 'COA' : t}
                  </button>
                ))}
              </div>

              {unreadCount > 0 && (
                <button
                  onClick={handleMarkAllRead}
                  className="text-[10px] text-cyan-400 hover:text-cyan-300 font-mono flex items-center gap-1"
                >
                  <CheckCheck className="w-3 h-3" />
                  <span>Mark Read</span>
                </button>
              )}
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto divide-y divide-slate-800/60">
            {filteredMessages.length === 0 ? (
              <div className="py-20 text-center space-y-3 px-4">
                <InboxIcon className="w-10 h-10 text-slate-600 mx-auto" />
                <p className="text-xs text-slate-400">No emails matching filter.</p>
              </div>
            ) : (
              filteredMessages.map((msg) => {
                const isSelected = activeMessage?.id === msg.id;
                const timeFormatted = new Date(msg.createdAt).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                });

                return (
                  <div
                    key={msg.id}
                    onClick={() => handleSelectMessage(msg)}
                    className={`p-3.5 cursor-pointer transition-colors relative flex items-start gap-3 ${
                      isSelected
                        ? 'bg-slate-900/90 border-l-4 border-cyan-500'
                        : 'hover:bg-slate-900/50'
                    } ${!msg.read ? 'bg-slate-900/40' : ''}`}
                  >
                    <div className="pt-1.5 shrink-0">
                      <span
                        className={`block w-2 h-2 rounded-full ${
                          !msg.read ? 'bg-cyan-400 shadow-sm shadow-cyan-400' : 'bg-transparent'
                        }`}
                      />
                    </div>

                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={`text-xs truncate ${
                            !msg.read ? 'font-bold text-white' : 'font-medium text-slate-300'
                          }`}
                        >
                          {msg.fromName}
                        </span>
                        <span
                          suppressHydrationWarning
                          className="text-[10px] font-mono text-slate-500 whitespace-nowrap"
                        >
                          {timeFormatted}
                        </span>
                      </div>

                      <div className="text-xs text-slate-300 font-semibold truncate leading-tight">
                        {msg.subject}
                      </div>

                      <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                        {msg.bodyText.replace(/===.*?===/g, '').trim()}
                      </p>

                      <div className="flex items-center gap-2 pt-1">
                        <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider bg-slate-800 text-cyan-400">
                          {msg.formType.replace('_', ' ')}
                        </span>
                        {msg.institution && (
                          <span className="text-[10px] text-slate-500 truncate max-w-[140px]">
                            {msg.institution}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={(e) => handleToggleStar(msg.id, e)}
                      className="text-slate-600 hover:text-amber-400 pt-0.5 shrink-0 transition-colors"
                      aria-label="Star message"
                    >
                      <Star
                        className={`w-3.5 h-3.5 ${
                          msg.starred ? 'fill-amber-400 text-amber-400' : ''
                        }`}
                      />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Side: Message Detail */}
        <div className="flex-1 flex flex-col bg-slate-900/30 overflow-hidden">
          {activeMessage ? (
            <>
              {/* Header */}
              <div className="p-6 border-b border-slate-800 space-y-4 bg-slate-950/40">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-cyan-950/80 border border-cyan-800 text-cyan-300 text-[10px] font-mono uppercase mb-2">
                      <Sparkles className="w-3 h-3 text-cyan-400" />
                      <span>Form Type: {activeMessage.formType.toUpperCase()}</span>
                    </div>
                    <h2 className="text-lg font-bold text-white tracking-tight">
                      {activeMessage.subject}
                    </h2>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(activeMessage.bodyText);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 2000);
                      }}
                      className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors text-xs flex items-center gap-1.5 border border-slate-800"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400 text-[11px]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span className="text-[11px]">Copy</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => handleDelete(activeMessage.id)}
                      className="p-2 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition-colors border border-slate-800"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-900/90 border border-slate-800 rounded-xl space-y-2 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-mono">
                      <span className="text-slate-400">From:</span>
                      <strong className="text-white font-sans">{activeMessage.fromName}</strong>
                      <span className="text-cyan-400">&lt;{activeMessage.fromEmail}&gt;</span>
                    </div>
                    <div className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-500" />
                      <span suppressHydrationWarning>
                        {new Date(activeMessage.createdAt).toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-800/80">
                    <div className="flex items-center gap-2 font-mono">
                      <span className="text-slate-400">To:</span>
                      <span className="text-emerald-400 font-semibold bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/60">
                        {activeMessage.to}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{activeMessage.zohoDetails || 'Instant Reception Verified'}</span>
                    </div>
                  </div>

                  {(activeMessage.institution || activeMessage.phone) && (
                    <div className="flex flex-wrap items-center gap-4 pt-1 text-[11px] text-slate-400">
                      {activeMessage.institution && (
                        <span className="flex items-center gap-1 text-slate-300">
                          <Building className="w-3 h-3 text-cyan-400" />
                          <span>{activeMessage.institution}</span>
                        </span>
                      )}
                      {activeMessage.phone && (
                        <span className="flex items-center gap-1 text-slate-300">
                          <Phone className="w-3 h-3 text-cyan-400" />
                          <span>{activeMessage.phone}</span>
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Body */}
              <div className="flex-1 p-6 overflow-y-auto space-y-6 text-xs text-slate-200">
                {activeMessage.metadata && Object.keys(activeMessage.metadata).length > 0 && (
                  <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono text-cyan-400 uppercase font-semibold">
                      <span className="flex items-center gap-1.5">
                        <FileCheck className="w-4 h-4 text-cyan-400" />
                        <span>Requisition / Form Data Payload</span>
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      {Object.entries(activeMessage.metadata).map(([key, val]) => (
                        <div key={key} className="p-2.5 bg-slate-900 border border-slate-800 rounded-lg">
                          <span className="text-[10px] font-mono text-slate-400 block uppercase mb-1">
                            {key.replace(/([A-Z])/g, ' $1')}
                          </span>
                          <span className="text-white font-mono break-all font-medium">
                            {typeof val === 'object' ? JSON.stringify(val) : String(val)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="p-4 bg-slate-950/70 border border-slate-800 rounded-xl space-y-3">
                  <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                    Email Transmission Body:
                  </div>
                  <pre className="font-sans whitespace-pre-wrap leading-relaxed text-slate-200 text-xs sm:text-sm">
                    {activeMessage.bodyText}
                  </pre>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={`mailto:${activeMessage.fromEmail}?subject=Re: ${encodeURIComponent(
                      activeMessage.subject
                    )}&body=${encodeURIComponent(`Dear ${activeMessage.fromName},\n\nThank you for contacting SUPPLY-RETA regarding your laboratory inquiry.\n\n`)}`}
                    className="px-4 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl transition-all shadow-md flex items-center gap-2"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Direct Reply to Researcher ({activeMessage.fromEmail})</span>
                  </a>

                  <div className="text-[11px] font-mono text-slate-500 flex items-center gap-1.5 ml-auto">
                    <Truck className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Royal Mail Special Delivery 1:00 PM Logistics</span>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-3">
              <InboxIcon className="w-12 h-12 text-slate-600" />
              <h3 className="text-sm font-bold text-white">Select an Email</h3>
              <p className="text-xs text-slate-400 max-w-xs">
                Select an inbound form email from the left column to inspect its details.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
