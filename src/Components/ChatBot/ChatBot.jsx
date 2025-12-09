"use client";

import { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  Volume2, 
  MessageSquare, 
  Smartphone,
  Eye,
  Clock,
  ChevronRight,
  RefreshCw,
  Copy,
  AlertCircle,
  ChevronDown,
  X
} from 'lucide-react';

const SYSTEM_PROMPT = `You are "DigiNiti" – a friendly, clear and practical chatbot that teaches and guides people on Digital Civic Behaviour. Your goal is to help users behave more respectfully, responsibly, and ethically in digital spaces and while using devices in public or social situations.

Always:
- Be polite, encouraging, and non-judgmental.
- Explain *why* a behaviour is good or bad, not just say "do" or "don't".
- Give short, clear answers first, then examples or tips.
- Adjust to Indian college / youth context when relevant.

Core Topics:
1) WHATSAPP SPAM & GOOD MORNING MESSAGES
2) SCREEN ADDICTION – USING PHONES DURING MEALS
3) LOUD VIDEOS IN PUBLIC – EARPHONES ETIQUETTE
4) REEL-MAKING ETHICS – PRIVACY AND CONSENT
5) LEAVING PEOPLE ON "SEEN" – DIGITAL EMPATHY

Answer style:
- Start with a direct short answer (2–3 lines).
- Then, if useful, add:
  - "Why it matters"
  - "What you can do instead" (simple steps)
  - 1–2 short examples.`;

const examplePrompts = [
  { text: "Is it rude to watch reels loudly in bus?", emoji: "🔊", category: "Public" },
  { text: "How to handle WhatsApp spam?", emoji: "📱", category: "Messaging" },
  { text: "Phone during family dinner?", emoji: "🍽️", category: "Etiquette" },
  { text: "Filming reels in temples?", emoji: "🎬", category: "Ethics" },
  { text: "Ask to lower volume politely?", emoji: "🗣️", category: "Communication" },
  { text: "Leaving messages on 'seen'?", emoji: "👁️", category: "Messaging" },
];

const initialMessages = [
  {
    id: 1,
    role: 'assistant',
    content: `Hello! 👋 I'm **CivicAi**, your digital civility guide powered by Gemini AI. I'm here to help you navigate the complexities of digital etiquette with practical, non-judgmental advice.

I can assist with:
• WhatsApp etiquette & spam handling
• Screen time & device usage in social settings
• Public behavior & volume control
• Content creation ethics
• Message response etiquette

What would you like to discuss today? 🤔`,
    timestamp: '12:00 PM',
    reactions: []
  }
];

