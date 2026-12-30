import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Radio } from 'lucide-react';
import { AppHeader, BottomNav, NotificationSheet, SearchOverlay } from './components/AppChrome';
import { BrandMark } from './components/ui';
import { articles } from './data/mockData';
import { useLiveMatches } from './hooks/useLiveMatches';
import { usePersistentState } from './hooks/usePersistentState';
import NewsScreen, { ArticleSheet } from './screens/NewsScreen';
import TransferScreen, { TransferSheet } from './screens/TransferScreen';
import LiveScreen from './screens/LiveScreen';
import { GuideScreen, SavedScreen } from './screens/LibraryScreens';
import type { Article, TabId, Transfer } from './types';

export default function App() {
  const [activeTab, setActiveTab] = usePersistentState<TabId>('az-active-tab', 'news');
  const [savedIds, setSavedIds] = usePersistentState<string[]>('az-saved-stories', ['addis-derby-tactical-preview']);
  const [followedIds, setFollowedIds] = usePersistentState<string[]>('az-followed-transfers', ['natnael-fasil']);
  const [readNoticeIds, setReadNoticeIds] = usePersistentState<string[]>('az-read-notices', []);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [selectedTransfer, setSelectedTransfer] = useState<Transfer | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);
  const liveEngine = useLiveMatches();
  const reduce = useReducedMotion();

  const showToast = (message: string) => setToast({ id: Date.now(), message });

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  useEffect(() => {
    const storyId = window.location.hash.startsWith('#story-') ? window.location.hash.replace('#story-', '') : null;
    if (storyId) {
      const article = articles.find((item) => item.id === storyId);
      if (article) setSelectedArticle(article);
    }
  }, []);

  const navigate = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openArticle = (article: Article) => {
    setSelectedTransfer(null);
    setSelectedArticle(article);
    window.history.replaceState(null, '', `${window.location.pathname}#story-${article.id}`);
  };

  const closeArticle = () => {
    setSelectedArticle(null);
    if (window.location.hash.startsWith('#story-')) window.history.replaceState(null, '', window.location.pathname);
  };

  const toggleSave = (id: string) => {
    const removing = savedIds.includes(id);
    setSavedIds((current) => removing ? current.filter((item) => item !== id) : [...current, id]);
    showToast(removing ? 'Removed from your reading list' : 'Story saved to your reading list');
  };

  const toggleFollow = (id: string) => {
    const removing = followedIds.includes(id);
    setFollowedIds((current) => removing ? current.filter((item) => item !== id) : [...current, id]);
    showToast(removing ? 'Transfer removed from your watchlist' : 'Transfer added to your watchlist');
  };

  return (
    <div className="min-h-screen bg-[#f5f5ef] font-sans text-[#142019] antialiased">
      <AppHeader active={activeTab} onNavigate={navigate} onSearch={() => setSearchOpen(true)} onNotifications={() => setNotificationsOpen(true)} unread={3 - Math.min(3, readNoticeIds.length)} />
      <main className="pb-24">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={activeTab} initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}>
            {activeTab === 'news' && <NewsScreen onOpen={openArticle} savedIds={savedIds} onToggleSave={toggleSave} onNavigate={navigate} />}
            {activeTab === 'transfers' && <TransferScreen followedIds={followedIds} onToggleFollow={toggleFollow} onOpen={(transfer) => { setSelectedArticle(null); setSelectedTransfer(transfer); }} />}
            {activeTab === 'live' && <LiveScreen engine={liveEngine} onNavigate={navigate} />}
            {activeTab === 'saved' && <SavedScreen savedIds={savedIds} followedIds={followedIds} onToggleSave={toggleSave} onToggleFollow={toggleFollow} onOpenArticle={openArticle} onOpenTransfer={setSelectedTransfer} onNavigate={navigate} />}
            {activeTab === 'guide' && <GuideScreen onToast={showToast} onNavigate={navigate} />}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="border-t border-white/10 bg-[#0b1d14] px-5 pb-32 pt-10 text-white sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1344px] flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div><BrandMark /><p className="mt-5 max-w-xs text-xs leading-5 text-white/35">An editorial football product and React Native foundation, made for the rhythm of Ethiopian matchdays.</p></div>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-[9px] font-bold uppercase tracking-[0.12em] text-white/45"><button onClick={() => navigate('news')} className="hover:text-[#d9ff43]">Daily news</button><button onClick={() => navigate('transfers')} className="hover:text-[#d9ff43]">Transfer wire</button><button onClick={() => navigate('live')} className="flex items-center gap-1.5 hover:text-[#d9ff43]"><Radio size={11} />Live hub</button><button onClick={() => navigate('guide')} className="flex items-center gap-1.5 hover:text-[#d9ff43]">Run locally<ArrowUpRight size={11} /></button></div>
          <div className="text-[9px] leading-5 text-white/25 sm:text-right"><p>Illustrative editorial and event data.</p><p>Photography served from Pexels · 2026</p></div>
        </div>
      </footer>

      <BottomNav active={activeTab} onChange={navigate} savedCount={savedIds.length} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} onArticle={openArticle} onTransfer={(transfer) => { setSelectedArticle(null); setSelectedTransfer(transfer); }} onNavigate={navigate} />
      <NotificationSheet open={notificationsOpen} onClose={() => setNotificationsOpen(false)} readIds={readNoticeIds} onRead={(id) => setReadNoticeIds((current) => current.includes(id) ? current : [...current, id])} onReadAll={() => { setReadNoticeIds(['n1', 'n2', 'n3']); showToast('All notifications marked as read'); }} />
      <ArticleSheet article={selectedArticle} onClose={closeArticle} saved={selectedArticle ? savedIds.includes(selectedArticle.id) : false} onToggleSave={toggleSave} onOpen={openArticle} onToast={showToast} />
      <TransferSheet transfer={selectedTransfer} onClose={() => setSelectedTransfer(null)} followed={selectedTransfer ? followedIds.includes(selectedTransfer.id) : false} onToggleFollow={toggleFollow} />

      <AnimatePresence>{toast && <motion.div key={toast.id} initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.98 }} className="fixed bottom-[98px] left-1/2 z-[120] flex w-max max-w-[calc(100%-32px)] -translate-x-1/2 items-center gap-3 rounded-full border border-white/10 bg-[#142b1f] py-3 pl-3 pr-5 text-white shadow-2xl"><span className="grid h-7 w-7 place-items-center rounded-full bg-[#d9ff43] text-[#142b1f]"><Check size={14} strokeWidth={3} /></span><span className="text-[11px] font-semibold">{toast.message}</span></motion.div>}</AnimatePresence>
    </div>
  );
}
