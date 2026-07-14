'use client';

import { Spotlight } from './ui/Spotlight';
import MagicButton from './ui/MagicButton';
import { FaDownload } from 'react-icons/fa';
import { HiOutlineCodeBracket } from 'react-icons/hi2';
import { TextGenerateEffect } from './ui/TextGenerateEffect';
import { useTranslation } from 'react-i18next';

const Hero = () => {
  const { t } = useTranslation();
  return (
    <section
      id='hero'
      className='relative flex h-screen flex-col items-center justify-center overflow-hidden text-center px-6'
    >
      <Spotlight className='-top-40 left-0 md:-top-20 md:left-60' fill='white' />

      <span className='mb-4 text-sm uppercase tracking-[0.3em] text-purple-300'>
        Portfolio 2026
      </span>

      <h1 className='text-5xl md:text-7xl font-bold'>Martín Paredes</h1>

      <h2 className='mt-4 text-xl md:text-3xl font-semibold text-gray-300'>{t('heroTitle')}</h2>

      <TextGenerateEffect
        className='mt-6 max-w-3xl text-center text-lg md:text-xl lg:text-2xl text-gray-400'
        words={t('heroSubtitle')}
      />

      <div className='mt-10 flex flex-col md:flex-row gap-4'>
        <MagicButton
          tittle={t('buttonDownload')}
          href='/Cv-Paredes-Martin.pdf'
          icon={<FaDownload />}
        />

        <MagicButton
          tittle={t('buttonProjects')}
          handleClick={() =>
            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
          }
          icon={<HiOutlineCodeBracket />}
        />
      </div>
    </section>
  );
};

export default Hero;
