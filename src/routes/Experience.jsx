import React from 'react';
import { Container, Heading, Text, Box, VStack, HStack, Badge } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { experience } from '../data/experience';
import { fadeInUp, staggerContainer } from '../utils/animations';

export default function Experience() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white py-20">
      <Container maxW="4xl">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {/* Header */}
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <Heading className="text-4xl lg:text-5xl font-bold mb-6">
              EXPERIENCES
            </Heading>
            <Text className="text-xl text-gray-300">
              My professional journey in software development
            </Text>
          </motion.div>

          {/* Experience Timeline */}
          <VStack spacing={8} align="stretch">
            {experience.map((exp, index) => (
              <motion.div
                key={exp.id}
                variants={fadeInUp}
                className="bg-gray-800 rounded-lg p-6 lg:p-8 border-l-4 border-blue-500 hover:border-blue-400 transition-all duration-300 hover:transform hover:scale-105"
              >
                {/* Period */}
                <Badge colorScheme="blue" className="mb-4">
                  {exp.period}
                </Badge>

                {/* Title & Company */}
                <Heading className="text-2xl lg:text-3xl font-bold mb-2 text-white">
                  {exp.title}
                </Heading>
                <Text className="text-xl text-blue-400 font-semibold mb-4">
                  {exp.company}
                </Text>

                {/* Description */}
                <Text className="text-gray-300 mb-6 leading-relaxed">
                  {exp.description}
                </Text>

                {/* Technologies */}
                <div className="mb-4">
                  <Text className="text-white font-semibold mb-2">Technologies:</Text>
                  <HStack spacing={2} flexWrap="wrap">
                    {exp.technologies.map(tech => (
                      <Badge key={tech} colorScheme="green" variant="subtle">
                        {tech}
                      </Badge>
                    ))}
                  </HStack>
                </div>

                {/* Achievements */}
                <div>
                  <Text className="text-white font-semibold mb-2">Key Achievements:</Text>
                  <VStack spacing={2} align="start">
                    {exp.achievements.map((achievement, idx) => (
                      <div key={idx} className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                        <Text className="text-gray-300 text-sm">{achievement}</Text>
                      </div>
                    ))}
                  </VStack>
                </div>
              </motion.div>
            ))}
          </VStack>
        </motion.div>
      </Container>
    </div>
  );
}