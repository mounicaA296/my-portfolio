import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Box } from '@chakra-ui/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { AppProvider } from './context/AppContext';

// Import pages directly (no lazy loading for testing)
import Home from './routes/Home';
import About from './routes/About';
import Experience from './routes/Experience';
import Skills from './routes/Skills';
import Education from './routes/Education';
import Projects from './routes/Projects';
import Contact from './routes/Contact';

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col bg-gray-900 text-white">
        <Navbar />
        <Box as="main" className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/education" element={<Education />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Box>
        <Footer />
      </div>
    </AppProvider>
  );
}