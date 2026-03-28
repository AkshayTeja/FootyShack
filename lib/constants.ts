import { Users, Zap, Crown, MapPin, Trophy, ChevronRight } from 'lucide-react';
import { ReactNode } from 'react';

export const CLUBS = [
  'Bengaluru FC',
  'FC Bangalore',
  'Koramangala United',
  'HSR Athletic',
  'Indiranagar Stars',
  'Whitefield Warriors',
];

export const LOCALITIES = [
  'HSR Layout',
  'Whitefield',
  'Indiranagar',
  'Jayanagar',
  'MG Road',
  'Koramangala',
  'Hebbal',
  'Marathahalli',
];

export const STATS = [
  { value: '2,400+', label: 'Active Fans' },
  { value: '18', label: 'Localities' },
  { value: '6', label: 'Club Houses' },
  { value: '12K+', label: 'Messages/Day' },
];

export const TICKER_ITEMS = [
  "BFC vs Chennaiyin — 78' ⚡ LIVE",
  'Koramangala Derby this Sunday 🔥',
  'New Captain elected: @arjun_hsr',
  'War Room buzzing in Indiranagar',
  'Whitefield screening: Champions League Final',
  'Vote for your Club Captain now →',
];

export type FeatureItem = {
  iconName: string;
  num: string;
  title: string;
  desc: string;
  color: string;
};

export const FEATURES: FeatureItem[] = [
  {
    iconName: 'Users',
    num: '01',
    title: 'Hyper-Local War Rooms',
    desc: 'Connect with fellow fans in your neighborhood. Real-time banter with your people.',
    color: 'var(--volt)',
  },
  {
    iconName: 'Zap',
    num: '02',
    title: 'Categorized Club Houses',
    desc: 'Dedicated spaces for every Football club.',
    color: '#60A5FA',
  },
  {
    iconName: 'Crown',
    num: '03',
    title: 'Democratic Captaincy',
    desc: 'Vote for your monthly Club Captain in The Vault. Gamified, transparent, and live-updated for all club members.',
    color: '#F59E0B',
  },
  {
    iconName: 'MapPin',
    num: '04',
    title: 'Screenings Map',
    desc: 'Find the best match screening spots and turf bookings near you. Updated in real-time by the community.',
    color: 'var(--grass)',
  },
  {
    iconName: 'Trophy',
    num: '05',
    title: 'Tournament Hubs',
    desc: 'Massive group chats that spin up automatically around Igloabl tournaments.',
    color: '#EC4899',
  },
  {
    iconName: 'ChevronRight',
    num: '06',
    title: 'Locality Badges',
    desc: 'Every message you send carries your teams badge. Your team. Your identity. Your pride.',
    color: 'var(--volt)',
  },
];