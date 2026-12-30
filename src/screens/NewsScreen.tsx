import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, ChevronRight, Clock3, Eye, Radio, Share2, Trophy } from 'lucide-react';
import { articles, clubs, leagueTable } from '../data/mockData';
import type { Article, TabId } from '../types';
import { cn } from '../utils/cn';
import { ClubCrest, Reveal, SaveIcon, Sheet } from '../components/ui';

type NewsProps = {
  onOpen: (article: Article) => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onNavigate: (tab: TabId) => void;
};

const categories = ['All', 'Premier League', 'National Team', 'Analysis', 'Club News', 'International'] as const;

export default function NewsScreen({ onOpen, savedIds, onToggleSave, onNavigate }: NewsProps) {
  const featured = articles.filter((article) => article.featured);
  const [heroIndex, setHeroIndex] = useState(0);
  const [category, setCategory] = useState<(typeof categories)[number]>('All');
  const [visibleCount, setVisibleCount] = useState(5);
  const heroRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.22]);
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -85]);
  const shade = useTransform(scrollYProgress, [0, 0.8], [0.2, 0.75]);
  const current = featured[heroIndex];
  const filtered = articles.filter((article) => !article.featured && (category === 'All' || article.category === category));
  const setHero = (index: number) => setHeroIndex((index + featured.length) % featured.length);

  return (
    <div>
      <section ref={heroRef} className="relative min-h-[calc(100svh-110px)] overflow-hidden bg-[#0a1710] text-white">
        <motion.div className="absolute inset-0" style={reduce ? undefined : { scale: imageScale, y: imageY }}>
          <motion.img key={current.id} src={current.image} alt="Footballers competing during a league match" className="h-full w-full object-cover" initial={reduce ? false : { opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#07150e]/95 via-[#07150e]/55 to-[#07150e]/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07150e] via-transparent to-[#07150e]/30" />
        <motion.div className="absolute inset-0 bg-[#07150e]" style={reduce ? undefined : { opacity: shade }} />
        <div className="pitch-lines absolute inset-y-0 right-0 hidden w-[45%] opacity-20 lg:block" />
        <div className="relative mx-auto flex min-h-[calc(100svh-110px)] max-w-[1440px] flex-col justify-between px-5 pb-16 pt-8 sm:px-8 sm:pb-20 lg:px-12 lg:pb-16 lg:pt-12">
          <motion.div initial={reduce ? false : { opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3"><span className="rounded-full bg-[#e4573f] px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.16em]">The big story</span><span className="hidden text-[10px] font-bold uppercase tracking-[0.14em] text-white/55 sm:block">Tuesday · Newsroom edition 042</span></div>
            <div className="flex items-center gap-2"><span className="font-display text-xs text-white/40">0{heroIndex + 1} / 0{featured.length}</span><button onClick={() => setHero(heroIndex - 1)} className="grid h-9 w-9 place-items-center rounded-full border border-white/20 transition hover:bg-white hover:text-[#10271d]" aria-label="Previous featured story"><ArrowLeft size={15} /></button><button onClick={() => setHero(heroIndex + 1)} className="grid h-9 w-9 place-items-center rounded-full border border-white/20 transition hover:bg-white hover:text-[#10271d]" aria-label="Next featured story"><ArrowRight size={15} /></button></div>
          </motion.div>

          <div className="grid items-end gap-8 pb-4 lg:grid-cols-[minmax(0,1fr)_290px] lg:gap-16">
            <motion.div style={reduce ? undefined : { y: contentY }} key={`content-${current.id}`} className="max-w-4xl">
              <motion.div initial={reduce ? false : { opacity: 0, x: -25 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#d9ff43]"><span>{current.category}</span><span className="h-px w-8 bg-[#d9ff43]/40" /><span className="text-white/55">{current.publishedAt}</span></motion.div>
              <div className="overflow-hidden"><motion.h1 initial={reduce ? false : { y: '105%' }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="max-w-[1050px] font-display text-[48px] font-extrabold uppercase leading-[0.88] tracking-[-0.04em] sm:text-[68px] lg:text-[78px] xl:text-[92px]">{current.title}</motion.h1></div>
              <motion.p initial={reduce ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.6 }} className="mt-6 max-w-2xl text-sm leading-6 text-white/65 sm:text-base sm:leading-7">{current.excerpt}</motion.p>
              <motion.div initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.48 }} className="mt-7 flex flex-wrap items-center gap-3">
                <button onClick={() => onOpen(current)} className="group flex h-12 items-center gap-5 rounded-full bg-[#d9ff43] pl-6 pr-2 text-[10px] font-black uppercase tracking-[0.13em] text-[#11261b] transition hover:bg-white">Read full story<span className="grid h-8 w-8 place-items-center rounded-full bg-[#11261b] text-white transition-transform group-hover:rotate-45"><ArrowUpRight size={15} /></span></button>
                <button onClick={() => onToggleSave(current.id)} className={cn('flex h-12 items-center gap-2 rounded-full border px-5 text-[10px] font-bold uppercase tracking-[0.12em] transition', savedIds.includes(current.id) ? 'border-[#d9ff43]/50 bg-[#d9ff43]/10 text-[#d9ff43]' : 'border-white/25 text-white hover:bg-white/10')}><SaveIcon saved={savedIds.includes(current.id)} />{savedIds.includes(current.id) ? 'Saved' : 'Save for later'}</button>
              </motion.div>
            </motion.div>

            <motion.aside initial={reduce ? false : { opacity: 0, x: 45 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55, duration: 0.7 }} className="hidden rounded-[22px] border border-white/15 bg-black/20 p-5 backdrop-blur-xl lg:block">
              <div className="mb-5 flex items-center justify-between"><span className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.16em] text-white/55"><Radio size={13} className="text-[#e4573f]" />Happening now</span><span className="h-2 w-2 animate-pulse rounded-full bg-[#e4573f]" /></div>
              <div className="mb-4 flex items-center justify-between gap-2"><ClubCrest clubOrId="st-george" /><div className="text-center"><div className="font-display text-4xl font-bold">1 <span className="text-white/30">–</span> 1</div><div className="mt-1 text-[9px] font-bold uppercase tracking-[0.15em] text-[#d9ff43]">63′ Live demo</div></div><ClubCrest clubOrId="coffee" /></div>
              <div className="flex justify-between text-center text-[10px] font-semibold text-white/65"><span>Saint George</span><span>Coffee</span></div>
              <button onClick={() => onNavigate('live')} className="mt-5 flex w-full items-center justify-between border-t border-white/10 pt-4 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition hover:text-[#d9ff43]">Open match center<ArrowUpRight size={14} /></button>
            </motion.aside>
          </div>

          <div className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[8px] font-bold uppercase tracking-[0.2em] text-white/35 sm:flex"><ArrowDown size={12} className="animate-bounce" />Scroll for today’s briefing</div>
          <motion.div className="absolute bottom-0 left-0 h-1 origin-left bg-[#d9ff43]" style={{ scaleX: scrollYProgress, width: '100%' }} />
        </div>
      </section>

      <section className="bg-[#f5f5ef] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-[1344px]">
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-6 border-b border-black/10 pb-7 lg:flex-row lg:items-end">
              <div><div className="mb-2 flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#657168]"><span className="h-2 w-2 rounded-full bg-[#e4573f]" />Tuesday briefing</div><h2 className="font-display text-[42px] font-extrabold uppercase leading-[0.9] tracking-[-0.03em] sm:text-[60px]">The latest from<br /><span className="text-[#6b776e]">the touchline.</span></h2></div>
              <p className="max-w-sm text-sm leading-6 text-[#68736b]">Reporting, tactical context and the stories around Ethiopian football—curated into one matchday-ready feed.</p>
            </div>
          </Reveal>
          <div className="mb-8 flex gap-2 overflow-x-auto pb-2 scrollbar-none">{categories.map((item) => <button key={item} onClick={() => { setCategory(item); setVisibleCount(5); }} className={cn('shrink-0 rounded-full border px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.1em] transition', category === item ? 'border-[#142b1f] bg-[#142b1f] text-white' : 'border-black/10 bg-transparent text-[#59645c] hover:border-[#142b1f]')}>{item}</button>)}</div>

          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_310px] xl:gap-16">
            <div>
              {filtered.length > 0 ? <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2">{filtered.slice(0, visibleCount).map((article, index) => <Reveal key={article.id} delay={(index % 2) * 0.08} className={cn(index === 0 && 'sm:col-span-2')}><ArticleCard article={article} featuredLayout={index === 0} saved={savedIds.includes(article.id)} onSave={() => onToggleSave(article.id)} onOpen={() => onOpen(article)} /></Reveal>)}</div> : <div className="rounded-3xl border border-dashed border-black/15 p-16 text-center"><BookOpen className="mx-auto mb-4 text-[#738076]" /><h3 className="font-display text-3xl uppercase">No stories in this channel</h3><button onClick={() => setCategory('All')} className="mt-4 text-xs font-bold uppercase tracking-wider underline">Show all stories</button></div>}
              {visibleCount < filtered.length && <button onClick={() => setVisibleCount((count) => count + 4)} className="mt-10 flex w-full items-center justify-center gap-3 rounded-2xl border border-black/10 py-4 text-[10px] font-black uppercase tracking-[0.14em] transition hover:border-[#173523] hover:bg-white">Load more reporting<ArrowDown size={15} /></button>}
            </div>

            <aside className="space-y-8 lg:pt-1">
              <Reveal delay={0.1}>
                <div className="overflow-hidden rounded-[24px] bg-[#132a1e] text-white">
                  <div className="flex items-center justify-between border-b border-white/10 p-5"><div><p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#d9ff43]">Season snapshot</p><h3 className="mt-1 font-display text-2xl font-bold uppercase">Premier League</h3></div><Trophy size={25} className="text-white/25" /></div>
                  <div className="p-3">
                    <div className="grid grid-cols-[28px_1fr_26px_32px] px-2 pb-2 text-[8px] font-bold uppercase tracking-wider text-white/35"><span>#</span><span>Club</span><span>P</span><span className="text-right">Pts</span></div>
                    {leagueTable.map((row, index) => <div key={row.clubId} className="grid grid-cols-[28px_1fr_26px_32px] items-center rounded-xl px-2 py-2.5 text-xs odd:bg-white/[0.035]"><span className={cn('font-display text-sm', index < 2 ? 'text-[#d9ff43]' : 'text-white/35')}>{index + 1}</span><span className="flex min-w-0 items-center gap-2 font-semibold"><ClubCrest clubOrId={row.clubId} size="sm" /><span className="truncate">{clubs.find((club) => club.id === row.clubId)?.name}</span></span><span className="text-white/45">{row.played}</span><span className="text-right font-display text-base font-bold">{row.points}</span></div>)}
                  </div>
                  <div className="border-t border-white/10 px-5 py-3 text-[9px] text-white/35">Illustrative standings · Demo dataset</div>
                </div>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="rounded-[24px] border border-black/10 bg-[#eeefe7] p-5">
                  <p className="text-[9px] font-bold uppercase tracking-[0.17em] text-[#637168]">Most read this week</p>
                  <div className="mt-3">{[articles[7], articles[5], articles[8]].map((article, index) => <button key={article.id} onClick={() => onOpen(article)} className="group flex w-full gap-4 border-b border-black/10 py-4 text-left last:border-0"><span className="font-display text-3xl font-bold text-[#b0b7ad] transition group-hover:text-[#254b37]">0{index + 1}</span><span><span className="block font-display text-lg font-semibold uppercase leading-[1.05] group-hover:text-[#254b37]">{article.title}</span><span className="mt-2 flex items-center gap-1 text-[9px] text-[#7d867e]"><Eye size={11} />{article.readTime * 1240 + 830} reads</span></span></button>)}</div>
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <button onClick={() => onNavigate('transfers')} className="group relative block w-full overflow-hidden rounded-[24px] bg-[#e4573f] p-6 text-left text-white"><div className="absolute -right-8 -top-8 h-32 w-32 rounded-full border-[24px] border-white/10 transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110" /><p className="text-[9px] font-black uppercase tracking-[0.18em] text-white/65">Transfer center</p><h3 className="mt-8 max-w-[200px] font-display text-3xl font-bold uppercase leading-[0.95]">Who’s moving next?</h3><span className="mt-6 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.13em]">Track every deal<ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></span></button>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

function ArticleCard({ article, saved, onSave, onOpen, featuredLayout }: { article: Article; saved: boolean; onSave: () => void; onOpen: () => void; featuredLayout: boolean }) {
  return (
    <article className="group">
      <div className={cn('relative cursor-pointer overflow-hidden rounded-[20px] bg-[#dde2d8]', featuredLayout ? 'aspect-[16/9]' : 'aspect-[4/3]')} onClick={onOpen}>
        <img src={article.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.055]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-70" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.12em] text-[#193022] backdrop-blur">{article.category}</span>
        <button onClick={(event) => { event.stopPropagation(); onSave(); }} className={cn('absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full backdrop-blur transition', saved ? 'bg-[#d9ff43] text-[#142b1f]' : 'bg-black/25 text-white hover:bg-white hover:text-[#142b1f]')} aria-label={saved ? 'Remove bookmark' : 'Bookmark story'}><SaveIcon saved={saved} /></button>
        {featuredLayout && <span className="absolute bottom-4 left-4 flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.14em] text-white"><span className="h-px w-7 bg-[#d9ff43]" />Editor’s pick</span>}
      </div>
      <div className="pt-4">
        <div className="mb-2 flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.12em] text-[#7a847b]"><span>{article.publishedAt}</span><span>·</span><span>{article.readTime} min read</span></div>
        <button onClick={onOpen} className="text-left"><h3 className={cn('font-display font-bold uppercase leading-[1.02] tracking-[-0.015em] transition-colors group-hover:text-[#365b43]', featuredLayout ? 'text-[30px] sm:text-[38px]' : 'text-[25px]')}>{article.title}</h3></button>
        <p className="mt-3 line-clamp-2 text-[13px] leading-5 text-[#6c766e]">{article.excerpt}</p>
        <div className="mt-4 flex items-center justify-between border-t border-black/[0.07] pt-3"><span className="text-[10px] font-semibold text-[#4d5b51]">By {article.author}</span><button onClick={onOpen} className="grid h-8 w-8 place-items-center rounded-full border border-black/10 transition group-hover:bg-[#142b1f] group-hover:text-white" aria-label="Read article"><ArrowUpRight size={14} /></button></div>
      </div>
    </article>
  );
}

export function ArticleSheet({ article, onClose, saved, onToggleSave, onOpen, onToast }: { article: Article | null; onClose: () => void; saved: boolean; onToggleSave: (id: string) => void; onOpen: (article: Article) => void; onToast: (message: string) => void }) {
  if (!article) return <Sheet open={false} onClose={onClose} label="Article"><span /></Sheet>;
  const related = articles.filter((item) => item.id !== article.id && (item.category === article.category || item.tags.some((tag) => article.tags.includes(tag)))).slice(0, 2);
  const share = async () => {
    const shareData = { title: article.title, text: article.excerpt, url: `${window.location.origin}${window.location.pathname}#story-${article.id}` };
    try {
      if (navigator.share) await navigator.share(shareData);
      else { await navigator.clipboard.writeText(`${article.title}\n${shareData.url}`); onToast('Story link copied to clipboard'); }
    } catch (error) {
      if ((error as Error).name !== 'AbortError') onToast('Sharing is unavailable in this browser');
    }
  };
  return (
    <Sheet key={article.id} open={Boolean(article)} onClose={onClose} label={article.title} className="sm:max-w-3xl">
      <div className="relative aspect-[16/10] max-h-[420px] min-h-[250px] overflow-hidden sm:aspect-[16/8]"><img src={article.image} alt="Football story cover" className="h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" /><span className="absolute bottom-5 left-5 rounded-full bg-[#d9ff43] px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.14em] text-[#142b1f] sm:left-8">{article.category}</span></div>
      <article className="px-5 pb-10 pt-7 sm:px-10">
        <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.13em] text-[#6b776e]"><Clock3 size={12} />{article.publishedAt}<span>·</span><span>{article.readTime} min read</span></div>
        <h1 className="mt-4 font-display text-[38px] font-extrabold uppercase leading-[0.94] tracking-[-0.025em] text-[#142019] sm:text-[52px]">{article.title}</h1>
        <p className="mt-3 font-ethiopic text-sm leading-6 text-[#738076]">{article.amharicTitle}</p>
        <p className="mt-6 border-l-2 border-[#b5d33d] pl-4 text-base font-medium leading-7 text-[#445349]">{article.excerpt}</p>
        <div className="my-7 flex items-center justify-between border-y border-black/10 py-4"><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full bg-[#183324] font-display text-xs font-bold text-[#d9ff43]">{article.authorInitials}</span><div><p className="text-xs font-bold">{article.author}</p><p className="mt-0.5 text-[9px] uppercase tracking-wider text-[#7d867e]">Addis Zena newsroom</p></div></div><div className="flex gap-2"><button onClick={() => onToggleSave(article.id)} className={cn('grid h-10 w-10 place-items-center rounded-full border transition', saved ? 'border-[#a8c532] bg-[#e9f4b9] text-[#254b37]' : 'border-black/10 hover:bg-white')} aria-label="Bookmark story"><SaveIcon saved={saved} /></button><button onClick={share} className="grid h-10 w-10 place-items-center rounded-full border border-black/10 transition hover:bg-white" aria-label="Share story"><Share2 size={16} /></button></div></div>
        <div className="article-body">{article.body.slice(0, 2).map((paragraph, index) => <p key={index}>{paragraph}</p>)}{article.quote && <blockquote><p>“{article.quote.text}”</p><cite>{article.quote.attribution}</cite></blockquote>}{article.body.slice(2).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
        <div className="mt-8 flex flex-wrap gap-2">{article.tags.map((tag) => <span key={tag} className="rounded-full bg-[#e9ede4] px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-[#526258]">{tag}</span>)}</div>
        <div className="mt-9 rounded-2xl bg-[#eaf0e4] p-4 text-[10px] leading-5 text-[#637168]"><strong>Starter note:</strong> This story is authored mock content for interface development, not a live news report.</div>
        {related.length > 0 && <div className="mt-10 border-t border-black/10 pt-7"><p className="mb-4 text-[10px] font-black uppercase tracking-[0.17em]">Read next</p><div className="grid gap-3 sm:grid-cols-2">{related.map((item) => <button key={item.id} onClick={() => onOpen(item)} className="group flex items-center gap-3 rounded-2xl border border-black/[0.07] bg-white p-3 text-left"><img src={item.image} alt="" className="h-16 w-16 rounded-xl object-cover" /><span className="flex-1 font-display text-base font-bold uppercase leading-tight group-hover:text-[#365b43]">{item.title}</span><ChevronRight size={15} /></button>)}</div></div>}
      </article>
    </Sheet>
  );
}
