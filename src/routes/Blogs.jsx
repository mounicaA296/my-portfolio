import React from 'react';
import { Container, Heading, Text, Box, VStack, HStack, Badge } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { blogs } from '../data/blogs';
import { fadeInUp, staggerContainer } from '../utils/animations';

export default function Blogs() {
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
              BLOGS
            </Heading>
            <Text className="text-xl text-gray-300">
              My thoughts and tutorials on web development
            </Text>
          </motion.div>

          {/* Blogs List */}
          <VStack spacing={8} align="stretch">
            {blogs.map((blog, index) => (
              <motion.div
                key={blog.id}
                variants={fadeInUp}
                className="bg-gray-800 rounded-lg p-6 lg:p-8 border-l-4 border-purple-500 hover:border-purple-400 transition-all duration-300 hover:transform hover:scale-105"
              >
                {/* Category */}
                <Badge colorScheme="purple" className="mb-2">
                  {blog.category}
                </Badge>

                {/* Title */}
                <Heading className="text-2xl lg:text-3xl font-bold mb-4 text-white">
                  {blog.title}
                </Heading>

                {/* Meta Info */}
                <HStack spacing={4} className="mb-4 text-gray-400 text-sm">
                  <Text>{blog.date}</Text>
                  <Text>•</Text>
                  <Text>{blog.readTime}</Text>
                </HStack>

                {/* Excerpt */}
                <Text className="text-gray-300 leading-relaxed mb-4">
                  {blog.excerpt}
                </Text>

                {/* Tags */}
                <HStack spacing={2} flexWrap="wrap">
                  {blog.tags.map(tag => (
                    <Badge key={tag} colorScheme="blue" variant="subtle">
                      {tag}
                    </Badge>
                  ))}
                </HStack>
              </motion.div>
            ))}
          </VStack>
        </motion.div>
      </Container>
    </div>
  );
}