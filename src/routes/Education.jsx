import React from 'react';
import { Container, Heading, Text, Box, VStack, Badge } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { education } from '../data/education';
import { fadeInUp, staggerContainer } from '../utils/animations';

export default function Education() {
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
              EDUCATION
            </Heading>
            <Text className="text-xl text-gray-300">
              My academic background and qualifications
            </Text>
          </motion.div>

          {/* Education Timeline */}
          <VStack spacing={8} align="stretch">
            {education.map((edu, index) => (
              <motion.div
                key={edu.id}
                variants={fadeInUp}
                className="bg-gray-800 rounded-lg p-6 lg:p-8 border-l-4 border-green-500 hover:border-green-400 transition-all duration-300 hover:transform hover:scale-105"
              >
                {/* Period */}
                <Badge colorScheme="green" className="mb-4">
                  {edu.period}
                </Badge>

                {/* Degree & Institution */}
                <Heading className="text-2xl lg:text-3xl font-bold mb-2 text-white">
                  {edu.degree}
                </Heading>
                <Text className="text-xl text-green-400 font-semibold mb-4">
                  {edu.institution}
                </Text>

                {/* Location */}
                <Text className="text-gray-400 mb-2">
                  📍 {edu.location}
                </Text>

                {/* Description */}
                <Text className="text-gray-300 leading-relaxed">
                  {edu.description}
                </Text>
              </motion.div>
            ))}
          </VStack>
        </motion.div>
      </Container>
    </div>
  );
}