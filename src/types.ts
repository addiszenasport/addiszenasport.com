export type TabId = 'news' | 'transfers' | 'live' | 'saved' | 'guide';

export type Article = {
  id: string;
  title: string;
  amharicTitle: string;
  excerpt: string;
  category: 'Premier League' | 'National Team' | 'International' | 'Analysis' | 'Club News';
  image: string;
  author: string;
  authorInitials: string;
  publishedAt: string;
  readTime: number;
  featured?: boolean;
  breaking?: boolean;
  body: string[];
  quote?: { text: string; attribution: string };
  tags: string[];
};

export type Club = {
  id: string;
  name: string;
  short: string;
  city: string;
  color: string;
  accent: string;
};

export type TransferStatus = 'confirmed' | 'talks' | 'rumour' | 'contract';

export type Transfer = {
  id: string;
  player: string;
  position: string;
  age: number;
  nationality: string;
  fromClub: string;
  toClub: string;
  status: TransferStatus;
  fee: string;
  publishedAt: string;
  summary: string;
  reliability: number;
  sourceCount: number;
  image?: string;
  timeline: { label: string; detail: string; time: string }[];
};

export type MatchEventType = 'goal' | 'card' | 'substitution' | 'chance' | 'info';

export type MatchEvent = {
  second: number;
  type: MatchEventType;
  side?: 'home' | 'away';
  title: string;
  detail: string;
};

export type Match = {
  id: string;
  homeId: string;
  awayId: string;
  competition: string;
  venue: string;
  round: string;
  startSecond: number;
  kickoff?: string;
  events: MatchEvent[];
  baseStats: {
    homePossession: number;
    homeShots: number;
    awayShots: number;
    homeOnTarget: number;
    awayOnTarget: number;
    homeCorners: number;
    awayCorners: number;
  };
};

export type Notice = {
  id: string;
  title: string;
  detail: string;
  time: string;
  kind: 'score' | 'news' | 'transfer';
};
