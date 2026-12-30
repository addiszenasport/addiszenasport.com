import { useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownUp, ArrowLeftRight, ArrowRight, ArrowUpRight, Bell, BellRing, CheckCircle2, ChevronRight, CircleDollarSign, FileCheck2, Search, ShieldCheck, UserRound, X } from 'lucide-react';
import { clubs, transfers } from '../data/mockData';
import type { Transfer, TransferStatus } from '../types';
import { cn } from '../utils/cn';
import { ClubCrest, MockBadge, Reveal, SectionTitle, Sheet, TransferBadge } from '../components/ui';

type Filter = 'all' | TransferStatus;
const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All updates' }, { id: 'confirmed', label: 'Confirmed' }, { id: 'talks', label: 'In talks' }, { id: 'rumour', label: 'Rumours' }, { id: 'contract', label: 'Renewals' },
];

export default function TransferScreen({ followedIds, onToggleFollow, onOpen }: { followedIds: string[]; onToggleFollow: (id: string) => void; onOpen: (transfer: Transfer) => void }) {
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<'latest' | 'reliability'>('latest');
  const [searchOpen, setSearchOpen] = useState(false);
  const dealRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: dealRef, offset: ['start end', 'center center'] });
  const leftX = useTransform(scrollYProgress, [0, 1], [-110, 0]);
  const rightX = useTransform(scrollYProgress, [0, 1], [110, 0]);
  const crestRotateLeft = useTransform(scrollYProgress, [0, 1], [-18, 0]);
  const crestRotateRight = useTransform(scrollYProgress, [0, 1], [18, 0]);
  const playerScale = useTransform(scrollYProgress, [0, 1], [0.78, 1]);
  const lead = transfers[0];
  const fromClub = clubs.find((club) => club.id === lead.fromClub)!;
  const toClub = clubs.find((club) => club.id === lead.toClub)!;

  const visible = useMemo(() => {
    const normalized = query.toLowerCase().trim();
    const result = transfers.filter((transfer) => {
      const matchesFilter = filter === 'all' || transfer.status === filter;
      const clubText = `${clubs.find((club) => club.id === transfer.fromClub)?.name} ${clubs.find((club) => club.id === transfer.toClub)?.name}`;
      return matchesFilter && (!normalized || `${transfer.player} ${transfer.position} ${clubText}`.toLowerCase().includes(normalized));
    });
    return sort === 'reliability' ? [...result].sort((a, b) => b.reliability - a.reliability) : result;
  }, [filter, query, sort]);

  const counts = {
    confirmed: transfers.filter((transfer) => transfer.status === 'confirmed').length,
    active: transfers.filter((transfer) => transfer.status === 'talks').length,
    rumours: transfers.filter((transfer) => transfer.status === 'rumour').length,
  };

  return (
    <div className="bg-[#f5f5ef]">
      <section className="relative overflow-hidden bg-[#11291e] pb-16 pt-12 text-white sm:pb-20 sm:pt-16">
        <div className="pointer-events-none absolute -right-16 -top-20 select-none font-display text-[170px] font-black uppercase leading-none tracking-[-0.07em] text-white/[0.025] sm:text-[300px]">DEALS</div>
        <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#e4573f] via-[#f0c841] to-[#4d9b62]" />
        <div className="relative mx-auto max-w-[1344px] px-5 sm:px-8 lg:px-12">
          <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div className="lg:pt-5">
              <motion.div initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-3"><span className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[#d9ff43]"><ArrowLeftRight size={15} />Transfer center</span><MockBadge dark /></motion.div>
              <div className="mt-5 overflow-hidden"><motion.h1 initial={reduce ? false : { y: '100%' }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="font-display text-[64px] font-extrabold uppercase leading-[0.82] tracking-[-0.045em] sm:text-[86px] lg:text-[92px]">The deal<br />never <span className="text-[#d9ff43]">sleeps.</span></motion.h1></div>
              <motion.p initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-7 max-w-md text-sm leading-6 text-white/55">Confirmed business, active negotiations and the rumours worth watching—each with a clear confidence score and source trail.</motion.p>
              <motion.div initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-9 grid grid-cols-3 divide-x divide-white/10 border-y border-white/10 py-5">
                <div><span className="font-display text-3xl font-bold">0{counts.confirmed}</span><span className="mt-1 block text-[8px] font-bold uppercase tracking-[0.12em] text-white/40">Done deals</span></div>
                <div className="pl-5"><span className="font-display text-3xl font-bold">0{counts.active}</span><span className="mt-1 block text-[8px] font-bold uppercase tracking-[0.12em] text-white/40">In talks</span></div>
                <div className="pl-5"><span className="font-display text-3xl font-bold">0{counts.rumours}</span><span className="mt-1 block text-[8px] font-bold uppercase tracking-[0.12em] text-white/40">Rumour watch</span></div>
              </motion.div>
            </div>

            <div ref={dealRef} className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#193628] p-5 shadow-2xl sm:p-7">
              <div className="relative z-10 flex items-center justify-between"><div><span className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/40">Deal of the day</span><h2 className="mt-1 font-display text-2xl font-bold uppercase">Midfield reinforcement</h2></div><TransferBadge status="confirmed" /></div>
              <div className="relative mt-5 grid min-h-[290px] grid-cols-[1fr_1.2fr_1fr] items-end gap-2 overflow-hidden rounded-[22px] bg-[#0d2117] px-3 pb-5 pt-6 sm:min-h-[340px] sm:px-6">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(217,255,67,.12),transparent_48%)]" />
                <motion.div style={reduce ? undefined : { x: leftX, rotate: crestRotateLeft }} className="relative z-20 self-center text-center"><ClubCrest clubOrId={fromClub} size="lg" className="mx-auto sm:hidden" /><ClubCrest clubOrId={fromClub} size="xl" className="mx-auto hidden sm:grid" /><p className="mt-3 text-[10px] font-bold uppercase leading-tight text-white/70">{fromClub.name}</p><p className="mt-1 text-[8px] uppercase tracking-wider text-white/30">From</p></motion.div>
                <motion.div style={reduce ? undefined : { scale: playerScale }} className="relative z-10 flex h-full flex-col justify-end text-center">
                  <div className="relative mx-auto h-[180px] w-full max-w-[165px] overflow-hidden rounded-t-[80px] sm:h-[225px]"><img src={lead.image} alt="Footballer portrait for mock transfer" className="h-full w-full object-cover object-top grayscale-[15%]" /><div className="absolute inset-0 bg-gradient-to-t from-[#0d2117] via-transparent to-transparent" /></div>
                  <div className="relative -mt-4"><h3 className="font-display text-[25px] font-extrabold uppercase leading-none sm:text-3xl">{lead.player}</h3><p className="mt-2 text-[9px] uppercase tracking-[0.12em] text-[#d9ff43]">{lead.position} · {lead.age}</p></div>
                </motion.div>
                <motion.div style={reduce ? undefined : { x: rightX, rotate: crestRotateRight }} className="relative z-20 self-center text-center"><ClubCrest clubOrId={toClub} size="lg" className="mx-auto sm:hidden" /><ClubCrest clubOrId={toClub} size="xl" className="mx-auto hidden sm:grid" /><p className="mt-3 text-[10px] font-bold uppercase leading-tight text-white/70">{toClub.name}</p><p className="mt-1 text-[8px] uppercase tracking-wider text-white/30">To</p></motion.div>
                <div className="absolute left-[24%] right-[24%] top-[35%] z-0 flex items-center"><span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#d9ff43]/30 to-transparent" /><span className="grid h-8 w-8 place-items-center rounded-full bg-[#d9ff43] text-[#11291e]"><ArrowRight size={15} /></span><span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#d9ff43]/30 to-transparent" /></div>
              </div>
              <div className="mt-5 flex items-center justify-between gap-4"><div><p className="text-[9px] uppercase tracking-wider text-white/35">Agreement</p><p className="mt-1 text-sm font-bold">Three years · {lead.fee}</p></div><button onClick={() => onOpen(lead)} className="group flex h-10 items-center gap-3 rounded-full bg-white pl-4 pr-2 text-[9px] font-black uppercase tracking-[0.12em] text-[#11291e]">Deal details<span className="grid h-7 w-7 place-items-center rounded-full bg-[#11291e] text-white transition group-hover:rotate-45"><ArrowUpRight size={13} /></span></button></div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="mx-auto max-w-[1344px]">
          <Reveal><SectionTitle eyebrow="Window wire" title="Every move, one feed" action={<div className="hidden sm:block"><MockBadge /></div>} /></Reveal>
          <div className="sticky top-[116px] z-20 -mx-2 mb-8 rounded-2xl bg-[#f5f5ef]/95 p-2 backdrop-blur-xl">
            <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">{filters.map((item) => <button key={item.id} onClick={() => setFilter(item.id)} className={cn('shrink-0 rounded-full border px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.1em] transition', filter === item.id ? 'border-[#142b1f] bg-[#142b1f] text-white' : 'border-black/10 text-[#5e6b61] hover:border-[#142b1f]')}>{item.label}<span className="ml-2 opacity-45">{item.id === 'all' ? transfers.length : transfers.filter((transfer) => transfer.status === item.id).length}</span></button>)}</div>
              <div className="flex gap-2">
                <div className={cn('flex h-10 flex-1 items-center gap-2 rounded-full border border-black/10 bg-white px-4 transition xl:w-56 xl:flex-none', searchOpen && 'border-[#567b38] ring-2 ring-[#cfe18c]/40')}><Search size={14} className="shrink-0 text-[#788279]" /><input value={query} onFocus={() => setSearchOpen(true)} onBlur={() => setSearchOpen(false)} onChange={(event) => setQuery(event.target.value)} placeholder="Player or club" className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-[#929a92]" />{query && <button onClick={() => setQuery('')} aria-label="Clear search"><X size={13} /></button>}</div>
                <button onClick={() => setSort((value) => value === 'latest' ? 'reliability' : 'latest')} className="flex h-10 shrink-0 items-center gap-2 rounded-full border border-black/10 bg-white px-4 text-[9px] font-bold uppercase tracking-wider text-[#546157]" aria-label="Change transfer sorting"><ArrowDownUp size={14} />{sort === 'latest' ? 'Latest' : 'Reliability'}</button>
              </div>
            </div>
          </div>

          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_290px]">
            <div>
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#7c867e]">Showing {visible.length} of {transfers.length} updates · sorted by {sort}</p>
              {visible.length > 0 ? <div className="grid gap-5 md:grid-cols-2">{visible.map((transfer, index) => <Reveal key={transfer.id} delay={(index % 2) * 0.06}><TransferCard transfer={transfer} followed={followedIds.includes(transfer.id)} onFollow={() => onToggleFollow(transfer.id)} onOpen={() => onOpen(transfer)} /></Reveal>)}</div> : <div className="rounded-3xl border border-dashed border-black/15 py-20 text-center"><Search className="mx-auto mb-4 text-[#7c867e]" /><h3 className="font-display text-3xl uppercase">No deals on this wire</h3><p className="mt-2 text-sm text-[#758077]">Try another club or clear the current filters.</p><button onClick={() => { setFilter('all'); setQuery(''); }} className="mt-5 rounded-full bg-[#142b1f] px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-white">Reset filters</button></div>}
            </div>
            <aside className="space-y-6">
              <Reveal>
                <div className="rounded-[24px] border border-black/10 bg-white p-5"><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#edf3d6] text-[#4c6425]"><ShieldCheck size={19} /></span><div><p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#7c867e]">How to read the wire</p><h3 className="font-display text-xl font-bold uppercase">Confidence, not noise</h3></div></div><div className="mt-5 space-y-4">{[{ range: '100%', label: 'Confirmed', detail: 'Club or league announcement', color: '#1b5a3c' }, { range: '70–99%', label: 'Strong interest', detail: 'Multiple direct sources', color: '#b3911d' }, { range: '40–69%', label: 'Developing', detail: 'Interest with unresolved details', color: '#bd713c' }, { range: '0–39%', label: 'Early rumour', detail: 'Single or indirect source', color: '#9c9c91' }].map((item) => <div key={item.range} className="flex gap-3"><span className="mt-1 h-8 w-1 rounded-full" style={{ backgroundColor: item.color }} /><div><p className="text-xs font-bold">{item.range} · {item.label}</p><p className="mt-1 text-[10px] leading-4 text-[#7b857c]">{item.detail}</p></div></div>)}</div></div>
              </Reveal>
              <Reveal delay={0.08}>
                <div className="rounded-[24px] bg-[#e9ede3] p-5"><p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#68746a]">Your watchlist</p><div className="mt-2 flex items-end justify-between"><span className="font-display text-5xl font-bold">{String(followedIds.length).padStart(2, '0')}</span><BellRing size={30} className="mb-2 text-[#a4afa2]" /></div><p className="mt-2 text-xs leading-5 text-[#6d796f]">Players you follow stay here across visits. Tap the bell on any update to track it.</p>{followedIds.length > 0 && <div className="mt-4 flex -space-x-2">{transfers.filter((transfer) => followedIds.includes(transfer.id)).slice(0, 5).map((transfer) => <span key={transfer.id} className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#e9ede3] bg-[#183324] text-[9px] font-bold text-white" title={transfer.player}>{transfer.player.split(' ').map((part) => part[0]).join('')}</span>)}</div>}</div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

