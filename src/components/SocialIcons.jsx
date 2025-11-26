import React from 'react';
import { motion } from 'framer-motion';
import { socialLinks } from '../data/social';

export default function SocialIcons({ variant = "right-sidebar" }) {
  const handleSocialClick = (url, name) => {
    if (name === 'Resume') {
      // Download resume
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Abu-Said-Resume.pdf';
      link.click();
    } else {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  if (variant === "right-sidebar") {
    return (
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.5 }}
        className="fixed right-6 top-1/2 transform -translate-y-1/2 z-50 hidden lg:flex flex-col items-center space-y-6"
      >
        {/* Vertical line */}
        <div className="w-0.5 h-32 bg-gradient-to-b from-gray-600 to-gray-400 mb-4"></div>
        
        {socialLinks.map((social, index) => (
          <motion.a
            key={social.name}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.8 + index * 0.1 }}
            whileHover={{ 
              scale: 1.2, 
              x: -5,
              transition: { type: "spring", stiffness: 300 }
            }}
            whileTap={{ scale: 0.9 }}
            href={social.url}
            onClick={(e) => {
              e.preventDefault();
              handleSocialClick(social.url, social.name);
            }}
            className={`${social.color} transition-all duration-300 group relative`}
            aria-label={social.name}
          >
            <social.icon className="w-5 h-5" />
            <span className="absolute right-full mr-3 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap shadow-lg">
              {social.name}
              <div className="absolute left-full top-1/2 transform -translate-y-1/2 w-2 h-2 bg-gray-900 rotate-45"></div>
            </span>
          </motion.a>
        ))}
        
        {/* Vertical line */}
        <div className="w-0.5 h-32 bg-gradient-to-b from-gray-400 to-gray-600 mt-4"></div>
      </motion.div>
    );
  }

  return null;
}