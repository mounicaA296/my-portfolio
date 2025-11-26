import React from 'react';
import { motion } from 'framer-motion';
import { Tooltip, Image, Box } from '@chakra-ui/react';
import { techStack } from '../../data/techStack';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, scale: 0 },
  show: { opacity: 1, scale: 1 }
};

export default function TechLogos({ category = 'all', className = "" }) {
  const technologies = category === 'all' 
    ? [...techStack.frontend, ...techStack.backend, ...techStack.tools]
    : techStack[category];

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className={`grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4 ${className}`}
    >
      {technologies.map((tech, index) => (
        <Tooltip key={tech.name} label={`${tech.name} - ${tech.level}%`} placement="top">
          <motion.div
            variants={item}
            whileHover={{ 
              scale: 1.2, 
              y: -5,
              transition: { type: "spring", stiffness: 300 }
            }}
            className="flex flex-col items-center p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300 border border-white/10 hover:border-primary-500/30 group"
          >
            <Box className="relative">
              <Image
                src={tech.logo}
                alt={tech.name}
                className="w-12 h-12 object-contain filter group-hover:brightness-125 transition-all duration-300"
              />
              {/* Skill level indicator */}
              <div className="absolute -bottom-1 left-0 right-0 h-1 bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${tech.level}%` }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                  className="h-full bg-gradient-to-r from-primary-500 to-purple-500"
                />
              </div>
            </Box>
            <span className="text-xs font-medium text-center mt-2 text-gray-300 group-hover:text-white transition-colors">
              {tech.name}
            </span>
          </motion.div>
        </Tooltip>
      ))}
    </motion.div>
  );
}