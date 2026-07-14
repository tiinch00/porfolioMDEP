'use client';
import { motion } from 'motion/react';
import { Code2, Server, Wrench } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const About = () => {
  const { t } = useTranslation();

  const skills = [
    {
      icon: <Code2 size={20} />,
      title: t('aboutSkill1'),
      desc: t('aboutDesc1'),
    },
    {
      icon: <Server size={20} />,
      title: t('aboutSkill2'),
      desc: t('aboutDesc2'),
    },
    {
      icon: <Wrench size={20} />,
      title: t('aboutSkill3'),
      desc: t('aboutDesc3'),
    },
  ];

  return (
    <section id='about' className='min-h-screen max-w-4xl mx-auto px-6 py-24'>
      <motion.h2
        variants={item}
        className='text-xs font-medium text-center tracking-widest uppercase text-muted-foreground mb-5'
      >
        {t('about')}
      </motion.h2>
      <motion.div
        initial='hidden'
        whileInView='show'
        viewport={{ once: true }}
        variants={container}
      >
        <motion.h2 variants={item} className='text-3xl font-bold mb-1'>
          {t('aboutTitle')}
        </motion.h2>

        <motion.p variants={item} className='text-muted-foreground mb-8'>
          {t('aboutSubtitle')}
        </motion.p>

        <motion.p variants={item} className='text-muted-foreground leading-relaxed mb-10 '>
          {t('text1')}
          <span className='text-foreground font-medium'> {t('text2')}</span> {t('text3')}{' '}
          <span className='text-foreground font-medium'> {t('text4')}</span> {t('text5')}{' '}
          <span className='text-foreground font-medium'>{t('text6')}</span>
          {t('text7')}
        </motion.p>

        <motion.div variants={container} className='grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10'>
          {skills.map((s) => (
            <motion.div
              key={s.title}
              variants={item}
              className='rounded-xl border border-border bg-muted/40 p-4'
            >
              <div className='text-muted-foreground mb-2'>{s.icon}</div>
              <p className='text-sm font-medium mb-0.5'>{s.title}</p>
              <p className='text-xs text-muted-foreground leading-relaxed'>{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;
