// components/AboutSection.js
"use client";

import { 
  Shield, 
  Sparkles, 
  MessageSquare,
  Smartphone,
  Volume2,
  Eye,
  Clock,
  Target, 
  Users, 
  Globe,
  Heart,
  Award,
  BookOpen,
  Lightbulb,
  CheckCircle,
  ChevronRight
} from 'lucide-react';

const coreTopics = [
  {
    icon: MessageSquare,
    title: "WhatsApp Spam & Good Morning Messages",
    subtitle: "Stop the forward culture!",
    description: "Learn why constant forwards waste time, data, and attention. Promote quality conversations over quantity.",
    color: "from-blue-500 to-cyan-500",
    keyPoints: ["Ask before adding to groups", "Limit daily forwards", "Fact-check before sharing", "Respect group rules"]
  },
  {
    icon: Smartphone,
    title: "Screen Addiction",
    subtitle: "Using phones during meals is rude",
    description: "Understand why constantly checking phones during social interactions disrespects people present with you.",
    color: "from-purple-500 to-pink-500",
    keyPoints: ["Phone-down meals", "Focus on real connections", "Set screen time limits", "Digital detox practices"]
  },
  {
    icon: Volume2,
    title: "Loud Videos in Public",
    subtitle: "Earphones exist for a reason!",
    description: "Respect shared spaces by keeping volume personal. Public areas are for everyone's comfort.",
    color: "from-amber-500 to-orange-500",
    keyPoints: ["Always use earphones", "Check volume levels", "Respect quiet zones", "Politely ask others"]
  },
  {
    icon: Eye,
    title: "Reel-Making Ethics",
    subtitle: "No filming in temples/accident spots",
    description: "Create content responsibly with respect for privacy, dignity, and cultural sensitivity.",
    color: "from-emerald-500 to-green-500",
    keyPoints: ["Always ask permission", "Avoid sacred places", "Respect privacy", "Sensitive content"]
  },
  {
    icon: Clock,
    title: "Leaving People on 'Seen'",
    subtitle: "Don't ignore important messages",
    description: "Handle digital communication with empathy and timely responses to maintain healthy relationships.",
    color: "from-rose-500 to-red-500",
    keyPoints: ["Timely replies", "Acknowledge messages", "Set expectations", "Digital empathy"]
  }
];

const values = [
  {
    icon: Shield,
    title: "Privacy First",
    description: "We never store personal conversations. Your privacy is our top priority.",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: Heart,
    title: "Empathy Driven",
    description: "We believe in understanding before advising, always with compassion.",
    color: "from-rose-500 to-pink-500"
  },
  {
    icon: Globe,
    title: "Cultural Context",
    description: "Tailored guidance that respects Indian cultural values and norms.",
    color: "from-emerald-500 to-green-500"
  },
  {
    icon: Award,
    title: "Excellence",
    description: "Constantly improving our AI to provide the best possible guidance.",
    color: "from-amber-500 to-orange-500"
  }
];

const team = [
  {
    name: "Digital Ethicists",
    role: "Behavior Experts",
    description: "Specialists in digital psychology and online behavior patterns",
    color: "from-cyan-500 to-blue-500"
  },
  {
    name: "AI Engineers",
    role: "Tech Wizards",
    description: "Building ethical AI systems for meaningful conversations",
    color: "from-purple-500 to-pink-500"
  },
  {
    name: "Youth Advisors",
    role: "College Ambassadors",
    description: "Ensuring relevance to Indian youth context and issues",
    color: "from-emerald-500 to-green-500"
  }
];

