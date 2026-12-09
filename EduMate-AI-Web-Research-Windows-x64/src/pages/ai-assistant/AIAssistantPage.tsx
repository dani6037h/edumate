import { useEffect, useRef, useState } from 'react';
import { store } from '../../store/appStore';
import { useAppStore } from '../../store/useAppStore';
import type { ChatMessage, Conversation } from '../../types';
import { Button } from '../../components/ui/Button';
import { MarkdownRenderer } from '../../components/ui/MarkdownRenderer';
import { Select, Textarea } from '../../components/ui/Input';
import { generateId } from '../../utils/helpers';
import { cn } from '../../utils/classNames';
import {
  MessageSquare, Plus, Send, Trash2, Bot, User, Loader2, Copy, RefreshCw,
  Sparkles, Eraser, History,
} from 'lucide-react';

type ApiStatus = 'checking' | 'ready' | 'not-configured' | 'offline';
type TutorSource = { title: string; url: string; domain?: string };
type TutorApiResponse = { answer?: string; sources?: TutorSource[]; error?: string; mode?: string };

function sourceAppendix(sources: TutorSource[] = []): string {
  const valid = sources.filter(source => {
    try { return ['https:', 'http:'].includes(new URL(source.url).protocol); } catch { return false; }
  }).slice(0, 10);
  if (!valid.length) return '';
  return `\n\n---\n**منابع وبی بررسی‌شده:**\n${valid.map(source => `- [${source.title.replace(/[\[\]<>]/g, '')}](${source.url})${source.domain ? ` — ${source.domain}` : ''}`).join('\n')}`;
}

async function requestTutorAnswer(args: {
  message: string;
  history: Array<{ role: 'user' | 'assistant'; content: string }>;
}): Promise<string> {
  const response = await fetch('/api/ai/research', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({
      message: args.message,
      history: args.history,
    }),
    signal: AbortSignal.timeout(100_000),
  });
  const data = await response.json().catch(() => ({})) as TutorApiResponse;
  if (!response.ok) throw new Error(data.error || 'ارتباط با سرویس پاسخ‌گویی ناموفق بود.');
  if (!data.answer?.trim()) throw new Error('پاسخ معتبری از سرویس دریافت نشد. دوباره تلاش کن.');
  return `${data.answer.trim()}${sourceAppendix(data.sources)}`;
}

