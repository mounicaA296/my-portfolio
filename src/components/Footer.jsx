import React from 'react'
import { Box, Text } from '@chakra-ui/react'

export default function Footer() {
  return (
    <Box as="footer" className="py-6 text-center bg-gray-800">
      <Text fontSize="sm" className="text-gray-400">
        © {new Date().getFullYear()} Mounica Arul — Built with React & ❤️
      </Text>
    </Box>
  )
}