import React from 'react';
import { Linkedin, Send, Instagram } from 'lucide-react';
import { BrandIcon } from './ui.jsx';

export const UPWORK_URL = 'https://www.upwork.com/freelancers/~0133f4dd6dbac80057';

export const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/petros-asmamaw-172ab4375', icon: <Linkedin size={18} /> },
  { label: 'Upwork', href: UPWORK_URL, icon: <BrandIcon slug="upwork" className="w-[18px] h-[18px]" /> },
  { label: 'Telegram', href: 'https://t.me/Nehemiah00', icon: <Send size={18} /> },
  { label: 'Instagram', href: 'https://www.instagram.com/piter._rock', icon: <Instagram size={18} /> },
];

export const NAV_LINKS = [
  { name: 'Services', href: '#services' },
  { name: 'Work', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Resume', href: '#resume' },
  { name: 'Contact', href: '#contact' },
];
