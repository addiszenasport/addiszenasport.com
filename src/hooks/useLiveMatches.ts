import { useEffect, useMemo, useState } from 'react';
import { matches } from '../data/mockData';
import type { Match, MatchEvent } from '../types';

export type LiveMatch = Match & {
  clock: number;
  status: 'live' | 'upcoming' | 'finished';
  homeScore: number;
  awayScore: number;
  visibleEvents: MatchEvent[];
  stats: Match['baseStats'];
};

const END_SECOND = 94 * 60;

function hydrateMatch(match: Match, clock: number, index: number): LiveMatch {
  const upcoming = Boolean(match.kickoff);
  const effectiveClock = upcoming ? 0 : clock;
  const visibleEvents = match.events
    .filter((event) => event.second <= effectiveClock)
    .sort((a, b) => b.second - a.second);
  const homeScore = match.events.filter((event) => event.second <= effectiveClock && event.type === 'goal' && event.side === 'home').length;
  const awayScore = match.events.filter((event) => event.second <= effectiveClock && event.type === 'goal' && event.side === 'away').length;
  const newAttackingEvents = match.events.filter(
    (event) => event.second > match.startSecond && event.second <= effectiveClock && (event.type === 'goal' || event.type === 'chance'),
  );
  const swing = upcoming ? 0 : Math.round(Math.sin(effectiveClock / 240 + index) * 2);

  return {
    ...match,
    clock: effectiveClock,
    status: upcoming ? 'upcoming' : effectiveClock >= END_SECOND ? 'finished' : 'live',
    homeScore,
    awayScore,
    visibleEvents,
    stats: {
      ...match.baseStats,
      homePossession: Math.max(35, Math.min(65, match.baseStats.homePossession + swing)),
      homeShots: match.baseStats.homeShots + newAttackingEvents.filter((event) => event.side === 'home').length,
      awayShots: match.baseStats.awayShots + newAttackingEvents.filter((event) => event.side === 'away').length,
      homeOnTarget: match.baseStats.homeOnTarget + newAttackingEvents.filter((event) => event.side === 'home' && event.type === 'goal').length,
      awayOnTarget: match.baseStats.awayOnTarget + newAttackingEvents.filter((event) => event.side === 'away' && event.type === 'goal').length,
    },
  };
}

export function useLiveMatches() {
  const initialClocks = useMemo(() => Object.fromEntries(matches.map((match) => [match.id, match.startSecond])), []);
  const [clocks, setClocks] = useState<Record<string, number>>(initialClocks);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setClocks((current) => {
        const next = { ...current };
        matches.forEach((match) => {
          if (!match.kickoff && current[match.id] < END_SECOND) {
            next[match.id] = Math.min(END_SECOND, current[match.id] + speed);
          }
        });
        return next;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [playing, speed]);

  const reset = () => {
    setClocks(initialClocks);
    setPlaying(true);
    setSpeed(1);
  };

  const liveMatches = matches.map((match, index) => hydrateMatch(match, clocks[match.id], index));
  const allFinished = liveMatches.filter((match) => match.status !== 'upcoming').every((match) => match.status === 'finished');

  useEffect(() => {
    if (allFinished) setPlaying(false);
  }, [allFinished]);

  return { matches: liveMatches, playing, setPlaying, speed, setSpeed, reset };
}

export function formatMatchClock(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remaining = seconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(remaining).padStart(2, '0')}`;
}
