import React, { useState } from 'react';
import { Card, CardBody, Heading, Text, Tag, Image, Badge, Button, useDisclosure } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { ExternalLinkIcon, StarIcon } from '@chakra-ui/icons';
import ProjectModal from './ProjectModal';

const MotionCard = motion(Card);

export default function ProjectCard({ project, index }) {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <>
      <MotionCard
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        whileHover={{ 
          y: -8,
          transition: { duration: 0.3 }
        }}
        className="card-hover group cursor-pointer overflow-hidden bg-white dark:bg-dark-100 shadow-xl"
        onClick={onOpen}
      >
        {/* Image Container */}
        <div className="relative overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            className={`w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
          
          {/* Featured Badge */}
          {project.featured && (
            <Badge 
              colorScheme="yellow" 
              className="absolute top-3 left-3"
            >
              <StarIcon className="w-3 h-3 mr-1" />
              Featured
            </Badge>
          )}

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
            <Button
              rightIcon={<ExternalLinkIcon />}
              colorScheme="blue"
              size="sm"
              className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
            >
              View Details
            </Button>
          </div>
        </div>

        <CardBody className="p-6">
          <Heading size="md" className="mb-2 group-hover:text-primary-500 transition-colors">
            {project.title}
          </Heading>
          <Text fontSize="sm" className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
            {project.desc}
          </Text>
          
          {/* Technologies */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tech.slice(0, 3).map((tech) => (
              <Tag 
                key={tech} 
                size="sm" 
                colorScheme="blue" 
                variant="subtle"
              >
                {tech}
              </Tag>
            ))}
            {project.tech.length > 3 && (
              <Tag size="sm" variant="outline">
                +{project.tech.length - 3}
              </Tag>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between items-center">
            <div className="flex space-x-2">
              {project.liveUrl && (
                <Button
                  size="sm"
                  variant="outline"
                  leftIcon={<ExternalLinkIcon />}
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(project.liveUrl, '_blank');
                  }}
                >
                  Live
                </Button>
              )}
              <Button
                size="sm"
                variant="ghost"
                onClick={(e) => {
                  e.stopPropagation();
                  window.open(project.githubUrl, '_blank');
                }}
              >
                Code
              </Button>
            </div>
          </div>
        </CardBody>
      </MotionCard>

      {/* Project Modal */}
      <ProjectModal project={project} isOpen={isOpen} onClose={onClose} />
    </>
  );
}