function TransferCard({ transfer, followed, onFollow, onOpen }: { transfer: Transfer; followed: boolean; onFollow: () => void; onOpen: () => void }) {
  const from = clubs.find((club) => club.id === transfer.fromClub)!;
  const to = clubs.find((club) => club.id === transfer.toClub)!;
  return (
    <article className="group flex h-full flex-col rounded-[22px] border border-black/[0.08] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#a9b88c] hover:shadow-[0_18px_45px_rgba(24,45,31,.08)]">
      <div className="flex items-center justify-between"><TransferBadge status={transfer.status} /><div className="flex items-center gap-2"><span className="text-[9px] font-semibold text-[#8a928b]">{transfer.publishedAt}</span><button onClick={onFollow} className={cn('grid h-8 w-8 place-items-center rounded-full border transition', followed ? 'border-[#b5cc54] bg-[#edf5ca] text-[#35522c]' : 'border-black/10 text-[#6c776e] hover:bg-[#f0f2ea]')} aria-label={followed ? `Stop following ${transfer.player}` : `Follow ${transfer.player}`}>{followed ? <BellRing size={14} /> : <Bell size={14} />}</button></div></div>
      <button onClick={onOpen} className="mt-5 flex items-center gap-4 text-left">
        {transfer.image ? <img src={transfer.image} alt="" className="h-16 w-16 rounded-2xl object-cover object-top" /> : <span className="grid h-16 w-16 place-items-center rounded-2xl bg-[#e9ede4] text-[#375044]"><UserRound size={28} /></span>}
        <span><span className="block font-display text-[27px] font-bold uppercase leading-none group-hover:text-[#365b43]">{transfer.player}</span><span className="mt-2 block text-[10px] font-semibold text-[#67736a]">{transfer.position} · {transfer.age} yrs</span><span className="mt-1 block text-[9px] uppercase tracking-wider text-[#929a92]">{transfer.nationality}</span></span>
      </button>
      <div className="my-5 grid grid-cols-[1fr_32px_1fr] items-center rounded-2xl bg-[#f4f5ef] p-3"><div className="flex items-center gap-2"><ClubCrest clubOrId={from} size="sm" /><div className="min-w-0"><p className="truncate text-[10px] font-bold">{transfer.status === 'contract' ? 'Current club' : from.name}</p><p className="mt-0.5 text-[8px] uppercase tracking-wider text-[#8b948c]">{transfer.status === 'contract' ? from.name : 'From'}</p></div></div><ArrowRight size={15} className="mx-auto text-[#7b887d]" /><div className="flex items-center gap-2"><ClubCrest clubOrId={to} size="sm" /><div className="min-w-0"><p className="truncate text-[10px] font-bold">{transfer.status === 'contract' ? 'Extended' : to.name}</p><p className="mt-0.5 text-[8px] uppercase tracking-wider text-[#8b948c]">{transfer.status === 'contract' ? 'New term' : 'To'}</p></div></div></div>
      <p className="line-clamp-3 text-xs leading-5 text-[#667269]">{transfer.summary}</p>
      <div className="mt-auto pt-5">
        {transfer.status !== 'confirmed' && transfer.status !== 'contract' && <div className="mb-4"><div className="mb-2 flex items-center justify-between text-[9px] font-bold uppercase tracking-wider"><span className="text-[#7a857c]">Confidence</span><span>{transfer.reliability}% · {transfer.sourceCount} {transfer.sourceCount === 1 ? 'source' : 'sources'}</span></div><div className="h-1.5 overflow-hidden rounded-full bg-[#e7eae2]"><motion.div initial={{ width: 0 }} whileInView={{ width: `${transfer.reliability}%` }} viewport={{ once: true }} transition={{ duration: 0.8 }} className={cn('h-full rounded-full', transfer.reliability >= 70 ? 'bg-[#bb9c26]' : transfer.reliability >= 40 ? 'bg-[#c17c48]' : 'bg-[#a9aba1]')} /></div></div>}
        <button onClick={onOpen} className="flex w-full items-center justify-between border-t border-black/[0.07] pt-4 text-left"><span><span className="block text-[8px] font-bold uppercase tracking-wider text-[#929a92]">{transfer.status === 'contract' ? 'New agreement' : 'Reported package'}</span><span className="mt-1 block text-xs font-bold">{transfer.fee}</span></span><span className="grid h-8 w-8 place-items-center rounded-full border border-black/10 transition group-hover:bg-[#142b1f] group-hover:text-white"><ChevronRight size={14} /></span></button>
      </div>
    </article>
  );
}

