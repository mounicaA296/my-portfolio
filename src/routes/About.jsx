import React from 'react';
import { Container, Heading, Text, Box, VStack, SimpleGrid } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/personal';
import { fadeInUp, staggerContainer } from '../utils/animations';

export default function About() {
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
              ABOUT <span className="text-blue-500">ME</span>
            </Heading>
            <Text className="text-xl text-gray-300 max-w-2xl mx-auto">
              Learn more about who I am and what I do
            </Text>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Personal Info */}
            <motion.div variants={fadeInUp}>
              <Box className="bg-gray-800 rounded-lg p-8 border-l-4 border-blue-500">
                <Heading className="text-2xl font-bold mb-6 text-white">
                  Personal Information
                </Heading>
                
                <VStack spacing={4} align="start" className="text-gray-300">
                  <div>
                    <Text className="font-semibold text-white">Name:</Text>
                    <Text>{personalInfo.name}</Text>
                  </div>
                  <div>
                    <Text className="font-semibold text-white">Title:</Text>
                    <Text>{personalInfo.title}</Text>
                  </div>
                  <div>
                    <Text className="font-semibold text-white">Location:</Text>
                    <Text>{personalInfo.location}</Text>
                  </div>
                  <div>
                    <Text className="font-semibold text-white">Email:</Text>
                    <Text>{personalInfo.email}</Text>
                  </div>
                  <div>
                    <Text className="font-semibold text-white">Phone:</Text>
                    <Text>{personalInfo.phone}</Text>
                  </div>
                </VStack>
              </Box>
            </motion.div>

            {/* Bio */}
            <motion.div variants={fadeInUp}>
              <Box className="bg-gray-800 rounded-lg p-8 border-l-4 border-green-500">
                <Heading className="text-2xl font-bold mb-6 text-white">
                  My Story
                </Heading>
                
                <Text className="text-gray-300 leading-relaxed mb-6">
                  {personalInfo.bio}
                </Text>

                <Text className="text-gray-300 leading-relaxed">
                  I specialize in creating efficient, scalable solutions using modern technologies. 
                  With a passion for clean code and user experience, I strive to deliver exceptional 
                  results in every project.
                </Text>
              </Box>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div variants={fadeInUp} className="mt-16">
            <SimpleGrid columns={2} md={4} gap={6}>
              {[
                { number: "2+", label: "Years Experience" },
                { number: "50+", label: "Projects Completed" },
                { number: "20+", label: "Happy Clients" },
                { number: "10+", label: "Technologies" }
              ].map((stat, index) => (
                <Box key={stat.label} className="text-center p-6 bg-gray-800 rounded-lg">
                  <Text className="text-3xl font-bold text-white mb-2">{stat.number}</Text>
                  <Text className="text-gray-400">{stat.label}</Text>
                </Box>
              ))}
            </SimpleGrid>
          </motion.div>
        </motion.div>
      </Container>
    </div>
  );
}