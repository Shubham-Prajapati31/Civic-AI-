"use client";

import { useEffect, useState } from 'react';
import { 
  Heart, 
  Github, 
  Twitter, 
  Linkedin, 
  Mail, 
  Shield, 
  Sparkles,
  Globe,
  MessageSquare,
  Smartphone,
  Users,
  Zap,
  ArrowUpRight
} from 'lucide-react';

export default function Footer() {
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const socialLinks = [
    { icon: Github, label: 'GitHub', href: 'https://github.com', color: 'hover:text-gray-100' },
    { icon: Twitter, label: 'Twitter', href: 'https://twitter.com', color: 'hover:text-blue-400' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com', color: 'hover:text-blue-500' },
    { icon: Mail, label: 'Email', href: 'mailto:hello@CivicAi.com', color: 'hover:text-cyan-400' },
  ];

  const quickLinks = [
    { icon: MessageSquare, label: 'Chat Demo', href: '#chatbot' },
    { icon: Smartphone, label: 'Features', href: '#features' },
    { icon: Users, label: 'About Us', href: '#about' },
    
  ];

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-gray-900 via-gray-950 to-black">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cyan-500/5 to-transparent"></div>
        <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        
        {/* Top Section */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
          
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="relative">
                <div className="p-3 bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-500 rounded-xl shadow-lg shadow-cyan-500/20">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 h-3 w-3 bg-green-400 rounded-full animate-pulse ring-2 ring-gray-900"></div>
              </div>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent">
                  CivicAI
                </h3>
                <p className="text-sm text-gray-400 mt-1">Your Digital Civility Companion</p>
              </div>
            </div>
            
            <p className="text-gray-300 mb-6 max-w-lg">
              Empowering millions with AI-driven etiquette guidance. We're building a more respectful digital world, one conversation at a time.
            </p>
            
            

            
          </div>

          {/* Links Section */}
          <div>
            <div className="grid sm:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold text-white mb-6 text-lg flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-cyan-400" />
                  Quick Links
                </h4>
                <div className="grid gap-3">
                  {quickLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="group flex items-center gap-2 text-gray-400 hover:text-cyan-300 transition-all hover:translate-x-1"
                    >
                      <link.icon className="h-4 w-4 group-hover:text-cyan-400 transition-colors" />
                      <span className="text-sm">{link.label}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-6 text-lg flex items-center gap-2">
                  <Globe className="h-4 w-4 text-blue-400" />
                  Connect With Us
                </h4>
                <div className="grid gap-3">
                  <div className="flex items-center gap-3">
                    {socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        className={`p-2.5 bg-gray-800/50 backdrop-blur-sm rounded-lg border border-gray-700/50 ${social.color} transition-all hover:scale-110 hover:border-cyan-500/30`}
                        title={social.label}
                      >
                        <social.icon className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                  
                  <div className="mt-4 p-4 bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-lg border border-gray-700/50">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="h-2 w-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-sm text-gray-300">Live AI Assistant</span>
                    </div>
                    <p className="text-xs text-gray-400">
                      Real-time digital etiquette guidance powered by advanced AI
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gray-700/50 to-transparent my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          {/* Copyright */}
          <div className="text-center w-full">
            <p className="text-gray-400 text-sm mx-auto">
              © {currentYear} <span className="text-cyan-300">CivicAI</span>. Crafted with care for the digital generation.
            </p>
            <p className="text-gray-500 text-xs mt-2 flex items-center justify-center gap-1 mx-auto">
              <Heart className="h-3 w-3 text-red-400 animate-pulse" />
              Made with love for a more respectful internet
            </p>
          </div>

        </div>

       

        {/* Back to Top */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 p-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full shadow-lg hover:shadow-cyan-500/30 hover:scale-110 transition-all z-50"
          title="Back to top"
        >
          <ArrowUpRight className="h-5 w-5 text-white rotate-45" />
        </button>
      </div>

      {/* Bottom Glow */}
      <div className="h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 shadow-lg shadow-cyan-500/30"></div>
    </footer>
  );
}