export function AIAssistantPage() {
  const state = useAppStore();
  const conversations = state.conversations;
  const [activeConversationId, setActiveConversationId] = useState<string | null>(() => store.getState().conversations[0]?.id ?? null);
  const [message, setMessage] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedMessageId, setCopiedMessageId] = useState<string | null>(null);
  const [apiStatus, setApiStatus] = useState<ApiStatus>('checking');
  const [historyOpen, setHistoryOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const activeConversation = conversations.find(conversation => conversation.id === activeConversationId) ?? null;

  useEffect(() => {
    let alive = true;
    fetch('/api/health', { cache: 'no-store' })
      .then(response => response.json())
      .then(data => {
        if (alive) setApiStatus(data?.configured ? 'ready' : 'not-configured');
      })
      .catch(() => { if (alive) setApiStatus('offline'); });
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    if (!activeConversationId && conversations.length > 0) setActiveConversationId(conversations[0].id);
  }, [activeConversationId, conversations]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'end',
    });
  }, [activeConversation?.messages, isGenerating]);

  const createNewConversation = () => {
    if (isGenerating) return;
    const now = new Date().toISOString();
    const conversation: Conversation = { id: generateId(), title: 'گفتگوی جدید', messages: [], createdAt: now, updatedAt: now };
    store.addConversation(conversation);
    setActiveConversationId(conversation.id);
    setMessage('');
  };

  const deleteConversation = (id: string) => {
    if (isGenerating) return;
    if (!window.confirm('این گفتگو برای همیشه حذف شود؟')) return;
    store.deleteConversation(id);
    if (activeConversationId === id) setActiveConversationId(store.getState().conversations[0]?.id ?? null);
  };

  const clearConversation = () => {
    if (!activeConversation || isGenerating) return;
    if (!window.confirm('تمام پیام‌های این گفتگو پاک شوند؟ عنوان گفتگو به حالت اولیه برمی‌گردد.')) return;
    store.updateConversation(activeConversation.id, { title: 'گفتگوی جدید', messages: [], updatedAt: new Date().toISOString() });
    setMessage('');
  };

  const addAssistantMessage = (conversationId: string, content: string) => {
    const current = store.getState().conversations.find(item => item.id === conversationId);
    if (!current) return;
    const assistantMessage: ChatMessage = { id: generateId(), role: 'assistant', content, timestamp: new Date().toISOString() };
    store.updateConversation(conversationId, { messages: [...current.messages, assistantMessage], updatedAt: new Date().toISOString() });
  };

  const sendMessage = async (rawMessage = message) => {
    const content = rawMessage.trim();
    if (!content || isGenerating) return;
    let conversationId = activeConversationId;
    let conversation = conversationId
      ? store.getState().conversations.find(item => item.id === conversationId) ?? null
      : null;
    if (!conversation) {
      const now = new Date().toISOString();
      conversation = { id: generateId(), title: content.slice(0, 36) + (content.length > 36 ? '…' : ''), messages: [], createdAt: now, updatedAt: now };
      store.addConversation(conversation);
      conversationId = conversation.id;
      setActiveConversationId(conversationId);
    }

    const history = conversation.messages.slice(-8).map(item => ({ role: item.role, content: item.content }));
    const userMessage: ChatMessage = { id: generateId(), role: 'user', content, timestamp: new Date().toISOString() };
    store.updateConversation(conversation.id, {
      title: conversation.messages.length === 0 ? content.slice(0, 36) + (content.length > 36 ? '…' : '') : conversation.title,
      messages: [...conversation.messages, userMessage],
      updatedAt: new Date().toISOString(),
    });
    setMessage('');
    setIsGenerating(true);
    try {
      const answer = await requestTutorAnswer({ message: content, history });
      addAssistantMessage(conversation.id, answer);
      setApiStatus('ready');
    } catch (error) {
      const errorText = error instanceof Error ? error.message : 'خطای نامشخص در دریافت پاسخ رخ داد.';
      addAssistantMessage(conversation.id, `**پاسخ دریافت نشد**\n\n${errorText}`);
      if (errorText.includes('پیکربندی') || errorText.includes('.env')) setApiStatus('not-configured');
      else if (errorText.includes('ارتباط')) setApiStatus('offline');
    } finally {
      setIsGenerating(false);
    }
  };

  const copyMessage = async (id: string, content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedMessageId(id);
      window.setTimeout(() => setCopiedMessageId(current => current === id ? null : current), 1400);
    } catch {
      setCopiedMessageId(null);
    }
  };

  const retryResponse = async () => {
    if (!activeConversation || isGenerating) return;
    const lastUserIndex = activeConversation.messages.findLastIndex(item => item.role === 'user');
    if (lastUserIndex < 0) return;
    const lastUserMessage = activeConversation.messages[lastUserIndex];
    const history = activeConversation.messages.slice(0, lastUserIndex).slice(-8).map(item => ({ role: item.role, content: item.content }));
    const baseMessages = activeConversation.messages.slice(0, lastUserIndex + 1);
    store.updateConversation(activeConversation.id, { messages: baseMessages, updatedAt: new Date().toISOString() });
    setIsGenerating(true);
    try {
      const answer = await requestTutorAnswer({ message: lastUserMessage.content, history });
      const current = store.getState().conversations.find(item => item.id === activeConversation.id);
      if (current) {
        const assistantMessage: ChatMessage = { id: generateId(), role: 'assistant', content: answer, timestamp: new Date().toISOString() };
        store.updateConversation(current.id, { messages: [...current.messages, assistantMessage], updatedAt: new Date().toISOString() });
      }
    } catch (error) {
      addAssistantMessage(activeConversation.id, `**پاسخ دریافت نشد**\n\n${error instanceof Error ? error.message : 'دریافت پاسخ ناموفق بود.'}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const promptExamples = ['معادلهٔ خط ریاضی نهم را توضیح بده', 'از فصل اول علوم نهم چند سؤال تمرینی بساز'];
  const statusLabel = apiStatus === 'ready' ? 'آماده' : apiStatus === 'checking' ? 'در حال اتصال' : apiStatus === 'offline' ? 'آفلاین' : 'نیازمند تنظیم';

  return (
    <div className="ai-shell ai-shell--clean flex overflow-hidden">
      <aside className="ai-history ai-history--clean hidden w-56 shrink-0 flex-col lg:flex" aria-label="گفتگوهای قبلی">
        <div className="ai-history__top border-b p-3"><Button className="w-full" onClick={createNewConversation} disabled={isGenerating}><Plus size={16} />گفتگوی جدید</Button></div>
        <div className="ai-history__list min-h-0 flex-1 space-y-1 overflow-y-auto p-2">
          <p className="px-3 py-2 text-xs text-neutral-400">گفتگوهای قبلی</p>
          {conversations.length === 0 ? <p className="px-2 py-6 text-center text-sm text-neutral-400">هنوز گفتگویی ندارید</p> : conversations.map(conversation => (
            <div key={conversation.id} className={cn('ai-history__item flex items-center gap-1 rounded-xl border p-1', activeConversationId === conversation.id ? 'is-active' : '')}>
              <button type="button" disabled={isGenerating} onClick={() => { setActiveConversationId(conversation.id); setMessage(''); }} aria-current={activeConversationId === conversation.id ? 'page' : undefined} className="ui-glass-control ui-nav-button min-w-0 flex-1"><MessageSquare size={15} className="shrink-0" /><span className="truncate text-sm font-semibold">{conversation.title}</span></button>
              <Button size="icon" variant="ghost" disabled={isGenerating} aria-label={`حذف گفتگوی ${conversation.title}`} className="ai-history-delete text-red-600" onClick={() => deleteConversation(conversation.id)}><Trash2 size={15} /></Button>
            </div>
          ))}
        </div>
      </aside>

      <section className="ai-chat-panel flex min-w-0 flex-1 flex-col" aria-label="دستیار گفتگو">
        <header className="ai-topbar ai-topbar--clean flex flex-wrap items-center gap-2 px-3 py-3 sm:px-5">
          <span className="ai-topbar__mark flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"><MessageSquare size={18} /></span>
          <div className="ai-topbar__title min-w-0 flex-1"><h1 className="truncate font-extrabold">دستیار هوشمند</h1><p className="truncate text-xs">{isGenerating ? 'در حال بررسی منابع…' : activeConversation?.title ?? 'گفتگوی جدید'}</p></div>
          <span role="status" title={apiStatus === 'not-configured' ? 'کلیدهای AGNES_API_KEY و BRAVE_SEARCH_API_KEY را در فایل .env سرور تنظیم کنید.' : statusLabel} className={cn('ai-web-status ai-status-compact rounded-full px-2.5 py-1 text-[11px] font-bold', apiStatus === 'ready' ? 'is-ready' : apiStatus === 'not-configured' || apiStatus === 'offline' ? 'is-warning' : 'is-pending')}><span aria-hidden="true" className="ai-status-dot" />{statusLabel}</span>
          {activeConversation && <Button size="icon" variant="ghost" className="hidden lg:inline-flex" disabled={isGenerating || !activeConversation.messages.length} aria-label="پاک‌کردن پیام‌ها" title="پاک‌کردن پیام‌ها" onClick={clearConversation}><Eraser size={17} /></Button>}
          <Button size="icon" variant="ghost" className="lg:hidden" aria-label="گفتگوهای قبلی" aria-expanded={historyOpen} aria-controls="ai-mobile-history" onClick={() => setHistoryOpen(open => !open)}><History size={18} /></Button>
          {historyOpen && <div id="ai-mobile-history" className="ai-mobile-history w-full lg:hidden">
            <div className="flex min-w-0 items-center gap-2">
              <Select aria-label="انتخاب گفتگو" disabled={isGenerating} value={activeConversationId ?? ''} onChange={event => { if (event.target.value) { setActiveConversationId(event.target.value); setMessage(''); } else createNewConversation(); setHistoryOpen(false); }} options={[{ value: '', label: 'گفتگوی جدید' }, ...conversations.map(conversation => ({ value: conversation.id, label: conversation.title }))]} />
              <Button size="icon" variant="outline" disabled={isGenerating} aria-label="شروع گفتگوی جدید" onClick={() => { createNewConversation(); setHistoryOpen(false); }}><Plus size={18} /></Button>
              {activeConversation && <><Button size="icon" variant="ghost" disabled={isGenerating || !activeConversation.messages.length} aria-label="پاک‌کردن پیام‌های گفتگو" onClick={clearConversation}><Eraser size={17} /></Button><Button size="icon" variant="ghost" disabled={isGenerating} aria-label="حذف گفتگوی فعلی" className="text-red-600" onClick={() => deleteConversation(activeConversation.id)}><Trash2 size={17} /></Button></>}
            </div>
          </div>}
        </header>

        <div className="ai-messages min-h-0 flex-1 overflow-y-auto p-3 sm:p-5">
          <div className="ai-message-stream mx-auto flex min-h-full max-w-4xl flex-col gap-4">
          {!activeConversation || activeConversation.messages.length === 0 ? (
            <div className="ai-empty-state flex flex-1 flex-col items-center justify-center py-5 text-center">
              <span className="ai-empty-state__orb mb-3 flex h-12 w-12 items-center justify-center rounded-2xl"><Sparkles size={24} /></span>
              <h2 className="ai-empty-state__title text-xl font-extrabold">چه چیزی یاد بگیریم؟</h2>
              <p className="ai-empty-state__copy mt-2 max-w-md text-sm leading-7">سؤالت را مستقیم بنویس. اگر لازم باشد، دستیار پایه یا درس را از تو می‌پرسد.</p>
              <div className="mt-4 grid w-full max-w-lg grid-cols-1 gap-2 sm:grid-cols-2">
                {promptExamples.map(prompt => <button key={prompt} type="button" onClick={() => setMessage(prompt)} className="ui-glass-control ui-prompt-chip ai-prompt-chip">{prompt}</button>)}
              </div>
            </div>
          ) : activeConversation.messages.map(item => (
            <article key={item.id} className={cn('ai-message flex gap-2.5 sm:gap-3', item.role === 'assistant' && 'ai-message--assistant flex-row-reverse', item.role === 'user' && 'ai-message--user')}>
              <span className={cn('ai-message__avatar flex h-9 w-9 shrink-0 items-center justify-center rounded-xl', item.role === 'user' ? 'ai-message__avatar--user' : 'ai-message__avatar--assistant')} aria-hidden="true">{item.role === 'user' ? <User size={17} /> : <Bot size={17} />}</span>
              <div className="min-w-0 max-w-[88%] sm:max-w-[75%]">
                <div className={cn('ai-message__bubble break-words rounded-2xl px-4 py-3 text-sm leading-7', item.role === 'user' ? 'ai-message__bubble--user whitespace-pre-wrap rounded-tr-sm' : 'ai-message__bubble--assistant rounded-tl-sm')}>
                  {item.role === 'assistant' ? <MarkdownRenderer source={item.content} /> : item.content}
                </div>
                <div className="ai-message__meta mt-1 flex items-center gap-2 px-1 text-xs">
                  <time dateTime={item.timestamp}>{new Date(item.timestamp).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })}</time>
                  {item.role === 'assistant' && <>
                    <Button size="sm" variant="glass" onClick={() => copyMessage(item.id, item.content)} aria-label="کپی پاسخ"><Copy size={13} />{copiedMessageId === item.id ? 'کپی شد' : 'کپی'}</Button>
                    {activeConversation.messages.at(-1)?.id === item.id && <Button size="sm" variant="glass" onClick={retryResponse} disabled={isGenerating} aria-label="جست‌وجو و تولید دوبارهٔ پاسخ"><RefreshCw size={13} />تلاش دوباره</Button>}
                  </>}
                </div>
              </div>
            </article>
          ))}
          {isGenerating && <div className="ai-typing flex flex-row-reverse gap-3"><span className="ai-message__avatar ai-message__avatar--assistant flex h-9 w-9 items-center justify-center rounded-xl"><Bot size={17} /></span><div className="ai-typing__bubble rounded-2xl p-4"><Loader2 className="animate-spin text-primary-600" size={17} aria-label="در حال جست‌وجو و بررسی منابع" /><span className="mr-2 text-xs">جست‌وجوی اینترنت و تحلیل منابع...</span></div></div>}
          <div ref={messagesEndRef} />
          </div>
        </div>

        <form onSubmit={event => { event.preventDefault(); void sendMessage(); }} className="ai-composer p-3 sm:p-4">
          <div className="ai-composer__inner mx-auto flex max-w-4xl items-end gap-2">
            <Textarea aria-label="متن سؤال شما" value={message} onChange={event => setMessage(event.target.value)} onKeyDown={event => { if (event.key === 'Enter' && (event.ctrlKey || event.metaKey) && !event.nativeEvent.isComposing) { event.preventDefault(); event.currentTarget.form?.requestSubmit(); } }} placeholder="سؤالت را بنویس…" className="ai-text-only-input min-w-0 flex-1" rows={2} maxLength={4000} title="Ctrl+Enter برای ارسال" />
            <Button type="submit" size="icon" aria-label="ارسال متن" disabled={!message.trim() || isGenerating || apiStatus === 'checking'}><Send size={18} /></Button>
          </div>
        </form>
      </section>
    </div>
  );
}
