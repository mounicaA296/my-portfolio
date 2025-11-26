import React from 'react'
import { VStack, Box, Text } from '@chakra-ui/react'


export default function Timeline({ items }) {
return (
<VStack align="start" spacing={6}>
{items.map((it, i) => (
<Box key={i} className="flex gap-4">
<div className="w-2 h-2 rounded-full bg-blue-500 mt-1" />
<div>
<Text fontWeight="bold">{it.title} — <span className="font-normal">{it.date}</span></Text>
<Text>{it.desc}</Text>
</div>
</Box>
))}
</VStack>
)
}