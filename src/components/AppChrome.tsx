import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeftRight, ArrowRight, Bell, Bookmark, CheckCheck, ChevronRight, Code2, Home, Radio, Search, Trophy, X } from 'lucide-react';
import { articles, clubs, notifications, transfers } from '../data/mockData';
import type { Article, TabId, Transfer } from '../types';
import { cn } from '../utils/cn';
import { BrandMark, ClubCrest, MockBadge, Sheet, TransferBadge } from './ui';

export const tabs: { id: TabId; label: string; icon: typeof Home }[] = [
  { id: 'news', label: 'News', icon: Home },
  { id: 'transfers', label: 'Transfers', icon: ArrowLeftRight },
  { id: 'live', label: 'Live', icon: Radio },
  { id: 'saved', label: 'Saved', icon: Bookmark },
  { id: 'guide', label: 'Setup', icon: Code2 },
];

export function AppHeader({ active, onNavigate, onSearch, onNotifications, unread }: { active: TabId; onNavigate: (tab: TabId) => void; onSearch: () => void; onNotifications: () => void; unread: number }) {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#10271d]/95 text-white backdrop-blur-xl">
        <div className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-7 lg:px-10">
          <button onClick={() => onNavigate('news')} aria-label="Addis Zena Sport home" className="shrink-0 text-left"><BrandMark /></button>
          <div className="hidden items-center gap-3 lg:flex">
            <span className="h-px w-10 bg-white/20" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45">Ethiopian football. Every angle.</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="mr-1 hidden sm:block"><MockBadge dark /></div>
            <button onClick={onSearch} className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.06] transition hover:border-white/25 hover:bg-white/10" aria-label="Search stories and transfers"><Search size={17} /></button>
            <button onClick={onNotifications} className="relative grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.06] transition hover:border-white/25 hover:bg-white/10" aria-label={`${unread} unread notifications`}>
              <Bell size={17} />{unread > 0 && <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-[#10271d] bg-[#d9ff43]" />}
            </button>
            <button onClick={() => onNavigate('guide')} className={cn('hidden h-10 items-center gap-2 rounded-full px-4 text-[10px] font-extrabold uppercase tracking-[0.12em] transition sm:flex', active === 'guide' ? 'bg-[#d9ff43] text-[#10271d]' : 'bg-white text-[#10271d] hover:bg-[#d9ff43]')}><Code2 size={15} />Starter kit</button>
          </div>
        </div>
      </header>
      <div className="relative z-30 flex h-9 items-center overflow-hidden border-b border-black/10 bg-[#eef0e7] text-[#15251b]">
        <button onClick={() => onNavigate('news')} className="relative z-10 flex h-full shrink-0 items-center gap-2 bg-[#e4573f] px-4 text-[9px] font-black uppercase tracking-[0.16em] text-white sm:px-7"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />Breaking</button>
        <div className="ticker-mask flex-1 overflow-hidden">
          <div className="ticker-track flex w-max items-center whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.08em]">
            {[...articles.slice(0, 4), ...articles.slice(0, 4)].map((article, index) => <span key={`${article.id}-${index}`} className="flex items-center"><span className="px-5">{article.title}</span><span className="h-1 w-1 rounded-full bg-[#6d786e]" /></span>)}
          </div>
        </div>
        <span className="hidden h-full shrink-0 items-center border-l border-black/10 px-6 text-[9px] font-bold uppercase tracking-[0.15em] text-black/40 md:flex">Addis Ababa · EAT</span>
      </div>
    </>
  );
}

