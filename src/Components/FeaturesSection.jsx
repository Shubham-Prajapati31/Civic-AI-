
"use client";

import { 
  MessageSquare, 
  Smartphone, 
  Volume2, 
  Eye, 
  Clock,
  Shield,
  Sparkles,
  Users,
  Target,
  Zap,
  Globe,
  Heart
} from 'lucide-react';

const features = [
  {
    icon: MessageSquare,
    title: "WhatsApp Etiquette",
    description: "Learn proper messaging habits, handling spam, and group chat manners.",
    color: "from-blue-500 to-cyan-500",
    points: ["Forward limits", "Group rules", "Fact-checking"]
  },
  {
    icon: Smartphone,
    title: "Screen Time Management",
    description: "Balance digital life with real-world connections during meals and gatherings.",
    color: "from-purple-500 to-pink-500",
    points: ["Phone-down meals", "Digital detox", "Mindful usage"]
  },
  {
    icon: Volume2,
    title: "Public Behavior",
    description: "Understand volume etiquette and respecting shared spaces in public areas.",
    color: "from-amber-500 to-orange-500",
    points: ["Earphone usage", "Volume control", "Spatial awareness"]
  },
  {
    icon: Eye,
    title: "Content Ethics",
    description: "Create content responsibly with respect for privacy and cultural sensitivity.",
    color: "from-emerald-500 to-green-500",
    points: ["Consent matters", "Sacred spaces", "Dignity first"]
  },
  {
    icon: Clock,
    title: "Message Response",
    description: "Handle messages with empathy and proper digital communication timing.",
    color: "from-rose-500 to-red-500",
    points: ["Timely replies", "Read receipts", "Digital empathy"]
  },
  {
    icon: Shield,
    title: "Digital Safety",
    description: "Protect privacy and maintain security in all digital interactions.",
    color: "from-indigo-500 to-purple-500",
    points: ["Privacy control", "Online safety", "Data protection"]
  }
];

const stats = [
  { value: "5K+", label: "Digital Issues Solved", icon: Target },
  { value: "98%", label: "User Satisfaction", icon: Heart },
  { value: "24/7", label: "AI Availability", icon: Globe },
  { value: "50+", label: "Etiquette Topics", icon: Zap }
];

export default function FeaturesSection() {
return (
    <section id="features" className="py-20 lg:py-10 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-linear-to-b from-gray-900 via-gray-950 to-black">
        <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-cyan-500/20 to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(6,182,212,0.1),transparent_50%)]"></div>
      </div>

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-24">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-full mb-4">
            <Sparkles className="h-4 w-4 text-cyan-400" />
            <span className="text-sm font-medium text-cyan-300">Core Features</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-white">Digital Civility </span>
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Made Simple
            </span>
          </h2>
          
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            CivicAi helps you navigate the complex world of digital etiquette with practical, 
            actionable guidance across all aspects of modern digital life.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 lg:mb-20">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="relative p-6 bg-gradient-to-br from-gray-900/50 to-gray-950/50 border border-gray-800/50 rounded-2xl backdrop-blur-sm group hover:border-cyan-500/30 transition-all duration-300"
            >
              <div className="flex flex-col items-center text-center">
                <div className="mb-3 p-3 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl">
                  <stat.icon className="h-6 w-6 text-cyan-400" />
                </div>
                <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400 mt-2">{stat.label}</div>
              </div>
              
              {/* Hover effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative"
            >
              {/* Card */}
              <div className="relative h-full bg-gradient-to-br from-gray-900 to-gray-950 border border-gray-800/50 rounded-2xl p-6 overflow-hidden hover:border-cyan-500/30 transition-all duration-300 hover:scale-[1.02]">
                {/* Icon */}
                <div className="mb-6">
                  <div className="relative">
                    <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} rounded-xl blur-lg opacity-20 group-hover:opacity-30 transition-opacity`}></div>
                    <div className={`relative p-3 bg-gradient-to-r ${feature.color} rounded-xl`}>
                      <feature.icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-white">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-400">
                    {feature.description}
                  </p>

                  {/* Points */}
                  <div className="flex flex-wrap gap-2 pt-4">
                    {feature.points.map((point, pointIndex) => (
                      <span
                        key={pointIndex}
                        className="px-3 py-1.5 bg-gray-800/50 text-gray-300 rounded-lg text-xs font-medium"
                      >
                        {point}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hover Line */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-6 p-8 bg-gradient-to-br from-gray-900/50 to-gray-950/50 border border-gray-800/50 rounded-3xl backdrop-blur-sm">
            <div className="text-left">
              <h3 className="text-2xl font-bold text-white mb-2">
                Ready to Improve Your Digital Etiquette?
              </h3>
              <p className="text-gray-400">
                Join thousands who've transformed their digital interactions with CivicAi.
              </p>
            </div>
            <div className="flex-shrink-0">
              <a
                href="/ChatBot"
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/25"
              >
                <Sparkles className="h-5 w-5" />
                Start Chatting Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}