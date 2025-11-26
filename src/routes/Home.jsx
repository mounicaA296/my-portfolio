import React from 'react';
import { Container, Heading, Text, Button, Box, Avatar, Code, VStack, HStack } from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { DownloadIcon } from '@chakra-ui/icons';
import SocialIcons from '../components/SocialIcons';
import { personalInfo, aboutMe } from '../data/personal';
import { fadeInUp, slideInLeft, slideInRight } from '../utils/animations';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white overflow-x-hidden">
      {/* Social Icons - Right Sidebar */}
      <SocialIcons variant="right-sidebar" />

      {/* Main Content - Fixed overlapping */}
      <Container maxW="7xl" className="min-h-screen flex items-center px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full">
          {/* Left Content - Text */}
          <motion.div
            variants={slideInLeft}
            initial="initial"
            animate="animate"
            className="text-center lg:text-left order-2 lg:order-1"
          >
            {/* Greeting */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Text className="text-gray-400 text-lg mb-2 font-light">Hello,</Text>
            </motion.div>

            {/* Name & Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-6"
            >
              <Heading className="text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 leading-tight">
                This is <span className="text-white">{personalInfo.name}</span>
              </Heading>
              <Text className="text-xl lg:text-2xl text-gray-300 font-light">
                I'm a {personalInfo.title}
              </Text>
            </motion.div>

            {/* Code Snippet */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mb-8"
            >
              <Box className="bg-gray-800 rounded-lg p-4 lg:p-6 border-l-4 border-green-500 max-w-2xl">
                <Code className="text-green-400 text-xs lg:text-sm whitespace-pre-wrap font-mono leading-relaxed">
                  {aboutMe.intro}
                </Code>
              </Box>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 mb-8"
            >
              <Button
                as={Link}
                to="/contact"
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 px-6 lg:px-8 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                CONTACT ME 🚀
              </Button>
              <Button
                as="a"
                href={personalInfo.resumeUrl}
                size="lg"
                variant="outline"
                className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white font-semibold py-3 px-6 lg:px-8 rounded-lg transition-all duration-200 transform hover:scale-105"
                leftIcon={<DownloadIcon />}
                download
              >
                GET RESUME 🔥
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Content - Photo */}
          <motion.div
            variants={slideInRight}
            initial="initial"
            animate="animate"
            className="flex justify-center lg:justify-end order-1 lg:order-2 mb-8 lg:mb-0"
          >
            <motion.div
              animate={{ 
                y: [0, -10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative"
            >
              {/* Main Photo */}
              <div className="relative z-10">
                <Avatar
                  src={personalInfo.avatar}
                  className="w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 xl:w-72 xl:h-72 border-4 border-gray-700 rounded-lg shadow-2xl"
                />
              </div>
              
              {/* Background Effects */}
              <div className="absolute inset-0 -z-10">
                <motion.div
                  animate={{ 
                    rotate: 360,
                    scale: [1, 1.1, 1]
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="absolute -top-2 -right-2 w-16 h-16 bg-blue-500 rounded-lg opacity-20"
                />
                <motion.div
                  animate={{ 
                    rotate: -360,
                    scale: [1.1, 1, 1.1]
                  }}
                  transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="absolute -bottom-2 -left-2 w-12 h-12 bg-green-500 rounded-lg opacity-20"
                />
              </div>

              {/* Floating Tech Badges - Removed scattering words */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 }}
                className="absolute -bottom-4 -right-4 bg-gray-800 border border-gray-600 text-white px-3 py-1 rounded text-sm font-bold shadow-lg"
              >
                💻 Developer
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </Container>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden lg:block"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-gray-400 flex flex-col items-center"
        >
          <span className="text-sm mb-2">Scroll to explore</span>
          <div className="w-1 h-8 bg-gray-600 rounded-full">
            <motion.div
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-3 bg-white rounded-full"
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}