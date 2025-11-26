import React, { useMemo, useState } from 'react';
import { Container, Input, HStack, Checkbox, Text, Heading, Box } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';
import { useAppContext } from '../context/AppContext';
import ProfessionalBackground from '../components/ui/ProfessionalBackground';
import { fadeInUp, staggerContainer } from '../utils/animations';

export default function Projects() {
  const { state, dispatch } = useAppContext();
  const [query, setQuery] = useState('');
  const techs = Array.from(new Set(projects.flatMap(p => p.tech)));

  const filtered = useMemo(() => {
    return projects.filter(p =>
      p.title.toLowerCase().includes(query.toLowerCase()) &&
      (state.filters.length === 0 || state.filters.every(f => p.tech.includes(f)))
    );
  }, [query, state.filters]);

  function toggleFilter(t) {
    const exists = state.filters.includes(t);
    const next = exists ? state.filters.filter(x => x !== t) : [...state.filters, t];
    dispatch({ type: 'SET_FILTERS', payload: next });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-purple-900 py-20 relative">
      <ProfessionalBackground />
      
      <Container maxW="7xl" className="relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {/* Header */}
          <motion.div variants={fadeInUp} className="text-center mb-12">
            <Text className="text-purple-400 font-semibold mb-4">My Work</Text>
            <Heading className="text-4xl lg:text-5xl font-bold mb-6 text-white">
              Featured <span className="gradient-text">Projects</span>
            </Heading>
            <Text className="text-xl text-gray-300 max-w-2xl mx-auto">
              Here are some of the projects I've worked on, showcasing my skills in full-stack development and problem-solving.
            </Text>
          </motion.div>

          {/* Filters */}
          <motion.div variants={fadeInUp} className="mb-12">
            <Box className="glass-card p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Search */}
                <div>
                  <Text className="text-white font-semibold mb-3">Search Projects</Text>
                  <Input
                    placeholder="Search by project name..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="bg-white/5 border-white/20 text-white placeholder-gray-400"
                    _placeholder={{ color: 'gray.400' }}
                  />
                </div>

                {/* Technology Filters */}
                <div>
                  <Text className="text-white font-semibold mb-3">Filter by Technology</Text>
                  <HStack spacing={3} flexWrap="wrap">
                    {techs.map(t => (
                      <Checkbox
                        key={t}
                        isChecked={state.filters.includes(t)}
                        onChange={() => toggleFilter(t)}
                        colorScheme="purple"
                        className="text-white"
                      >
                        {t}
                      </Checkbox>
                    ))}
                  </HStack>
                </div>
              </div>
            </Box>
          </motion.div>

          {/* Projects Grid */}
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
          >
            {filtered.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </motion.div>

          {/* Empty State */}
          {filtered.length === 0 && (
            <motion.div variants={fadeInUp} className="text-center py-16">
              <Text className="text-gray-400 text-xl">No projects found matching your criteria.</Text>
            </motion.div>
          )}
        </motion.div>
      </Container>
    </div>
  );
}