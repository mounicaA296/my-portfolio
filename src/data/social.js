import { FaGithub, FaLinkedin, FaTwitter, FaInstagram, FaEnvelope, FaFileDownload } from 'react-icons/fa';

export const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/abusaid',
    icon: FaGithub,
    color: 'text-gray-400 hover:text-white',
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/abusaid',
    icon: FaLinkedin,
    color: 'text-gray-400 hover:text-blue-400',
  },
  {
    name: 'Twitter',
    url: 'https://twitter.com/abusaid',
    icon: FaTwitter,
    color: 'text-gray-400 hover:text-sky-400',
  },
  {
    name: 'Instagram',
    url: 'https://instagram.com/abusaid',
    icon: FaInstagram,
    color: 'text-gray-400 hover:text-pink-400',
  },
  {
    name: 'Email',
    url: 'mailto:abu.said@example.com',
    icon: FaEnvelope,
    color: 'text-gray-400 hover:text-green-400',
  },
  {
    name: 'Resume',
    url: '/resume.pdf',
    icon: FaFileDownload,
    color: 'text-gray-400 hover:text-red-400',
  }
];