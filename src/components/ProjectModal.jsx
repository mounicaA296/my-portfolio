import React from 'react';
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  Text,
  Badge,
  HStack,
  Button
} from '@chakra-ui/react';

export default function ProjectModal({ project, isOpen, onClose }) {
  if (!project) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="xl">
      <ModalOverlay />

      <ModalContent className="bg-gray-800 text-white">
        <ModalHeader>{project.title}</ModalHeader>
        <ModalCloseButton />

        <ModalBody className="pb-6">

          <Text className="mb-4">{project.description}</Text>

          <HStack className="mb-4">
            {project.tech?.map((tech) => (
              <Badge key={tech} colorScheme="blue">
                {tech}
              </Badge>
            ))}
          </HStack>

          <div className="flex space-x-4">
            {project.liveUrl && (
              <Button
                as="a"
                href={project.liveUrl}
                target="_blank"
                colorScheme="blue"
              >
                Live Demo
              </Button>
            )}

            {project.githubUrl && (
              <Button
                as="a"
                href={project.githubUrl}
                target="_blank"
                variant="outline"
              >
                GitHub
              </Button>
            )}
          </div>

        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
