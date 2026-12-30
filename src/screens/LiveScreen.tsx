import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Activity, ArrowLeftRight, Bell, BellRing, CircleDot, Code2, Crosshair, Expand, Flag, Gauge, MapPin, Pause, Play, RotateCcw, Video, VolumeX } from 'lucide-react';
import { clubs } from '../data/mockData';
import { formatMatchClock, useLiveMatches } from '../hooks/useLiveMatches';
import type { MatchEvent, TabId } from '../types';
import { cn } from '../utils/cn';
import { ClubCrest, MockBadge, Reveal } from '../components/ui';
import { usePersistentState } from '../hooks/usePersistentState';

type Engine = ReturnType<typeof useLiveMatches>;

export default function LiveScreen({ engine, onNavigate }: { engine: Engine; onNavigate: (tab: TabId) => void }) {
  const { matches, playing, setPlaying, speed, setSpeed, reset } = engine;
  const [selectedId, setSelectedId] = useState('derby-live');
  const [view, setView] = useState<'commentary' | 'stats'>('commentary');
  const [alertIds, setAlertIds] = usePersistentState<string[]>('az-match-alerts', ['derby-live']);
  const [flash, setFlash] = useState<MatchEvent | null>(null);
  const previousEvents = useRef<Record<string, string>>({});
  const reduce = useReducedMotion();
  const selected = matches.find((match) => match.id === selectedId) ?? matches[0];
  const home = clubs.find((club) => club.id === selected.homeId)!;
  const away = clubs.find((club) => club.id === selected.awayId)!;

  useEffect(() => {
    const latest = selected.visibleEvents[0];
    if (!latest) return;
    const key = `${latest.second}-${latest.title}`;
    const previous = previousEvents.current[selected.id];
    if (previous && previous !== key && latest.type === 'goal') setFlash(latest);
    previousEvents.current[selected.id] = key;
  }, [selected.id, selected.visibleEvents]);

  useEffect(() => {
    if (!flash) return;
    const timeout = window.setTimeout(() => setFlash(null), 3800);
    return () => window.clearTimeout(timeout);
  }, [flash]);

  const toggleAlert = (id: string) => setAlertIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);

  return (
    <div className="min-h-screen bg-[#0d2117] pb-10 text-white">
      <section className="relative overflow-hidden border-b border-white/10 px-5 pb-10 pt-12 sm:px-8 sm:pt-16 lg:px-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(217,255,67,.09),transparent_30%),radial-gradient(circle_at_5%_80%,rgba(58,122,80,.18),transparent_35%)]" />
        <div className="pitch-lines-dark absolute inset-y-0 right-0 w-1/2 opacity-25" />
        <div className="relative mx-auto max-w-[1344px]">
          <div className="mb-9 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <motion.div initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-center gap-3"><span className="flex items-center gap-2 rounded-full bg-[#e4573f] px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.16em]"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />Live hub</span><MockBadge dark /></motion.div>
              <div className="mt-5 overflow-hidden"><motion.h1 initial={reduce ? false : { y: '100%' }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="font-display text-[58px] font-extrabold uppercase leading-[0.85] tracking-[-0.04em] sm:text-[80px]">Matchday.<br /><span className="text-[#d9ff43]">As it happens.</span></motion.h1></div>
            </div>
            <motion.p initial={reduce ? false : { opacity: 0, x: 25 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 }} className="max-w-sm text-sm leading-6 text-white/45">A real-time local event engine drives every clock, score and commentary item. Switch playback speed to explore the full mock match.</motion.p>
          </div>

          <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
            <motion.div layout className="overflow-hidden rounded-[26px] border border-white/10 bg-[#07150e] shadow-2xl">
              <div className="relative aspect-[16/11] min-h-[310px] overflow-hidden sm:aspect-video sm:min-h-0">
                <img src="https://images.pexels.com/photos/34649361/pexels-photo-34649361.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600" alt="Stadium stands before a football stream" className="absolute inset-0 h-full w-full object-cover opacity-40" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07150e] via-[#07150e]/35 to-black/30" />
                <div className="absolute left-4 top-4 flex items-center gap-2 sm:left-5 sm:top-5"><span className={cn('flex items-center gap-2 rounded-md px-2.5 py-1.5 text-[9px] font-black uppercase tracking-[0.14em]', selected.status === 'live' ? 'bg-[#e4573f]' : 'bg-white/15 backdrop-blur')}>{selected.status === 'live' && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />}{selected.status === 'live' ? 'Live demo' : selected.status === 'upcoming' ? 'Upcoming' : 'Full time'}</span><span className="rounded-md bg-black/35 px-2.5 py-1.5 text-[8px] font-bold uppercase tracking-[0.12em] text-white/70 backdrop-blur">Stream placeholder</span></div>
                <button onClick={() => toggleAlert(selected.id)} className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-black/35 backdrop-blur transition hover:bg-black/60 sm:right-5 sm:top-5" aria-label="Toggle match alerts">{alertIds.includes(selected.id) ? <BellRing size={16} className="text-[#d9ff43]" /> : <Bell size={16} />}</button>

                <div className="absolute inset-x-0 top-[22%] flex flex-col items-center px-5 text-center">
                  <span className="grid h-14 w-14 place-items-center rounded-full border border-white/25 bg-white/10 backdrop-blur-xl"><Video size={23} /></span>
                  <p className="mt-4 font-display text-xl font-bold uppercase sm:text-2xl">Video adapter ready</p>
                  <p className="mt-1 text-[10px] text-white/50">No media source is connected in this starter.</p>
                  <button onClick={() => onNavigate('guide')} className="mt-4 flex items-center gap-2 rounded-full border border-white/20 bg-black/20 px-4 py-2 text-[9px] font-bold uppercase tracking-[0.12em] backdrop-blur transition hover:border-[#d9ff43] hover:text-[#d9ff43]"><Code2 size={13} />Connect Expo Video</button>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                  <div className="mx-auto flex max-w-xl items-center justify-between gap-3 rounded-[18px] border border-white/15 bg-[#0c1c14]/90 p-3 shadow-xl backdrop-blur-xl sm:p-4">
                    <div className="flex flex-1 items-center justify-center gap-2 sm:gap-3"><ClubCrest clubOrId={home} size="md" /><div className="hidden max-w-[100px] text-xs font-bold leading-tight sm:block">{home.name}</div><div className="font-display text-xs font-bold sm:hidden">{home.short}</div></div>
                    <div className="min-w-[110px] text-center sm:min-w-[145px]"><div className="font-display text-[37px] font-extrabold leading-none tracking-[-0.04em] sm:text-5xl">{selected.status === 'upcoming' ? <span className="text-2xl text-white/50">VS</span> : <>{selected.homeScore}<span className="mx-2 text-white/25">–</span>{selected.awayScore}</>}</div><div className={cn('mt-2 text-[9px] font-bold uppercase tracking-[0.13em]', selected.status === 'live' ? 'text-[#d9ff43]' : 'text-white/45')}>{selected.status === 'live' ? `${formatMatchClock(selected.clock)} · ${playing ? 'Playing' : 'Paused'}` : selected.status === 'upcoming' ? selected.kickoff : 'Full time'}</div></div>
                    <div className="flex flex-1 items-center justify-center gap-2 sm:gap-3"><div className="hidden max-w-[100px] text-right text-xs font-bold leading-tight sm:block">{away.name}</div><div className="font-display text-xs font-bold sm:hidden">{away.short}</div><ClubCrest clubOrId={away} size="md" /></div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-4 border-t border-white/10 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <div><p className="text-[10px] font-bold uppercase tracking-[0.12em]">{selected.competition} · {selected.round}</p><p className="mt-1.5 flex items-center gap-1.5 text-[9px] text-white/40"><MapPin size={11} />{selected.venue}</p></div>
                <div className="flex items-center gap-2"><VolumeX size={14} className="mr-1 text-white/25" /><span className="text-[8px] font-bold uppercase tracking-wider text-white/25">Audio unavailable</span><span className="mx-1 h-4 w-px bg-white/10" /><Expand size={14} className="text-white/25" /><span className="text-[8px] font-bold uppercase tracking-wider text-white/25">Player slot</span></div>
              </div>
            </motion.div>

            <div className="overflow-hidden rounded-[26px] border border-white/10 bg-white/[0.045]">
              <div className="flex items-center justify-between border-b border-white/10 p-5"><div><p className="text-[9px] font-bold uppercase tracking-[0.15em] text-white/40">Tuesday · 4 fixtures</p><h2 className="mt-1 font-display text-2xl font-bold uppercase">Match tracker</h2></div><Activity size={22} className="text-[#d9ff43]" /></div>
              <div className="p-2">{matches.map((match) => {
                const homeClub = clubs.find((club) => club.id === match.homeId)!;
                const awayClub = clubs.find((club) => club.id === match.awayId)!;
                const active = selected.id === match.id;
                return <button key={match.id} onClick={() => { setSelectedId(match.id); setView('commentary'); }} className={cn('relative mb-1 w-full rounded-[18px] p-4 text-left transition', active ? 'bg-white/[0.09]' : 'hover:bg-white/[0.045]')}>
                  {active && <motion.span layoutId="match-active" className="absolute bottom-4 left-0 top-4 w-[3px] rounded-full bg-[#d9ff43]" />}
                  <div className="mb-3 flex items-center justify-between"><span className="text-[8px] font-bold uppercase tracking-[0.13em] text-white/30">{match.round}</span><span className={cn('flex items-center gap-1.5 text-[8px] font-black uppercase tracking-[0.12em]', match.status === 'live' ? 'text-[#e87560]' : 'text-white/35')}>{match.status === 'live' && <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#e4573f]" />}{match.status === 'live' ? `${Math.floor(match.clock / 60)}′ Live` : match.status === 'upcoming' ? '19:00 EAT' : 'Full time'}</span></div>
                  <div className="space-y-2.5"><div className="flex items-center gap-3"><ClubCrest clubOrId={homeClub} size="sm" /><span className="flex-1 text-xs font-semibold">{homeClub.name}</span><span className="font-display text-xl font-bold">{match.status === 'upcoming' ? '–' : match.homeScore}</span></div><div className="flex items-center gap-3"><ClubCrest clubOrId={awayClub} size="sm" /><span className="flex-1 text-xs font-semibold">{awayClub.name}</span><span className="font-display text-xl font-bold">{match.status === 'upcoming' ? '–' : match.awayScore}</span></div></div>
                </button>;
              })}</div>
              <div className="border-t border-white/10 p-4"><p className="flex items-center gap-2 text-[9px] leading-4 text-white/30"><Gauge size={13} />Local mock provider · updates every second</p></div>
            </div>
          </div>

          <Reveal className="mt-5">
            <div className="flex flex-col gap-4 rounded-[22px] border border-white/10 bg-white/[0.045] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <div className="flex items-center gap-3"><span className={cn('grid h-9 w-9 place-items-center rounded-full', playing ? 'bg-[#d9ff43] text-[#10271d]' : 'bg-white/10 text-white')}><Activity size={16} /></span><div><p className="text-[10px] font-bold uppercase tracking-[0.12em]">Match event simulator</p><p className="mt-1 text-[9px] text-white/35">Scores are calculated from the event timeline</p></div></div>
              <div className="flex flex-wrap items-center gap-2">
                <button onClick={() => setPlaying(!playing)} className="flex h-10 items-center gap-2 rounded-full bg-white px-4 text-[9px] font-black uppercase tracking-wider text-[#10271d]">{playing ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}{playing ? 'Pause' : 'Resume'}</button>
                <div className="flex h-10 items-center rounded-full border border-white/10 p-1">{[1, 10, 30].map((value) => <button key={value} onClick={() => setSpeed(value)} className={cn('h-full rounded-full px-3 text-[9px] font-bold transition', speed === value ? 'bg-[#d9ff43] text-[#10271d]' : 'text-white/40 hover:text-white')}>{value}×</button>)}</div>
                <button onClick={reset} className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white/55 transition hover:bg-white/10 hover:text-white" aria-label="Reset all match clocks"><RotateCcw size={15} /></button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#f4f5ef] px-5 py-12 text-[#15251b] sm:px-8 sm:py-16 lg:px-12">
        <div className="mx-auto max-w-[1100px]">
          <Reveal>
            <div className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#68766b]">{home.short} v {away.short} · Match center</p><h2 className="mt-2 font-display text-[38px] font-extrabold uppercase leading-none sm:text-5xl">Inside the ninety.</h2></div><div className="flex rounded-full border border-black/10 bg-white p-1">{(['commentary', 'stats'] as const).map((item) => <button key={item} onClick={() => setView(item)} className={cn('rounded-full px-5 py-2.5 text-[9px] font-black uppercase tracking-[0.12em] transition', view === item ? 'bg-[#142b1f] text-white' : 'text-[#68746a]')}>{item}</button>)}</div></div>
          </Reveal>
          <AnimatePresence mode="wait">
            {view === 'commentary' ? (
              <motion.div key="commentary" initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} className="rounded-[26px] border border-black/[0.08] bg-white p-5 sm:p-8">
                {selected.visibleEvents.length > 0 ? <div>{selected.visibleEvents.map((event, index) => <motion.div layout key={`${event.second}-${event.title}`} initial={reduce ? false : { opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="relative grid grid-cols-[46px_36px_1fr] gap-2 pb-7 last:pb-0 sm:grid-cols-[60px_42px_1fr] sm:gap-3"><div className="pt-1 text-right font-display text-sm font-bold text-[#7e8980]">{Math.floor(event.second / 60)}′</div><div className="relative flex justify-center"><span className={cn('relative z-10 grid h-8 w-8 place-items-center rounded-full', event.type === 'goal' ? 'bg-[#d9ff43] text-[#142b1f]' : event.type === 'card' ? 'bg-[#fff0ba] text-[#7a6200]' : 'bg-[#edf0e8] text-[#5f6e63]')}><EventIcon event={event} /></span>{index < selected.visibleEvents.length - 1 && <span className="absolute bottom-[-28px] top-8 w-px bg-black/10" />}</div><div className="pt-0.5"><div className="flex flex-wrap items-center gap-2"><h3 className={cn('text-sm font-bold', event.type === 'goal' && 'font-display text-lg uppercase')}>{event.title}</h3>{event.side && <span className="text-[8px] font-bold uppercase tracking-wider text-[#8b948c]">{event.side === 'home' ? home.short : away.short}</span>}</div><p className="mt-1.5 text-xs leading-5 text-[#6c786e]">{event.detail}</p></div></motion.div>)}</div> : <div className="py-16 text-center"><Flag className="mx-auto mb-4 text-[#8c968e]" /><h3 className="font-display text-3xl uppercase">The teams are warming up</h3><p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#718075]">Commentary begins at kickoff. Team sheets are expected one hour before the match.</p></div>}
              </motion.div>
            ) : (
              <motion.div key="stats" initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} className="rounded-[26px] border border-black/[0.08] bg-white p-5 sm:p-8">
                <div className="mb-8 flex items-center justify-between"><div className="flex items-center gap-3"><ClubCrest clubOrId={home} /><span className="text-xs font-bold">{home.name}</span></div><span className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#8a948b]">Team comparison</span><div className="flex items-center gap-3"><span className="text-right text-xs font-bold">{away.name}</span><ClubCrest clubOrId={away} /></div></div>
                {selected.status === 'upcoming' ? <div className="py-12 text-center text-sm text-[#7c877e]">Match statistics will appear after kickoff.</div> : <div className="space-y-7"><StatRow label="Possession" home={selected.stats.homePossession} away={100 - selected.stats.homePossession} suffix="%" /><StatRow label="Total shots" home={selected.stats.homeShots} away={selected.stats.awayShots} /><StatRow label="Shots on target" home={selected.stats.homeOnTarget} away={selected.stats.awayOnTarget} /><StatRow label="Corners" home={selected.stats.homeCorners} away={selected.stats.awayCorners} /></div>}
                <div className="mt-9 rounded-2xl bg-[#edf1e8] p-4 text-[10px] leading-5 text-[#6c786e]">Statistics are seeded mock values updated by the same local event provider that drives the score. They are not sourced from an official data feed.</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <AnimatePresence>{flash && <motion.div initial={reduce ? { opacity: 0 } : { opacity: 0, y: -30, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -20, scale: 0.96 }} className="fixed left-1/2 top-28 z-[80] w-[calc(100%-32px)] max-w-sm -translate-x-1/2 rounded-[22px] border border-[#d9ff43]/40 bg-[#142b1f] p-4 text-white shadow-2xl"><div className="flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-full bg-[#d9ff43] text-[#142b1f]"><CircleDot size={24} /></span><div><p className="font-display text-2xl font-extrabold uppercase text-[#d9ff43]">Goal flash</p><p className="mt-1 text-xs font-bold">{flash.title}</p><p className="mt-1 text-[10px] text-white/50">{Math.floor(flash.second / 60)}′ · {selected.venue}</p></div></div></motion.div>}</AnimatePresence>
    </div>
  );
}

function EventIcon({ event }: { event: MatchEvent }) {
  if (event.type === 'goal') return <CircleDot size={16} />;
  if (event.type === 'card') return <span className="h-3.5 w-2.5 rounded-[2px] bg-[#e7bd2e]" />;
  if (event.type === 'substitution') return <ArrowLeftRight size={14} />;
  if (event.type === 'chance') return <Crosshair size={15} />;
  return <Flag size={14} />;
}

function StatRow({ label, home, away, suffix = '' }: { label: string; home: number; away: number; suffix?: string }) {
  const total = home + away || 1;
  const homeWidth = `${(home / total) * 100}%`;
  return <div><div className="mb-2.5 grid grid-cols-[50px_1fr_50px] items-center text-center"><span className="text-left font-display text-xl font-bold">{home}{suffix}</span><span className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#7d887f]">{label}</span><span className="text-right font-display text-xl font-bold">{away}{suffix}</span></div><div className="flex h-2 gap-1 overflow-hidden rounded-full"><motion.div initial={{ width: 0 }} animate={{ width: homeWidth }} className="rounded-full bg-[#234c35]" /><div className="flex-1 rounded-full bg-[#d8b74a]" /></div></div>;
}