export function BottomNav({ active, onChange, savedCount }: { active: TabId; onChange: (tab: TabId) => void; savedCount: number }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-[70] px-3 pb-[max(12px,env(safe-area-inset-bottom))]" aria-label="Primary navigation">
      <div className="mx-auto flex h-[70px] max-w-[590px] items-center justify-around rounded-[22px] border border-white/10 bg-[#10251b]/95 p-1.5 text-white shadow-[0_20px_60px_rgba(4,17,10,.35)] backdrop-blur-2xl">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const selected = active === tab.id;
          return (
            <button key={tab.id} onClick={() => onChange(tab.id)} className="relative flex h-full min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-[16px]" aria-current={selected ? 'page' : undefined}>
              {selected && <motion.span layoutId="active-tab" className="absolute inset-0 rounded-[16px] bg-white/[0.08]" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
              <span className={cn('relative grid h-7 w-9 place-items-center rounded-full transition-colors', selected ? 'text-[#d9ff43]' : 'text-white/45')}>
                <Icon size={19} strokeWidth={selected ? 2.4 : 1.8} fill={tab.id === 'saved' && selected ? 'currentColor' : 'none'} />
                {tab.id === 'live' && <span className="absolute right-0 top-0 h-1.5 w-1.5 animate-pulse rounded-full bg-[#e4573f]" />}
                {tab.id === 'saved' && savedCount > 0 && <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-[#d9ff43] px-1 text-[8px] font-black text-[#10251b]">{savedCount}</span>}
              </span>
              <span className={cn('relative text-[8px] font-bold uppercase tracking-[0.08em] transition-colors sm:text-[9px]', selected ? 'text-white' : 'text-white/40')}>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export function SearchOverlay({ open, onClose, onArticle, onTransfer, onNavigate }: { open: boolean; onClose: () => void; onArticle: (article: Article) => void; onTransfer: (transfer: Transfer) => void; onNavigate: (tab: TabId) => void }) {
  const [query, setQuery] = useState('');
  const reduce = useReducedMotion();
  const normalized = query.trim().toLowerCase();
  const articleResults = useMemo(() => normalized ? articles.filter((article) => `${article.title} ${article.excerpt} ${article.category} ${article.tags.join(' ')}`.toLowerCase().includes(normalized)).slice(0, 5) : [], [normalized]);
  const transferResults = useMemo(() => normalized ? transfers.filter((transfer) => `${transfer.player} ${transfer.position} ${transfer.status} ${transfer.summary} ${clubs.find((club) => club.id === transfer.fromClub)?.name} ${clubs.find((club) => club.id === transfer.toClub)?.name}`.toLowerCase().includes(normalized)).slice(0, 4) : [], [normalized]);
  const close = () => { setQuery(''); onClose(); };
  const quickTopics = ['Title race', 'National team', 'Confirmed', 'Tactics'];

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setQuery(''); onClose(); }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div role="dialog" aria-modal="true" aria-label="Search Addis Zena Sport" className="fixed inset-0 z-[90] overflow-y-auto bg-[#0e241a] text-white" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div initial={reduce ? false : { y: -24 }} animate={{ y: 0 }} className="mx-auto max-w-4xl px-5 pb-28 pt-6 sm:px-8 sm:pt-10">
            <div className="mb-12 flex items-center justify-between"><BrandMark /><button onClick={close} className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition hover:rotate-90 hover:bg-white/10" aria-label="Close search"><X size={20} /></button></div>
            <div className="border-b border-white/20 pb-5">
              <label htmlFor="global-search" className="mb-4 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#d9ff43]">Search the whole newsroom</label>
              <div className="flex items-center gap-4"><Search size={28} className="shrink-0 text-white/35" /><input id="global-search" autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Club, player or story…" className="min-w-0 flex-1 bg-transparent font-display text-3xl font-medium uppercase tracking-[-0.02em] outline-none placeholder:text-white/25 sm:text-5xl" /></div>
            </div>
            {!normalized ? (
              <div className="pt-8">
                <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">Trending on the touchline</p>
                <div className="flex flex-wrap gap-2">{quickTopics.map((topic) => <button key={topic} onClick={() => setQuery(topic)} className="rounded-full border border-white/15 px-4 py-2 text-xs transition hover:border-[#d9ff43] hover:text-[#d9ff43]">{topic}</button>)}</div>
                <div className="mt-12 grid gap-3 sm:grid-cols-2">
                  <button onClick={() => { close(); onNavigate('live'); }} className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-left transition hover:bg-white/[0.08]"><span><Radio className="mb-5 text-[#e4573f]" size={22} /><span className="block font-display text-2xl font-bold uppercase">Open match centre</span><span className="mt-1 block text-xs text-white/45">Live clocks, scores and commentary</span></span><ChevronRight className="transition group-hover:translate-x-1" /></button>
                  <button onClick={() => { close(); onArticle(articles[0]); }} className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-left transition hover:bg-white/[0.08]"><span><Trophy className="mb-5 text-[#d9ff43]" size={22} /><span className="block font-display text-2xl font-bold uppercase">Today’s big story</span><span className="mt-1 block text-xs text-white/45">The title race at a crossroads</span></span><ChevronRight className="transition group-hover:translate-x-1" /></button>
                </div>
              </div>
            ) : (
              <div className="pt-8">
                <p className="mb-6 text-xs text-white/45">{articleResults.length + transferResults.length} results for “{query}”</p>
                {articleResults.length + transferResults.length === 0 && <div className="rounded-2xl border border-dashed border-white/15 p-10 text-center"><p className="font-display text-2xl uppercase">No touchline notes found</p><p className="mt-2 text-sm text-white/45">Try a club name, player or competition.</p></div>}
                {articleResults.length > 0 && <div className="mb-8"><p className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#d9ff43]">Stories</p>{articleResults.map((article) => <button key={article.id} onClick={() => { close(); onArticle(article); }} className="group flex w-full items-center gap-4 border-b border-white/10 py-4 text-left"><img src={article.image} alt="" className="h-16 w-20 rounded-xl object-cover" /><span className="min-w-0 flex-1"><span className="text-[9px] font-bold uppercase tracking-[0.14em] text-white/40">{article.category}</span><span className="mt-1 block font-display text-xl font-semibold uppercase leading-tight group-hover:text-[#d9ff43]">{article.title}</span></span><ArrowRight size={18} /></button>)}</div>}
                {transferResults.length > 0 && <div><p className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#d9ff43]">Transfer center</p>{transferResults.map((transfer) => <button key={transfer.id} onClick={() => { close(); onTransfer(transfer); }} className="group flex w-full items-center gap-4 border-b border-white/10 py-4 text-left"><ClubCrest clubOrId={transfer.toClub} /><span className="min-w-0 flex-1"><TransferBadge status={transfer.status} /><span className="mt-2 block font-display text-xl font-semibold uppercase group-hover:text-[#d9ff43]">{transfer.player}</span><span className="text-xs text-white/40">{transfer.position}</span></span><ArrowRight size={18} /></button>)}</div>}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function NotificationSheet({ open, onClose, readIds, onRead, onReadAll }: { open: boolean; onClose: () => void; readIds: string[]; onRead: (id: string) => void; onReadAll: () => void }) {
  return (
    <Sheet open={open} onClose={onClose} label="Notifications" className="sm:max-w-md">
      <div className="p-6 sm:p-7">
        <div className="mb-6 flex items-end justify-between pr-12"><div><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#657168]">Your touchline</p><h2 className="mt-1 font-display text-4xl font-bold uppercase">Notifications</h2></div><button onClick={onReadAll} className="mb-1 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#365443]"><CheckCheck size={14} />Read all</button></div>
        <div className="space-y-2">{notifications.map((notice) => {
          const read = readIds.includes(notice.id);
          const Icon = notice.kind === 'score' ? Radio : notice.kind === 'transfer' ? ArrowLeftRight : Trophy;
          return <button key={notice.id} onClick={() => onRead(notice.id)} className={cn('flex w-full gap-4 rounded-2xl border p-4 text-left transition', read ? 'border-transparent bg-transparent opacity-55' : 'border-black/[0.07] bg-white hover:border-[#a7bd43]')}><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#e8eee2] text-[#254b37]"><Icon size={17} /></span><span><span className="block text-sm font-bold">{notice.title}</span><span className="mt-1 block text-xs leading-relaxed text-[#6a746c]">{notice.detail}</span><span className="mt-2 block text-[9px] font-bold uppercase tracking-wider text-[#899189]">{notice.time} ago {read && '· Read'}</span></span></button>;
        })}</div>
        <p className="mt-6 rounded-xl bg-[#edf0e8] p-3 text-center text-[10px] leading-relaxed text-[#697269]">Mock alerts for the starter. Connect your push provider in the native data layer.</p>
      </div>
    </Sheet>
  );
}
