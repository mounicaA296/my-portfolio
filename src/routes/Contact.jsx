import React, { useState } from 'react';
import { Container, Heading, Text, Box, VStack, HStack, Input, Textarea, Button, FormControl, FormLabel, useToast } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/personal';
import { fadeInUp, staggerContainer } from '../utils/animations';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate form submission
    setTimeout(() => {
      toast({
        title: 'Message sent successfully!',
        status: 'success',
        duration: 5000,
        isClosable: true,
      });
      setForm({ name: '', email: '', message: '' });
      setLoading(false);
    }, 2000);
  };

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
              CONTACT WITH ME
            </Heading>
            <Text className="text-xl text-gray-300 max-w-2xl mx-auto">
              If you have any questions or concerns, please don't hesitate to contact me. 
              I am open to any work opportunities that align with my skills and interests.
            </Text>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div variants={fadeInUp}>
              <Box className="bg-gray-800 rounded-lg p-8 border-l-4 border-blue-500">
                <Heading className="text-2xl font-bold mb-6 text-white">
                  Get In Touch
                </Heading>
                
                <VStack spacing={6} align="start">
                  <div>
                    <Text className="text-white font-semibold mb-2">📧 Email</Text>
                    <Text className="text-gray-300">{personalInfo.email}</Text>
                  </div>
                  
                  <div>
                    <Text className="text-white font-semibold mb-2">📞 Phone</Text>
                    <Text className="text-gray-300">{personalInfo.phone}</Text>
                  </div>
                  
                  <div>
                    <Text className="text-white font-semibold mb-2">📍 Location</Text>
                    <Text className="text-gray-300">{personalInfo.location}</Text>
                  </div>
                </VStack>

                {/* Availability Status */}
                <Box className="mt-8 p-4 bg-green-500/20 rounded-lg border border-green-500/30">
                  <HStack>
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <Text className="text-green-400 font-semibold">
                      Available for new projects and opportunities
                    </Text>
                  </HStack>
                </Box>
              </Box>
            </motion.div>

            {/* Contact Form */}
            <motion.div variants={fadeInUp}>
              <Box className="bg-gray-800 rounded-lg p-8 border-l-4 border-green-500">
                <form onSubmit={handleSubmit}>
                  <VStack spacing={6}>
                    <FormControl isRequired>
                      <FormLabel className="text-white">Your Name</FormLabel>
                      <Input
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                        placeholder="Enter your full name"
                        _focus={{ borderColor: 'blue.500', boxShadow: 'none' }}
                      />
                    </FormControl>

                    <FormControl isRequired>
                      <FormLabel className="text-white">Your Email</FormLabel>
                      <Input
                        type="email"
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                        className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                        placeholder="Enter your email address"
                        _focus={{ borderColor: 'blue.500', boxShadow: 'none' }}
                      />
                    </FormControl>

                    <FormControl isRequired>
                      <FormLabel className="text-white">Your Message</FormLabel>
                      <Textarea
                        value={form.message}
                        onChange={e => setForm({ ...form, message: e.target.value })}
                        rows={6}
                        className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                        placeholder="Tell me about your project or how I can help..."
                        _focus={{ borderColor: 'blue.500', boxShadow: 'none' }}
                      />
                    </FormControl>

                    <Button
                      type="submit"
                      isLoading={loading}
                      size="lg"
                      className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-3 rounded-lg transition-all duration-200 transform hover:scale-105"
                    >
                      SEND MESSAGE 😊
                    </Button>
                  </VStack>
                </form>
              </Box>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </div>
  );
}