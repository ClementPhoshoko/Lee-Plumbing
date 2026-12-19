import { BadgeCheck, Building2, House, UsersRound } from 'lucide-react';

export { serviceLinks } from './services.js';

export const primaryLinks = [
  { label: 'Home', href: '/', Icon: House },
  { label: 'About Us', href: '/about', Icon: Building2 },
  { label: 'Who We Serve', href: '/sectors', Icon: UsersRound },
  { label: 'Compliance', href: '/compliance', Icon: BadgeCheck },
];

export const companyLinks = [
  { label: 'About Lee Plumbing', href: '/about' },
  { label: 'Who We Serve', href: '/sectors' },
  { label: 'Compliance & Registration', href: '/compliance' },
];
