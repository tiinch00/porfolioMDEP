'use client';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import MagicButton from './ui/MagicButton';
import { useTranslation } from 'react-i18next';
import { FaCopy, FaCheck } from 'react-icons/fa';
import { motion } from 'motion/react';
import { useState } from 'react';

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const Contact = () => {
  const { t } = useTranslation();

  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText('mdep171@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <section id='contact' className='min-h-screen max-w-6xl mx-auto px-6 py-24'>
      <motion.h2
        variants={item}
        className='text-xs font-medium text-center tracking-widest uppercase text-muted-foreground mb-1'
      >
        {t('contact')}
      </motion.h2>

      <motion.div
        initial='hidden'
        variants={container}
        className='mt-10 grid grid-col items-center justify-center gap-6'
      >
        <MagicButton
          tittle={copied ? t('copied') : 'mdep171@gmail.com'}
          icon={copied ? <FaCheck /> : <FaCopy />}
          handleClick={handleCopy}
        />

        <motion.div className='flex justify-center gap-5'>
          <motion.a
            variants={item}
            initial='hidden'
            animate='visible'
            whileInView='show'
            viewport={{ once: true }}
            href='https://github.com/tiinch00'
            target='_blank'
            rel='noopener noreferrer'
            aria-label='GitHub'
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.85 }}
            className='
              relative p-3 rounded-2xl
              text-neutral-700 dark:text-neutral-400
              hover:text-purple-500 dark:hover:text-purple-600
              active:scale-90 active:bg-emerald-200 dark:active:bg-emerald-800/40
              transition-all duration-200 ease-out
              touch-manipulation select-none
              focus-visible:outline-none focus-visible:ring-2 
              focus-visible:ring-emerald-400
            '
            style={{ WebkitTapHighlightColor: 'transparent' }}
          >
            <FaGithub size={40} strokeWidth={2} />
            <span className='text-white'>GitHub</span>
          </motion.a>

          <motion.a
            variants={item}
            initial='hidden'
            animate='visible'
            whileInView='show'
            viewport={{ once: true }}
            href='https://www.linkedin.com/in/martin-paredes-966178379/'
            target='_blank'
            rel='noopener noreferrer'
            aria-label='LinkedIn'
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.85 }}
            className='
              relative p-3 rounded-2xl
              text-neutral-700 dark:text-neutral-400
              hover:text-purple-500 dark:hover:text-purple-600
              active:scale-90 active:bg-emerald-200 dark:active:bg-emerald-800/40
              transition-all duration-200 ease-out
              touch-manipulation select-none
              focus-visible:outline-none focus-visible:ring-2 
              focus-visible:ring-emerald-400
            '
            style={{ WebkitTapHighlightColor: 'transparent' }}
          >
            <FaLinkedin size={40} strokeWidth={2} />
            <span className='text-white'>LinkedIn</span>
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
};
export default Contact;
