'use client';
import { projects } from '@/app/components/data/projects';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const Projects = () => {
  const { t } = useTranslation();

  return (
    <section id='projects' className='py-20'>
      <motion.h2
        variants={item}
        className='text-xs font-medium text-center tracking-widest uppercase text-muted-foreground mb-1'
      >
        {t('projects')}
      </motion.h2>
      <div className='flex flex-wrap items-center justify-center p-4 gap-16 mt-10'>
        {projects.map((project) => (
          <div className='lg:min-h-130 h-100 sm:w-96 w-[80vw]' key={project.id}>
            <div className='text-2xl text-purple-500 text-center my-2'>{project?.title}</div>
            <div>{project?.des}</div>
            <div>{project?.img}</div>
            <div>{project?.iconLists}</div>
            <div>{project?.link}</div>
          </div>
        ))}
      </div>
    </section>
  );
};
export default Projects;
