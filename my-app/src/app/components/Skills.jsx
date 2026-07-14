'use client';
import { useTranslation } from 'react-i18next';
import { FaReact, FaNodeJs, FaGitAlt, FaGithub, FaAws } from 'react-icons/fa';
import {
  SiNextdotjs,
  SiMongodb,
  SiTailwindcss,
  SiExpress,
  SiJavascript,
  SiVercel,
  SiVscode,
} from 'react-icons/si';

import { motion } from 'motion/react';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const VsCodeIcon = () => (
  <svg viewBox='0 0 100 100' width='1em' height='1em' fill='currentColor'>
    <path d='M74.9 17.1L51.4 38.6 32.8 22.5 26 26.8v46.4l6.8 4.3 18.6-16.1 23.5 21.5L81 78V22l-6.1-4.9zM33 65.1V34.9l18 15.1-18 15.1z' />
  </svg>
);

const DynamoDBIcon = () => (
  <svg viewBox='0 0 24 24' width='1em' height='1em' fill='currentColor'>
    <path d='M12 1.5C7.5 1.5 4 3.4 4 5.8v12.4c0 2.4 3.5 4.3 8 4.3s8-1.9 8-4.3V5.8c0-2.4-3.5-4.3-8-4.3zm0 1.5c3.9 0 6.5 1.6 6.5 2.8S15.9 8.6 12 8.6 5.5 7 5.5 5.8 8.1 3 12 3zm6.5 5.8v2.8c0 1.2-2.6 2.8-6.5 2.8S5.5 12.8 5.5 11.6V8.8c1.4 1 3.7 1.6 6.5 1.6s5.1-.6 6.5-1.6zm0 5.6v2.8c0 1.2-2.6 2.8-6.5 2.8S5.5 18.4 5.5 17.2v-2.8c1.4 1 3.7 1.6 6.5 1.6s5.1-.6 6.5-1.6z' />
  </svg>
);

const AmplifyIcon = () => (
  <svg viewBox='0 0 24 24' width='1em' height='1em' fill='currentColor'>
    <path d='M12 2L2 19.5h4.6l1.7-3h7.4l1.7 3H22L12 2zm0 4.6l2.8 5H9.2l2.8-5z' />
  </svg>
);

const tags = ['React', 'Next.js', 'Node.js', 'MongoDB', 'Socket.io', 'Linux', 'TypeScript'];

const Skills = () => {
  const { t } = useTranslation();
  return (
    <section id='skills' className='min-h-screen max-w-6xl mx-auto px-6 py-24'>
      <motion.h2
        variants={item}
        className='text-xs font-medium text-center tracking-widest uppercase text-muted-foreground mb-1'
      >
        {t('technologies')}
      </motion.h2>

      <motion.div
        initial='hidden'
        whileInView='show'
        viewport={{ once: true }}
        variants={container}
        className='grid grid-cols-4'
      >
        <motion.div
          variants={container}
          className='flex flex-col items-center gap-8 text-5xl py-10'
        >
          <motion.h2 variants={item} className='text-3xl font-bold'>
            Frontend
          </motion.h2>
          <motion.div variants={item} className='flex flex-col items-center'>
            <FaReact />
            <span className='text-xs mt-2'>React</span>
          </motion.div>
          <motion.div variants={item} className='flex flex-col items-center'>
            <SiNextdotjs />
            <span className='text-xs mt-2'>Next.js</span>
          </motion.div>
          <motion.div variants={item} className='flex flex-col items-center'>
            <SiJavascript />
            <span className='text-xs mt-2'>JavaScript</span>
          </motion.div>
          <motion.div variants={item} className='flex flex-col items-center'>
            <SiTailwindcss />
            <span className='text-xs mt-2'>Tailwind CSS</span>
          </motion.div>
        </motion.div>

        <motion.div
          variants={container}
          className='flex flex-col items-center gap-8 text-5xl py-10'
        >
          <motion.h2 variants={item} className='text-3xl font-bold'>
            Backend
          </motion.h2>
          <motion.div variants={item} className='flex flex-col items-center'>
            <FaNodeJs />
            <span className='text-xs mt-2'>Node.js</span>
          </motion.div>
          <motion.div variants={item} className='flex flex-col items-center'>
            <SiExpress />
            <span className='text-xs mt-2'>Express</span>
          </motion.div>
          <motion.div variants={item} className='flex flex-col items-center'>
            <SiMongodb />
            <span className='text-xs mt-2'>MongoDB</span>
          </motion.div>
        </motion.div>

        <motion.div
          variants={container}
          className='flex flex-col items-center gap-8 text-5xl py-10'
        >
          <motion.h2 variants={item} className='text-3xl font-bold'>
            Cloud / AWS
          </motion.h2>

          <motion.div variants={item} className='flex flex-col items-center'>
            <FaAws />
            <span className='text-xs mt-2'>AWS</span>
          </motion.div>
          <motion.div variants={item} className='flex flex-col items-center'>
            <AmplifyIcon />
            <span className='text-xs mt-2'>Amplify</span>
          </motion.div>

          <motion.div variants={item} className='flex flex-col items-center'>
            <DynamoDBIcon />
            <span className='text-xs mt-2'>DynamoDB</span>
          </motion.div>
        </motion.div>

        <motion.div
          variants={container}
          className='flex flex-col items-center gap-8 text-5xl py-10'
        >
          <motion.h2 variants={item} className='text-3xl font-bold'>
            {t('tools')}
          </motion.h2>
          <motion.div variants={item} className='flex flex-col items-center'>
            <FaGitAlt />
            <span className='text-xs mt-2'>Git</span>
          </motion.div>
          <motion.div variants={item} className='flex flex-col items-center'>
            <FaGithub />
            <span className='text-xs mt-2'>GitHub</span>
          </motion.div>
          <motion.div variants={item} className='flex flex-col items-center'>
            <VsCodeIcon />
            <span className='text-xs mt-2'>VS Code</span>
          </motion.div>
          <motion.div variants={item} className='flex flex-col items-center'>
            <SiVercel />
            <span className='text-xs mt-2'>Vercel</span>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Skills;