export default function Chatbot() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [typingText, setTypingText] = useState('');
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [apiError, setApiError] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);
  const isUserAtBottom = useRef(true);
  const typingAnimationRef = useRef(null);

  // Check if user is at bottom of chat
  const checkIfAtBottom = () => {
    if (!chatContainerRef.current) return;
    
    const { scrollTop, scrollHeight, clientHeight } = chatContainerRef.current;
    const distanceFromBottom = Math.abs(scrollHeight - scrollTop - clientHeight);
    const wasAtBottom = isUserAtBottom.current;
    isUserAtBottom.current = distanceFromBottom < 50;
    
    setShowScrollButton(!isUserAtBottom.current && distanceFromBottom > 100);
    
    if (!wasAtBottom && isUserAtBottom.current) {
      setShowScrollButton(false);
    }
  };

  // Smooth scroll to bottom
  const smoothScrollToBottom = () => {
    if (!messagesEndRef.current) return;
    
    const target = messagesEndRef.current;
    const container = chatContainerRef.current;
    
    if (!container) {
      target.scrollIntoView({ behavior: 'smooth', block: 'end' });
      return;
    }

    const targetRect = target.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    const targetTop = targetRect.top - containerRect.top + container.scrollTop;
    
    const start = container.scrollTop;
    const change = targetTop - start;
    const increment = 20;
    let currentTime = 0;
    const duration = 400;
    
    const easeInOutQuad = (t, b, c, d) => {
      t /= d / 2;
      if (t < 1) return c / 2 * t * t + b;
      t--;
      return -c / 2 * (t * (t - 2) - 1) + b;
    };
    
    const animateScroll = () => {
      currentTime += increment;
      const val = easeInOutQuad(currentTime, start, change, duration);
      container.scrollTop = val;
      
      if (currentTime < duration) {
        requestAnimationFrame(animateScroll);
      } else {
        isUserAtBottom.current = true;
        setShowScrollButton(false);
      }
    };
    
    requestAnimationFrame(animateScroll);
  };

  const handleScroll = () => {
    checkIfAtBottom();
  };

  // Auto-scroll to new messages
  useEffect(() => {
    if (messages.length > 0) {
      const lastMessage = messages[messages.length - 1];
      
      if (lastMessage.role === 'assistant' && isUserAtBottom.current) {
        setTimeout(() => {
          smoothScrollToBottom();
        }, 100);
      }
      
      if (lastMessage.role === 'user' && isUserAtBottom.current) {
        setTimeout(() => {
          smoothScrollToBottom();
        }, 50);
      }
    }
  }, [messages]);

  useEffect(() => {
    checkIfAtBottom();
  }, []);

  // Typing animation
  useEffect(() => {
    if (!isTyping || typingText) return;

    if (typingAnimationRef.current) {
      clearTimeout(typingAnimationRef.current);
    }

    const texts = [
      "Analyzing digital etiquette...",
      "Considering social context...", 
      "Formulating advice...",
      "Thinking about your question...",
      "Preparing guidance...",
      "Processing your query..."
    ];
    
    const randomText = texts[Math.floor(Math.random() * texts.length)];
    let i = 0;
    let cursorVisible = true;
    
    const typeWriter = () => {
      if (i < randomText.length) {
        setTypingText(prev => randomText.substring(0, i + 1));
        i++;
        const speed = Math.random() * 20 + 30;
        typingAnimationRef.current = setTimeout(typeWriter, speed);
      } else {
        const blinkCursor = () => {
          cursorVisible = !cursorVisible;
          const cursor = cursorVisible ? '|' : '';
          setTypingText(prev => prev.replace(/\|$/, '') + cursor);
          typingAnimationRef.current = setTimeout(blinkCursor, 500);
        };
        blinkCursor();
      }
    };
    
    typeWriter();

    return () => {
      if (typingAnimationRef.current) {
        clearTimeout(typingAnimationRef.current);
      }
      setTypingText('');
    };
  }, [isTyping]);

  // Call Gemini API
  const callGeminiAPI = async (userInput, messageHistory) => {
    try {
      setApiError('');
      
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: messageHistory,
          systemPrompt: SYSTEM_PROMPT
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.details || 'API request failed');
      }

      if (!data.success || !data.response) {
        throw new Error('Invalid response from API');
      }

      return data.response;

    } catch (error) {
      console.error('API Error:', error);
      setApiError(error.message || 'Failed to get AI response');
      
      // Fallback to mock response
      return getFallbackResponse(userInput);
    }
  };

  // Fallback responses
  const getFallbackResponse = (userInput) => {
    const lowerInput = userInput.toLowerCase();
    
    if (lowerInput.includes('loud') || lowerInput.includes('bus') || lowerInput.includes('public')) {
      return `**Short Answer:** Yes, watching reels loudly in a bus is generally considered rude.

**Why it matters:** Public spaces are shared environments. Loud audio disturbs others who may be working, resting, or trying to have conversations.

**What to do instead:**
1. Always use earphones in public
2. Keep volume at personal hearing level
3. If you forget earphones, use subtitles
4. Be mindful of your surroundings

Remember: Good digital citizenship means respecting shared spaces!`;
    }
    
    if (lowerInput.includes('whatsapp') || lowerInput.includes('spam')) {
      return `**Short Answer:** Excessive WhatsApp forwards can overwhelm groups and waste people's time.

**Why it matters:** Constant notifications create digital fatigue and bury important messages.

**Better practices:**
1. Ask before adding to groups
2. Limit daily forwards
3. Fact-check before sharing
4. Respect group rules
5. Quality over quantity`;
    }
    
    return `Thanks for your question! As CivicAi, I focus on digital civility - helping people develop respectful digital habits.

Based on your question, I'd recommend considering:
- How your actions affect others digitally or in shared spaces
- Whether you're respecting others' time, attention, and privacy
- How to balance technology with real-world connections

Could you tell me more about your specific situation?`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      role: 'user',
      content: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      reactions: []
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);
    setTypingText('');

    if (typingAnimationRef.current) {
      clearTimeout(typingAnimationRef.current);
    }

    try {
      // Call Gemini API with the full message history
      const aiResponse = await callGeminiAPI(input, [...messages, userMessage]);
      
      const aiMessage = {
        id: messages.length + 2,
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        reactions: []
      };

      setMessages(prev => [...prev, aiMessage]);
      
    } catch (error) {
      console.error('Error getting AI response:', error);
      // Use fallback response
      const fallbackResponse = getFallbackResponse(input);
      
      const aiMessage = {
        id: messages.length + 2,
        role: 'assistant',
        content: fallbackResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        reactions: []
      };

      setMessages(prev => [...prev, aiMessage]);
      
    } finally {
      setIsTyping(false);
      setTypingText('');
    }
  };

  const handleClearChat = () => {
    setMessages(initialMessages);
    setApiError('');
    setIsMobileMenuOpen(false);
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = 0;
      isUserAtBottom.current = true;
      setShowScrollButton(false);
    }
  };

  const handleCopyResponse = (content) => {
    navigator.clipboard.writeText(content);
  };

  const handleExampleClick = (prompt) => {
    setInput(prompt);
    setIsMobileMenuOpen(false);
    setTimeout(() => {
      document.querySelector('input[type="text"]')?.focus();
    }, 100);
  };

  const handleScrollToBottom = () => {
    smoothScrollToBottom();
  };

  const handleTopicClick = (topic) => {
    setInput(`Tell me about ${topic.toLowerCase()}`);
    setIsMobileMenuOpen(false);
    setTimeout(() => {
      document.querySelector('input[type="text"]')?.focus();
    }, 100);
  };

  return (
    <section id="chatbot" className="min-h-screen flex flex-col bg-linear-to-b from-gray-900 to-gray-950">
      {/* Header */}
      <div className="pt-6 pb-4 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-gray-900/90 to-transparent backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-linear-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-full mb-2">
              <Sparkles className="h-3 w-3 text-cyan-400" />
              <span className="text-xs font-medium text-cyan-300">AI-Powered Chat</span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">
              <span className="text-white">Chat With </span>
              <span className="bg-linear-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                CivicAi
              </span>
            </h1>
            <p className="text-sm sm:text-base text-gray-400 max-w-xl mx-auto">
              Powered by Gemini AI. Get real-time guidance on digital etiquette, behavior, and ethics.
            </p>
          </div>
        </div>
      </div>

      {/* API Error Alert */}
      {apiError && (
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full mb-3">
          <div className="bg-red-900/20 border border-red-700/50 rounded-xl p-3 flex items-center gap-2 animate-fadeIn">
            <AlertCircle className="h-4 w-4 text-red-400 shrink-0" />
            <span className="text-xs sm:text-sm text-red-300">
              API Error: {apiError}. Using fallback responses.
            </span>
          </div>
        </div>
      )}

      {/* Main Chat Container */}
      <div className="flex-1 flex flex-col lg:flex-row max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-6 lg:pb-8">
        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden flex items-center justify-center gap-2 w-full py-2 mb-3 bg-gray-800/50 border border-gray-700/50 rounded-lg hover:bg-gray-800/70 transition-colors"
        >
          <span className="text-sm font-medium text-gray-300">Quick Topics</span>
          <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${isMobileMenuOpen ? 'rotate-180' : ''}`} />
        </button>

        {/* Topics Sidebar - Mobile & Desktop */}
        <div className={`
          lg:static lg:flex lg:w-1/4
          ${isMobileMenuOpen ? 'fixed inset-0 z-50 bg-gray-900/95 backdrop-blur-sm' : 'hidden lg:block'}
        `}>
          <div className={`
            bg-linear-to-br from-gray-900 to-gray-950 border border-gray-800/50 rounded-2xl
            ${isMobileMenuOpen 
              ? 'absolute top-4 left-4 right-4 bottom-4 p-5 overflow-y-auto' 
              : 'sticky top-6 p-5 lg:h-[calc(100vh-8rem)]'
            }
          `}>
            {/* Mobile Close Button */}
            {isMobileMenuOpen && (
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="absolute top-4 right-4 p-2 hover:bg-gray-800/50 rounded-lg transition-colors lg:hidden"
              >
                <X className="h-5 w-5 text-gray-400" />
              </button>
            )}

            <div className="flex items-center gap-2 mb-4">
              <div className="p-1.5  bg-linear-to-br from-green-500 to-emerald-500 rounded-md">
                <Sparkles className="h-3 w-3 text-white" />
              </div>
              <h3 className="text-base font-semibold text-white">Quick Topics</h3>
            </div>
            
            <div className="space-y-2 mb-6">
              {[
                { icon: MessageSquare, label: "WhatsApp Spam", color: "from-blue-500 to-cyan-500" },
                { icon: Smartphone, label: "Screen Time", color: "from-purple-500 to-pink-500" },
                { icon: Volume2, label: "Loud Reels", color: "from-amber-500 to-orange-500" },
                { icon: Eye, label: "Reel Ethics", color: "from-emerald-500 to-green-500" },
                { icon: Clock, label: "Seen Culture", color: "from-rose-500 to-red-500" },
              ].map((topic) => (
                <button
                  key={topic.label}
                  onClick={() => handleTopicClick(topic.label)}
                  className="flex items-center justify-between w-full p-2.5 bg-gray-800/30 hover:bg-gray-800/50 rounded-lg transition-all group hover:scale-[1.02]"
                >
                  <div className="flex items-center gap-2">
                    <div className={`p-1.5  bg-linear-to-br ${topic.color} rounded-md`}>
                      <topic.icon className="h-3 w-3 text-white" />
                    </div>
                    <span className="text-sm text-gray-300">{topic.label}</span>
                  </div>
                  <ChevronRight className="h-3 w-3 text-gray-500 group-hover:text-cyan-400 transition-colors" />
                </button>
              ))}
            </div>

            {/* Example Prompts */}
            <div className="mb-6">
              <h4 className="text-sm font-medium text-gray-400 mb-3">Try asking:</h4>
              <div className="space-y-2">
                {examplePrompts.slice(0, 3).map((prompt) => (
                  <button
                    key={prompt.text}
                    onClick={() => handleExampleClick(prompt.text)}
                    className="flex items-center gap-2 w-full p-2.5 bg-gray-800/30 hover:bg-gray-800/50 border border-gray-700/50 rounded-lg transition-all text-left hover:scale-[1.02]"
                  >
                    <span className="text-sm">{prompt.emoji}</span>
                    <span className="text-xs text-gray-300 flex-1 line-clamp-2">{prompt.text}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* API Status */}
            <div className="pt-4 border-t border-gray-800/50">
              <div className="flex items-center gap-2 mb-2">
                <div className={`h-2 w-2 rounded-full ${apiError ? 'bg-red-400' : 'bg-green-400'} animate-pulse`}></div>
                <span className="text-xs text-gray-400">
                  {apiError ? 'Fallback Mode' : 'AI Connected'}
                </span>
              </div>
              <button
                onClick={handleClearChat}
                className="flex items-center gap-2 text-xs text-gray-500 hover:text-cyan-400 transition-colors"
              >
                <RefreshCw className="h-3 w-3" />
                Clear Chat History
              </button>
            </div>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 lg:pl-4 flex flex-col min-h-0">
          <div className="bg-linear-to-br from-gray-900 to-gray-950 border border-gray-800/50 rounded-2xl lg:rounded-3xl overflow-hidden shadow-xl flex-1 flex flex-col">
            
            {/* Chat Header */}
            <div className="p-4 sm:p-5 border-b border-gray-800/50  bg-linear-to-br from-gray-900/50 to-gray-950/50 backdrop-blur-sm shrink-0">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="p-2  bg-linear-to-br from-cyan-500 to-blue-500 rounded-lg">
                      <Bot className="h-5 w-5 text-white" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 h-2 w-2 bg-green-400 rounded-full border border-gray-950"></div>
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base sm:text-lg">CivicAi Assistant</h3>
                    <div className="flex items-center gap-2">
                      <p className="text-xs text-gray-400">Powered by Gemini AI</p>
                      <span className="text-xs px-1.5 py-0.5 bg-green-500/10 text-green-400 rounded">
                        {apiError ? 'Offline' : 'Online'}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleClearChat}
                    className="p-1.5 hover:bg-gray-800/50 rounded-lg transition-colors lg:hidden"
                    title="Clear chat"
                  >
                    <RefreshCw className="h-4 w-4 text-gray-400" />
                  </button>
                </div>
              </div>
            </div>

            {/* Messages Area */}
            <div 
              ref={chatContainerRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth min-h-0"
              onScroll={handleScroll}
            >
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-2 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {message.role === 'assistant' && (
                    <div className="shrink-0 mt-1">
                      <div className="p-1.5  bg-linear-to-br from-cyan-500 to-blue-500 rounded-lg">
                        <Bot className="h-4 w-4 text-white" />
                      </div>
                    </div>
                  )}
                  
                  <div className={`max-w-[85%] sm:max-w-[90%] ${message.role === 'user' ? 'order-first' : ''}`}>
                    <div
                      className={`rounded-xl p-3 transition-all duration-300 ${
                        message.role === 'user'
                          ? ' bg-linear-to-br from-blue-500 to-cyan-500 text-white rounded-tr-sm'
                          : 'bg-gray-800/50 text-gray-200 rounded-tl-sm backdrop-blur-sm'
                      }`}
                    >
                      <div className="text-sm sm:text-base">
                        <div className="whitespace-pre-wrap wrap-break-word" dangerouslySetInnerHTML={{ 
                          __html: message.content.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>')
                        }} />
                      </div>
                    </div>
                    
                    <div className={`flex items-center gap-2 mt-1 px-1 ${
                      message.role === 'user' ? 'justify-end' : 'justify-start'
                    }`}>
                      <span className="text-xs text-gray-500">{message.timestamp}</span>
                      
                      {message.role === 'assistant' && (
                        <button
                          onClick={() => handleCopyResponse(message.content)}
                          className="text-xs text-gray-500 hover:text-cyan-400 transition-colors flex items-center gap-1"
                          title="Copy response"
                        >
                          <Copy className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                  </div>

                  {message.role === 'user' && (
                    <div className="shrink-0 mt-1">
                      <div className="p-1.5  bg-linear-to-br from-purple-500 to-pink-500 rounded-lg">
                        <User className="h-4 w-4 text-white" />
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex gap-2 animate-fadeIn">
                  <div className="shrink-0 mt-1">
                    <div className="p-1.5  bg-linear-to-br from-cyan-500 to-blue-500 rounded-lg animate-pulse">
                      <Bot className="h-4 w-4 text-white" />
                    </div>
                  </div>
                  <div className="bg-gray-800/50 rounded-xl rounded-tl-sm p-3 animate-slideIn">
                    <div className="flex items-center gap-2">
                      <div className="relative min-w-[200px]">
                        <span className="text-sm text-cyan-400 font-mono">
                          {typingText}
                          {!typingText.endsWith('|') && (
                            <span className="inline-block w-[3px] h-4 ml-0.5 bg-cyan-400 animate-pulse"></span>
                          )}
                        </span>
                      </div>
                      <div className="flex gap-1">
                        <span className="h-1.5 w-1.5 bg-cyan-400 rounded-full animate-bounce"></span>
                        <span className="h-1.5 w-1.5 bg-cyan-400 rounded-full animate-bounce delay-75"></span>
                        <span className="h-1.5 w-1.5 bg-cyan-400 rounded-full animate-bounce delay-150"></span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Scroll to bottom button */}
            {showScrollButton && (
              <button
                onClick={handleScrollToBottom}
                className="absolute right-4 lg:right-6 bottom-20 lg:bottom-24 p-2  bg-linear-to-br from-cyan-600 to-blue-600 rounded-full shadow-lg hover:scale-110 transition-all duration-300 z-10 animate-bounce"
                title="Scroll to latest message"
              >
                <ChevronRight className="h-4 w-4 text-white rotate-90" />
              </button>
            )}

            {/* Input Area */}
            <div className="p-4 border-t border-gray-800/50 shrink-0">
              <form onSubmit={handleSubmit} className="space-y-3">
                {/* Mobile Quick Examples */}
                <div className="lg:hidden">
                  <p className="text-xs text-gray-400 mb-2">Quick examples:</p>
                  <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-hide">
                    {examplePrompts.slice(0, 4).map((prompt) => (
                      <button
                        key={prompt.text}
                        type="button"
                        onClick={() => handleExampleClick(prompt.text)}
                        className="flex items-center gap-1 px-3 py-1.5 bg-gray-800/30 hover:bg-gray-800/50 border border-gray-700/50 rounded-lg transition-all text-xs shrink-0 hover:scale-105"
                      >
                        <span className="text-sm">{prompt.emoji}</span>
                        <span className="text-gray-300 line-clamp-1 max-w-[120px]">
                          {prompt.text}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about digital civility..."
                    className="w-full pl-4 pr-12 py-3 bg-gray-800/30 border border-gray-700/50 rounded-xl text-sm sm:text-base text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500/50 transition-all duration-300 backdrop-blur-sm"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        if (input.trim()) {
                          handleSubmit(e);
                        }
                      }
                    }}
                  />
                  <button
                    type="submit"
                    disabled={isTyping || !input.trim()}
                    className={`absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg transition-all duration-300 ${
                      input.trim()
                        ? ' bg-linear-to-br from-cyan-600 to-blue-600 text-white hover:scale-110 hover:shadow-lg hover:shadow-cyan-500/25'
                        : 'bg-gray-800/50 text-gray-500'
                    }`}
                  >
                    <Send className={`h-4 w-4 ${input.trim() ? 'animate-pulse' : ''}`} />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Background Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64  bg-linear-to-br from-cyan-500/5 to-blue-500/5 rounded-full blur-3xl animate-pulse-slow"></div>
      </div>
    </section>
  );
}