export function TransferSheet({ transfer, onClose, followed, onToggleFollow }: { transfer: Transfer | null; onClose: () => void; followed: boolean; onToggleFollow: (id: string) => void }) {
  if (!transfer) return <Sheet open={false} onClose={onClose} label="Transfer details"><span /></Sheet>;
  const from = clubs.find((club) => club.id === transfer.fromClub)!;
  const to = clubs.find((club) => club.id === transfer.toClub)!;
  return (
    <Sheet open={Boolean(transfer)} onClose={onClose} label={`${transfer.player} transfer details`} className="sm:max-w-xl">
      <div className="relative overflow-hidden bg-[#132c20] px-6 pb-7 pt-10 text-white sm:px-8"><div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border-[50px] border-white/[0.035]" /><div className="relative flex items-start justify-between pr-10"><TransferBadge status={transfer.status} /><span className="text-[9px] font-semibold text-white/40">{transfer.publishedAt}</span></div><div className="relative mt-6 flex items-center gap-4">{transfer.image ? <img src={transfer.image} alt="" className="h-20 w-20 rounded-[22px] object-cover object-top" /> : <span className="grid h-20 w-20 place-items-center rounded-[22px] bg-white/10"><UserRound size={30} /></span>}<div><h2 className="font-display text-[40px] font-extrabold uppercase leading-[0.9]">{transfer.player}</h2><p className="mt-2 text-[10px] uppercase tracking-[0.12em] text-[#d9ff43]">{transfer.position} · {transfer.age} years</p></div></div><div className="relative mt-7 grid grid-cols-[1fr_38px_1fr] items-center rounded-2xl border border-white/10 bg-white/[0.05] p-4"><div className="flex items-center gap-3"><ClubCrest clubOrId={from} /><div><p className="text-xs font-bold">{from.name}</p><p className="mt-1 text-[8px] uppercase tracking-wider text-white/35">From</p></div></div><ArrowRight size={17} className="text-[#d9ff43]" /><div className="flex items-center gap-3"><ClubCrest clubOrId={to} /><div><p className="text-xs font-bold">{transfer.status === 'contract' ? 'Renewal' : to.name}</p><p className="mt-1 text-[8px] uppercase tracking-wider text-white/35">To</p></div></div></div></div>
      <div className="p-6 sm:p-8">
        <div className="grid grid-cols-2 gap-3"><div className="rounded-2xl bg-[#e9eee4] p-4"><CircleDollarSign size={18} className="mb-4 text-[#506b56]" /><p className="text-[8px] font-bold uppercase tracking-wider text-[#7a867c]">Reported package</p><p className="mt-1 text-sm font-bold">{transfer.fee}</p></div><div className="rounded-2xl bg-[#e9eee4] p-4"><ShieldCheck size={18} className="mb-4 text-[#506b56]" /><p className="text-[8px] font-bold uppercase tracking-wider text-[#7a867c]">Confidence score</p><p className="mt-1 text-sm font-bold">{transfer.reliability}% · {transfer.sourceCount} sources</p></div></div>
        <p className="mt-6 text-sm leading-7 text-[#526157]">{transfer.summary}</p>
        <div className="mt-8"><p className="mb-5 text-[10px] font-black uppercase tracking-[0.16em]">Deal timeline</p><div>{transfer.timeline.map((item, index) => <div key={item.label} className="relative flex gap-4 pb-6 last:pb-0"><div className="relative flex flex-col items-center"><span className={cn('relative z-10 grid h-8 w-8 place-items-center rounded-full', index === 0 ? 'bg-[#183b29] text-[#d9ff43]' : 'bg-[#e7ece2] text-[#69766c]')}>{index === 0 && (transfer.status === 'confirmed' || transfer.status === 'contract') ? <FileCheck2 size={14} /> : <span className="h-2 w-2 rounded-full bg-current" />}</span>{index < transfer.timeline.length - 1 && <span className="absolute bottom-0 top-8 w-px bg-black/10" />}</div><div className="pt-0.5"><div className="flex flex-wrap items-center gap-2"><p className="text-xs font-bold">{item.label}</p><span className="text-[9px] text-[#8a938b]">{item.time}</span></div><p className="mt-1 text-xs leading-5 text-[#6f7a71]">{item.detail}</p></div></div>)}</div></div>
        <button onClick={() => onToggleFollow(transfer.id)} className={cn('mt-7 flex w-full items-center justify-center gap-2 rounded-full py-4 text-[10px] font-black uppercase tracking-[0.13em] transition', followed ? 'bg-[#e2e9d8] text-[#36533e]' : 'bg-[#142b1f] text-white hover:bg-[#254b37]')}>{followed ? <CheckCircle2 size={16} /> : <Bell size={16} />}{followed ? `Following ${transfer.player}` : 'Track this transfer'}</button>
        <p className="mt-4 text-center text-[9px] leading-4 text-[#8a938b]">Mock report and confidence score for product development. No real transfer is asserted.</p>
      </div>
    </Sheet>
  );
}
