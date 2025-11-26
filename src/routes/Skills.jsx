import React from 'react';
import { Container, Heading, Text, Box, VStack, HStack, Progress, SimpleGrid, Badge } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { skills, allSkills } from '../data/skills';
import { projects } from '../data/projects';
import { fadeInUp, staggerContainer } from '../utils/animations';

export default function Skills() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white py-20">
      <Container maxW="6xl">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {/* Header */}
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <Heading className="text-4xl lg:text-5xl font-bold mb-6">
              SKILLS
            </Heading>
            <Text className="text-xl text-gray-300">
              Technologies and tools I work with
            </Text>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Frontend Skills */}
            <motion.div variants={fadeInUp}>
              <Box className="bg-gray-800 rounded-lg p-6 border-l-4 border-blue-500">
                <Heading className="text-2xl font-bold mb-6 text-white">Frontend</Heading>
                <VStack spacing={4} align="stretch">
                  {skills.frontend.map((skill, index) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-2">
                        <Text className="text-white font-semibold">{skill.name}</Text>
                        <Text className="text-gray-400">{skill.level}%</Text>
                      </div>
                      <Progress 
                        value={skill.level} 
                        size="sm" 
                        colorScheme="blue" 
                        borderRadius="full"
                        className="bg-gray-700"
                      />
                    </div>
                  ))}
                </VStack>
              </Box>
            </motion.div>

            {/* Backend & Database Skills */}
            <motion.div variants={fadeInUp}>
              <Box className="bg-gray-800 rounded-lg p-6 border-l-4 border-green-500 mb-6">
                <Heading className="text-2xl font-bold mb-6 text-white">Backend & Database</Heading>
                <VStack spacing={4} align="stretch">
                  {[...skills.backend, ...skills.database].map((skill, index) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-2">
                        <Text className="text-white font-semibold">{skill.name}</Text>
                        <Text className="text-gray-400">{skill.level}%</Text>
                      </div>
                      <Progress 
                        value={skill.level} 
                        size="sm" 
                        colorScheme="green" 
                        borderRadius="full"
                        className="bg-gray-700"
                      />
                    </div>
                  ))}
                </VStack>
              </Box>

              {/* Tools */}
              <Box className="bg-gray-800 rounded-lg p-6 border-l-4 border-purple-500">
                <Heading className="text-2xl font-bold mb-6 text-white">Tools & Platforms</Heading>
                <SimpleGrid columns={2} spacing={4}>
                  {skills.tools.map((skill, index) => (
                    <div key={skill.name} className="text-center p-3 bg-gray-700 rounded-lg">
                      <Text className="text-white font-semibold">{skill.name}</Text>
                      <Text className="text-gray-400 text-sm">{skill.level}%</Text>
                    </div>
                  ))}
                </SimpleGrid>
              </Box>
            </motion.div>
          </div>

          {/* Projects Section */}
          <motion.div variants={fadeInUp}>
            <Heading className="text-3xl font-bold mb-8 text-center">PROJECTS</Heading>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((project, index) => (
                <Box key={project.id} className="bg-gray-800 rounded-lg p-6 border-l-4 border-yellow-500">
                  <div className="flex items-center justify-between mb-4">
                    <Text className="text-white font-semibold text-lg">{project.title}</Text>
                    <Badge colorScheme={project.status === 'completed' ? 'green' : 'yellow'}>
                      {project.status === 'completed' ? '✅' : '🔄'} {project.status}
                    </Badge>
                  </div>
                  <Text className="text-gray-300 mb-4">{project.description}</Text>
                  <HStack spacing={2} flexWrap="wrap">
                    {project.tech.slice(0, 3).map(tech => (
                      <Badge key={tech} colorScheme="blue" variant="subtle">
                        {tech}
                      </Badge>
                    ))}
                  </HStack>
                </Box>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </div>
  );
}