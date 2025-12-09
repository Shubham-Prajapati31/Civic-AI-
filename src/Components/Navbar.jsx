"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, 
  X, 
  Sparkles, 
  Shield, 
  MessageSquare, 
  Smartphone,
  Volume2,
  Eye,
  Clock
} from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Features', href: '#features' },
    { label: 'Try Chat', href: '/ChatBot' },
    { label: 'About', href: '/About' },
  ];

  const topicIcons = [
    { icon: MessageSquare, label: 'WhatsApp' },
    { icon: Smartphone, label: 'Screen' },
    { icon: Volume2, label: 'Volume' },
    { icon: Eye, label: 'Ethics' },
    { icon: Clock, label: 'Seen' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? 'bg-gray-900/90 backdrop-blur-xl border-b border-gray-800/50' 
            : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-linear-to-r from-cyan-500 to-blue-500 rounded-xl blur-lg opacity-75"></div>
                <div className="relative p-2 bg-gray-900 rounded-xl">
                  <Shield className="h-6 w-6 text-cyan-400" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold bg-linear-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  CivicAI
                </span>
                <span className="text-xs text-gray-400 hidden sm:block">Digital Civility Guide</span>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
                    {navItems.map((item) => (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="text-gray-300 hover:text-cyan-400 transition-colors relative group"
                    >
                      {item.label}
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-linear-to-r from-cyan-500 to-blue-500 group-hover:w-full transition-all duration-300"></span>
                    </motion.a>
                    ))}
                    <motion.a
                    href="/ChatBot"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-2.5 bg-linear-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 rounded-full font-medium transition-all duration-300 shadow-lg shadow-blue-500/20"
                    >
                    Get Started
                    </motion.a>
                  </div>  

                  {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg bg-gray-800/50 backdrop-blur-sm"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden fixed top-16 left-0 right-0 z-40 bg-gray-900/95 backdrop-blur-xl border-b border-gray-800 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-6">
              <div className="space-y-4">
                {navItems.map((item) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    whileHover={{ x: 10 }}
                    className="block py-3 text-gray-300 hover:text-cyan-400 transition-colors text-lg"
                  >
                    {item.label}
                  </motion.a>
                ))}
                
                {/* Quick Topics */}
                <div className="pt-6 border-t border-gray-800">
                  <p className="text-sm text-gray-400 mb-3">Quick Topics</p>
                  <div className="flex flex-wrap gap-2">
                    {topicIcons.map((topic) => (
                      <div key={topic.label} className="flex items-center gap-2 px-3 py-2 bg-gray-800/50 rounded-lg">
                        <topic.icon className="h-4 w-4 text-cyan-400" />
                        <span className="text-sm">{topic.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}