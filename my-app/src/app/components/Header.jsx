'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import '@/translation/i18n';
import { useTranslation } from 'react-i18next';
import { Globe, Menu, Sparkles, X } from 'lucide-react';

export default function Header() {
  const [open, setOpen] = useState(false);

  const { t, i18n } = useTranslation();

  const links = [
    {
      id: 0,
      label: t('home'),
      href: '#hero',
    },
    {
      id: 1,
      label: t('about'),
      href: '#about',
    },
    {
      id: 2,
      label: t('skills'),
      href: '#skills',
    },
    {
      id: 3,
      label: t('projects'),
      href: '#projects',
    },
    {
      id: 4,
      label: t('contact'),
      href: '#contact',
    },
  ];
  const handleLenguague = (e) => {
    const newLanguague = e.target.value;
    i18n.changeLanguage(newLanguague);
    localStorage.setItem('lenguague', newLanguague);
  };

  return (
    <header className='flex text-white px-6 py-4 fixed top-0 w-full left-0 right-0 z-50 backdrop-blur bg-neutral-950/80'>
      <div className='flex-1' />

      <ul className='hidden md:flex items-center gap-8 text-m'>
        {links.map((link) => (
          <li key={link.id} className='group'>
            <a
              href={link.href}
              className='relative text-neutral-300 hover:text-emerald-400 transition cursor-pointer'
            >
              {link.label}
              <span className='absolute left-0 -bottom-1 h-0.5 w-0 bg-emerald-400 transition-all duration-300 group-hover:w-full' />
            </a>
          </li>
        ))}
      </ul>

      <div className='flex-1 hidden md:flex items-center justify-end'>
        <div className='relative group'>
          <Globe className='absolute left-3 top-1/2 -translate-y-1/2 text-white w-4 h-4 pointer-events-none z-10 group-hover:text-purple-300 transition-colors' />
          <select
            value={i18n.language}
            onChange={handleLenguague}
            className='cursor-pointer hover:scale-105 transition-all p-1 pl-8 pr-3
          rounded-full bg-white/10 backdrop-blur-sm text-white text-sm font-bold
          border-2 border-purple-400/30 hover:border-cyan-400/50 appearance-none
          shadow-lg hover:shadow-cyan-400/20'
          >
            <option value='es' className='bg-purple-900'>
              ES
            </option>
            <option value='en' className='bg-purple-900'>
              EN
            </option>
          </select>
        </div>
      </div>
    </header>
  );
}
