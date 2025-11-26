import React from 'react';
import { motion } from 'framer-motion';
import { Box, Text, Progress, VStack, HStack, Tooltip } from '@chakra-ui/react';

const skills = [
  { name: 'React', level: 90, color: '61DAFB', category: 'Frontend' },
  { name: 'TypeScript', level: 85, color: '3178C6', category: 'Frontend' },
  { name: 'Node.js', level: 88, color: '339933', category: 'Backend' },
  { name: 'Python', level: 82, color: '3776AB', category: 'Backend' },
  { name: 'MongoDB', level: 78, color: '47A248', category: 'Database' },
  { name: 'PostgreSQL', level: 75, color: '336791', category: 'Database' },
  { name: 'AWS', level: 72, color: 'FF9900', category: 'DevOps' },
  { name: 'Docker', level: 70, color: '2496ED', category: 'DevOps' },
  { name: 'UI/UX Design', level: 80, color: 'FF6B6B', category: 'Design' },
  { name: 'GraphQL', level: 75, color: 'E10098', category: 'Backend' },
];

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
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function SkillsShowcase() {
  const categories = [...new Set(skills.map(skill => skill.category))];

  return (
    <div className="w-full max-w-6xl mx-auto">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {categories.map(category => (
          <motion.div
            key={category}
            variants={item}
            className="glass-effect rounded-2xl p-6 hover:transform hover:scale-105 transition-all duration-300"
          >
            <Text className="text-xl font-bold gradient-text mb-4 text-center">
              {category}
            </Text>
            <VStack spacing={4} align="stretch">
              {skills
                .filter(skill => skill.category === category)
                .map(skill => (
                  <Tooltip key={skill.name} label={`${skill.level}%`} placement="top">
                    <Box>
                      <HStack justify="space-between" mb={2}>
                        <Text className="font-semibold text-gray-700 dark:text-gray-300">
                          {skill.name}
                        </Text>
                        <Text className="text-sm text-gray-500">
                          {skill.level}%
                        </Text>
                      </HStack>
                      <Progress
                        value={skill.level}
                        size="sm"
                        colorScheme="blue"
                        borderRadius="full"
                        className="skill-progress"
                        sx={{
                          '& > div': {
                            background: `linear-gradient(90deg, #${skill.color}, #${skill.color}80)`,
                          }
                        }}
                      />
                    </Box>
                  </Tooltip>
                ))}
            </VStack>
          </motion.div>
        ))}
      </motion.div>

      {/* Tech Stack Icons */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-16"
      >
        <Text className="text-2xl font-bold text-center mb-8 gradient-text">
          Tech Stack
        </Text>
        <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-6">
          {[
            'React', 'TypeScript', 'JavaScript', 'Node.js', 'Python', 
            'MongoDB', 'PostgreSQL', 'AWS', 'Docker', 'Git', 
            'Tailwind', 'Figma', 'GraphQL', 'Next.js'
          ].map((tech, index) => (
            <motion.div
              key={tech}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.2, y: -5 }}
              className="flex flex-col items-center p-4 bg-white/10 rounded-xl hover:bg-white/20 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-sm mb-2">
                {tech.charAt(0)}
              </div>
              <Text className="text-xs font-medium text-center text-gray-700 dark:text-gray-300">
                {tech}
              </Text>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}