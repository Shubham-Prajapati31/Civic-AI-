// components/HeroSection.js
"use client";

import { motion } from 'framer-motion';
import { Sparkles, Shield, Users, Target, ChevronRight } from 'lucide-react';

export default function HeroSection() {
  const features = [
    { icon: Shield, title: 'Non-judgmental', desc: 'Guidance without criticism' },
    { icon: Users, title: 'Community Focused', desc: 'Built for Indian youth' },
    { icon: Target, title: 'Practical Tips', desc: 'Actionable solutions' },
    { icon: Sparkles, title: 'AI-Powered', desc: 'Smart, contextual advice' },
  ];

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-linear-to-br from-gray-900 via-gray-950 to-black">
        {/* Animated Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-size-[4rem_4rem] mask-[radial-gradient(ellipse_at_center,white,transparent_70%)]"></div>
        
        {/* Floating Orbs */}
        <motion.div
          animate={{ 
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{ 
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{ 
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
        />
      </div>

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-linear-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-full mb-6"
            >
              <Sparkles className="h-4 w-4 text-cyan-400" />
              <span className="text-sm font-medium text-cyan-300">AI-Powered Civility Guide</span>
            </motion.div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6">
              <span className="block text-gray-300">Master The Art Of</span>
              <span className="block bg-linear-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Digital Civic Behaviour
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-gray-400 mb-8 max-w-2xl mx-auto lg:mx-0">
              Your friendly AI guide to respectful and responsible digital behavior. 
              Get practical advice on WhatsApp etiquette, screen habits, public courtesy, and more.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <motion.a
              href="/ChatBot"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-linear-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 rounded-full font-semibold text-lg transition-all duration-300 shadow-xl shadow-blue-500/25"
              >
              Try CivicAI Chat
              <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </motion.a>
              
              <motion.a
              href="#features"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gray-800/50 hover:bg-gray-800 border border-gray-700 rounded-full font-semibold text-lg transition-all duration-300 backdrop-blur-sm"
              >
              Learn More
              </motion.a>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-4 max-w-xl lg:max-w-none">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                  className="p-4 bg-gray-900/30 backdrop-blur-sm border border-gray-800/50 rounded-xl hover:border-cyan-500/30 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-linear-to-br from-cyan-500/10 to-blue-500/10 rounded-lg group-hover:scale-110 transition-transform">
                      <feature.icon className="h-5 w-5 text-cyan-400" />
                    </div>
                    <div className="text-left">
                      <h4 className="font-semibold text-white">{feature.title}</h4>
                      <p className="text-sm text-gray-400">{feature.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Side - Animated Preview */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            {/* Chat Preview Card */}
            <div className="relative bg-linear-to-br from-gray-900 to-gray-950 border border-gray-800/50 rounded-3xl p-8 shadow-2xl">
              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -left-4 p-3 bg-linear-to-r from-cyan-600 to-blue-600 rounded-xl shadow-lg"
              >
                <Sparkles className="h-6 w-6 text-white" />
              </motion.div>
              
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                className="absolute -top-2 -right-4 p-3 bg-linear-to-r from-purple-600 to-pink-600 rounded-xl shadow-lg"
              >
                <Users className="h-6 w-6 text-white" />
              </motion.div>

              {/* Chat Content */}
              <div className="space-y-6">
                {/* Bot Message */}
                <div className="flex gap-3">
                  <div className="shrink-0">
                    <div className="p-2 bg-linear-to-r from-cyan-500 to-blue-500 rounded-xl">
                      <Shield className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div className="bg-gray-800/50 rounded-2xl rounded-tl-none p-4 max-w-[80%]">
                    <p className="text-gray-300">
                      Hi! I'm CivicAI. Ask me about digital etiquette, public behavior, or social media manners!
                    </p>
                    <div className="flex gap-2 mt-3">
                      <span className="text-xs px-2 py-1 bg-cyan-500/10 text-cyan-400 rounded-full">Civility</span>
                      <span className="text-xs px-2 py-1 bg-blue-500/10 text-blue-400 rounded-full">Etiquette</span>
                      <span className="text-xs px-2 py-1 bg-purple-500/10 text-purple-400 rounded-full">Respect</span>
                    </div>
                  </div>
                </div>

                {/* User Message */}
                <div className="flex gap-3 justify-end">
                  <div className="bg-linear-to-r from-blue-500 to-cyan-500 rounded-2xl rounded-tr-none p-4 max-w-[80%]">
                    <p className="text-white">Is watching reels loudly in bus rude?</p>
                  </div>
                  <div className="shrink-0">
                    <div className="p-2 bg-linear-to-r from-purple-500 to-pink-500 rounded-xl">
                      <Users className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </div>

                {/* Typing Indicator */}
                <motion.div
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="flex gap-3"
                >
                  <div className="shrink-0">
                    <div className="p-2 bg-linear-to-r from-cyan-500 to-blue-500 rounded-xl">
                      <Shield className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div className="bg-gray-800/50 rounded-2xl rounded-tl-none p-4">
                    <div className="flex gap-2">
                      <div className="h-2 w-2 bg-cyan-400 rounded-full animate-pulse"></div>
                      <div className="h-2 w-2 bg-blue-400 rounded-full animate-pulse delay-150"></div>
                      <div className="h-2 w-2 bg-cyan-400 rounded-full animate-pulse delay-300"></div>
                    </div>
                  </div>
                </motion.div>

                {/* Input Preview */}
                <div className="mt-8">
                  <div className="relative">
                    <input 
                      type="text" 
                      disabled
                      placeholder="Ask about digital civility..."
                      className="w-full px-6 py-4 bg-gray-800/30 border border-gray-700/50 rounded-2xl text-gray-400 placeholder-gray-500 backdrop-blur-sm"
                    />
                    <button className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-linear-to-r from-cyan-600 to-blue-600 rounded-xl">
                      <ChevronRight className="h-5 w-5 text-white" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="absolute -bottom-6 -right-6 bg-gray-900/80 backdrop-blur-xl border border-gray-800 rounded-2xl p-6 shadow-2xl"
            >
              <div className="text-center">
                <div className="text-2xl font-bold bg-linear-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">5K+</div>
                <div className="text-sm text-gray-400">Civility Queries Solved</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="text-center">
          <div className="h-8 w-0.5 bg-linear-to-b from-cyan-400 to-transparent mx-auto mb-2"></div>
          <span className="text-sm text-gray-400">Scroll to explore</span>
        </div>
      </motion.div>
    </section>
  );
}