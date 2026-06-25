import { Orbit, Wand2, ScanLine, Radar, Bot, Glasses } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface NavTab {
  id: string;
  label: string;
  icon: LucideIcon;
}

export const NAV_TABS: NavTab[] = [
  { id: 'home', label: 'Home', icon: Orbit },
  { id: 'services', label: 'Services', icon: Wand2 },
  { id: 'portfolio', label: 'Showcase', icon: ScanLine },
  { id: 'pricing', label: 'Plans', icon: Radar },
  { id: 'ai-tools', label: 'Creator AI', icon: Bot },
  { id: 'contact', label: 'Connect', icon: Glasses }
];

export const MOBILE_NAV_ITEMS = [
  { id: 'home', label: 'Home Overview' },
  { id: 'services', label: 'Our Services' },
  { id: 'portfolio', label: 'Viral Portfolio' },
  { id: 'pricing', label: 'Premium Plans' },
  { id: 'ai-tools', label: 'Creator AI Suite' },
  { id: 'contact', label: 'Contact Agency' }
];

export const FOOTER_NAV_ITEMS = ['home', 'services', 'portfolio', 'pricing', 'ai-tools'];

export const CALENDLY_URL = 'https://cal.com/priyanshu-rathod-tpvu4k/30min';