const milestones = [
  { year: "2023", event: "Concept Development", description: "Research phase on digital civility gaps" },
  { year: "2024", event: "Beta Launch", description: "First version with 1000+ users" },
  { year: "2024", event: "AI Integration", description: "Powered by Gemini AI for smarter responses" },
  { year: "2025", event: "Global Expansion", description: "Planning multi-language support" }
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-10 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-linear-to-b from-black via-gray-950 to-gray-900">
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[4rem_4rem] mask-[radial-gradient(ellipse_at_center,white,transparent_70%)]"></div>
        </div>
        
        {/* Floating Orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-24">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-linear-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-full mb-4">
            <Sparkles className="h-4 w-4 text-cyan-400" />
            <span className="text-sm font-medium text-cyan-300">Our Mission</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-white">What is </span>
            <span className="bg-linear-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              CivicAi?
            </span>
          </h2>
          
          <p className="text-lg text-gray-400 max-w-4xl mx-auto">
            CivicAi is India's first AI-powered Digital Civility Guide, designed to help you navigate 
            the complex world of online etiquette and respectful digital behavior. We bridge the gap 
            between technology advancement and basic digital manners.
          </p>
        </div>

        {/* What We Address Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-linear-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-full mb-4">
              <Target className="h-4 w-4 text-cyan-400" />
              <span className="text-sm font-medium text-cyan-300">We Address 5 Core Digital Issues</span>
            </div>
            
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6">
              Be Smart. Stay Respectful.
            </h3>
            
            <p className="text-lg text-gray-400 max-w-3xl mx-auto">
              In a world where digital habits shape relationships, CivicAi helps you make better choices 
              in these common yet impactful situations.
            </p>
          </div>

          {/* Core Topics Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreTopics.map((topic, index) => (
              <div
                key={index}
                className="group relative"
              >
                {/* Card */}
                <div className="relative h-full bg-linear-to-br from-gray-900 to-gray-950 border border-gray-800/50 rounded-2xl p-6 overflow-hidden hover:border-cyan-500/30 transition-all duration-300 hover:scale-[1.02]">
                  {/* Icon with Number */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative">
                      <div className={`absolute inset-0 bg-linear-to-r ${topic.color} rounded-xl blur-lg opacity-20 group-hover:opacity-30 transition-opacity`}></div>
                      <div className="relative flex items-center justify-center w-12 h-12">
                        <div className={`absolute inset-0 bg-linear-to-r ${topic.color} rounded-xl`}></div>
                        <div className="relative z-10">
                          <topic.icon className="h-6 w-6 text-white" />
                        </div>
                        {/* Number Badge */}
                        <div className="absolute -top-2 -right-2 w-6 h-6 bg-gray-900 border border-gray-700 rounded-full flex items-center justify-center">
                          <span className="text-xs font-bold text-white">{index + 1}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-white text-lg">{topic.title}</h4>
                      <p className="text-sm text-cyan-300">{topic.subtitle}</p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-400 mb-4">
                    {topic.description}
                  </p>

                  {/* Key Points */}
                  <div className="space-y-2">
                    <p className="text-sm text-gray-300 font-medium">Key Principles:</p>
                    <div className="flex flex-wrap gap-2">
                      {topic.keyPoints.map((point, pointIndex) => (
                        <span
                          key={pointIndex}
                          className="px-3 py-1.5 bg-gray-800/50 text-gray-300 rounded-lg text-xs"
                        >
                          {point}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Hover Line */}
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-linear-to-r from-transparent via-cyan-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
            ))}
            
            {/* The Problem Card */}
            <div className="md:col-span-2 lg:col-span-3">
              <div className="relative bg-linear-to-br from-gray-900 to-gray-950 border border-gray-800/50 rounded-2xl p-8 overflow-hidden">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-linear-to-r from-rose-500/10 to-pink-500/10 border border-rose-500/20 rounded-full mb-4">
                      <Lightbulb className="h-4 w-4 text-rose-400" />
                      <span className="text-sm font-medium text-rose-300">The Problem We Solve</span>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-4">
                      Why Digital Civility Matters Today
                    </h3>
                    
                    <p className="text-gray-400">
                      Technology evolved faster than our social norms. While we gained digital superpowers, 
                      we lost basic manners. CivicAi bridges this gap by providing real-time, 
                      context-aware guidance for everyday digital interactions.
                    </p>
                    
                    <div className="mt-6 space-y-3">
                      {[
                        "74% of Indians face digital etiquette issues daily",
                        "90% wish they had guidance for tricky situations",
                        "Digital missteps damage 68% of relationships",
                        "Youth aged 18-25 are most affected"
                      ].map((stat, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <CheckCircle className="h-5 w-5 text-green-400 shrink-0" />
                          <span className="text-gray-300">{stat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="relative">
                    <div className="absolute inset-0 bg-linear-to-r from-cyan-500/10 to-blue-500/10 rounded-xl blur-xl"></div>
                    <div className="relative p-6 bg-linear-to-br from-gray-800/50 to-gray-900/50 border border-gray-700/50 rounded-xl">
                      <div className="text-center">
                        <div className="text-4xl font-bold bg-linear-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2">
                          5 Core Issues
                        </div>
                        <div className="text-gray-400 mb-4">That CivicAi Solves</div>
                        
                        <div className="grid grid-cols-2 gap-3">
                          {coreTopics.map((topic, index) => (
                            <div key={index} className="flex items-center gap-2 p-3 bg-gray-800/30 rounded-lg">
                              <div className={`w-2 h-2 rounded-full bg-linear-to-r ${topic.color}`}></div>
                              <span className="text-sm text-gray-300">{topic.title.split("–")[0]}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
}