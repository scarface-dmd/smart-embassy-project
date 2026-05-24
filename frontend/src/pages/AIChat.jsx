import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { MessageSquareCode, Send, Sparkles, User, ShieldAlert, Bot, Youtube, ExternalLink } from 'lucide-react';

const AIChat = () => {
  const { t, language } = useLanguage();
  const { user } = useAuth();

  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Hello! I am your Smart Embassy AI assistant. I am trained in Gulf country labor laws, visa issues, salary disputes, and embassy support. How can I help you today?",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const quickQuestions = [
    {
      en: "What should I do if my salary is delayed?",
      si: "මගේ වැටුප් ප්‍රමාද වී ඇත්නම් මා කුමක් කළ යුතුද?",
      ta: "எனது சம்பளம் தாமதமானால் நான் என்ன செய்ய வேண்டும்?"
    },
    {
      en: "How do I renew my passport in the Gulf?",
      si: "ගල්ෆ් කලාපයේදී මගේ විදේශ ගමන් බලපත්‍රය අලුත් කරන්නේ කෙසේද?",
      ta: "வளைகுடாவில் எனது கடவுச்சீட்டை எவ்வாறு புதுப்பிப்பது?"
    },
    {
      en: "What is Huroob and how can I solve it?",
      si: "හුරූබ් (Huroob) යනු කුමක්ද සහ එය විසඳන්නේ කෙසේද?",
      ta: "ஹுரூப் என்றால் என்ன, அதை எப்படி சரி செய்வது?"
    },
    {
      en: "Who do I contact in case of emergency danger?",
      si: "හදිසි අනතුරකදී මා සම්බන්ධ කර ගත යුත්තේ කාටද?",
      ta: "அவஸரகாலத்தில் நான் யாரைத் தொடர்பு கொள்ள வேண்டும்?"
    }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (textToSend) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    // Add user message
    const userMsg = {
      sender: 'user',
      text: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    try {
      const response = await axios.post('https://smart-embassy-project-production.up.railway.app/api/ai/chat', {
        message: text,
        language: language
      });
      let uniqueVideos = [];
      if (response.data.videos) {
        const seen = new Set();
        uniqueVideos = response.data.videos.filter(v => {
          if (seen.has(v.videoId)) return false;
          seen.add(v.videoId);
          return true;
        });
      }

      const botMsg = {
        sender: 'bot',
        text: response.data.reply || response.data.response,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isFallback: response.data.isFallback,
        isFallbackVideo: response.data.isFallbackVideo,
        videos: uniqueVideos
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      console.error("AI response error", err);
      const errorMsg = {
        sender: 'bot',
        text: "I apologize, but I am having trouble connecting to the network right now. Please try again or check the Embassy Finder page for direct phone contact.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      className="flex-1 p-4 lg:p-8 max-w-4xl mx-auto flex flex-col h-[calc(100vh-4rem)] bg-slate-50 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-[-10%] right-[-10%] w-[350px] h-[350px] rounded-full bg-gradient-to-tr from-blue-300/10 to-purple-300/10 blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center gap-3.5 mb-5 shrink-0 relative z-10">
        <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-650 text-white flex items-center justify-center shadow-lg shadow-blue-500/15 shrink-0">
          <Bot className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            {t('aiAssistant')}
            <span className="inline-flex items-center gap-0.5 px-2.5 py-0.5 rounded-full text-[9px] font-extrabold bg-blue-50 text-blue-600 border border-blue-100 uppercase tracking-wider"><Sparkles className="h-2.5 w-2.5 animate-pulse" /> Live AI</span>
          </h1>
          <p className="text-xs text-slate-500 font-semibold">{t('aiDescription')}</p>
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 min-h-0 bg-white border border-slate-200/60 rounded-3xl p-5 md:p-6 overflow-y-auto flex flex-col gap-5 shadow-sm relative z-10">
        <AnimatePresence initial={false}>
          {messages.map((msg, idx) => {
            const isBot = msg.sender === 'bot';
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 220 }}
                className={`flex items-start gap-3 max-w-[85%] ${isBot ? 'self-start' : 'self-end flex-row-reverse'}`}
              >
                <div className={`h-8.5 w-8.5 rounded-xl flex items-center justify-center shrink-0 shadow-sm font-bold text-xs
                  ${isBot
                    ? 'bg-blue-50 text-blue-600 border border-blue-100'
                    : 'bg-indigo-600 text-white shadow-indigo-600/10'}`}
                >
                  {isBot ? <Bot className="h-4.5 w-4.5" /> : (user?.name?.charAt(0).toUpperCase() || <User className="h-4.5 w-4.5" />)}
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className={`rounded-2xl px-4 py-3.5 text-xs font-semibold leading-relaxed shadow-sm
                    ${isBot
                      ? 'bg-slate-50 text-slate-800 border border-slate-200/50 rounded-tl-sm'
                      : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-tr-sm'}`}
                  >
                    <p className="whitespace-pre-line">{msg.text}</p>

                    {/* Local Fallback Label warning */}
                    {isBot && msg.isFallback && (
                      <span className="inline-flex items-center gap-1 mt-3 px-2 py-0.5 rounded bg-amber-50 text-[8px] font-extrabold text-amber-700 border border-amber-250 uppercase tracking-wide">
                        <ShieldAlert className="h-2.5 w-2.5" /> offline protocol
                      </span>
                    )}

                    {/* Recommended YouTube Channel Videos Grid Inside Chat bubble */}
                    {isBot && msg.videos && (
                      <div className="mt-5 pt-4 border-t border-slate-200/50 flex flex-col gap-3">
                        <span className="text-[10px] uppercase font-extrabold text-rose-600 flex items-center gap-1.5">
                          <Youtube className="h-4.5 w-4.5 fill-current" /> {msg.isFallbackVideo ? "Related videos from your channel:" : "Recommended Channel Guides:"}
                        </span>
                        {msg.videos.length > 0 ? (
                          <div className="flex gap-4 overflow-x-auto pb-2 max-w-[320px] sm:max-w-[480px]">
                            {msg.videos.map((vid) => (
                              <div key={vid._id} className="border border-slate-250/60 rounded-2xl bg-white min-w-[190px] max-w-[190px] overflow-hidden flex flex-col justify-between shrink-0 shadow-sm">
                                <div className="relative overflow-hidden">
                                  <img
                                    src={vid.thumbnail || `https://img.youtube.com/vi/${vid.videoId}/hqdefault.jpg`}
                                    alt={vid.title}
                                    className="w-full h-44 object-cover rounded-t-2xl"
                                    onError={(e) => {
                                      e.currentTarget.src = `https://img.youtube.com/vi/${vid.videoId}/mqdefault.jpg`;
                                    }}
                                  />
                                  <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/75 text-[7px] font-bold text-white uppercase">
                                    {vid.views} Views
                                  </span>
                                </div>
                                <div className="p-3 flex-1 flex flex-col justify-between">
                                  <h4 className="font-extrabold text-slate-800 text-[10px] line-clamp-2 leading-tight">
                                    {vid.title}
                                  </h4>
                                  <a
                                    href={vid.url || vid.youtubeUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="mt-3 w-full py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-[8px] flex items-center justify-center gap-1 transition-all uppercase tracking-wider shadow-sm text-center"
                                  >
                                    <span>WATCH VIDEO</span>
                                    <ExternalLink className="h-2.5 w-2.5" />
                                  </a>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <span className="text-[10px] text-slate-400 font-bold italic">
                            No videos found from your channel
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                  <span className="text-[9px] font-extrabold text-slate-400 tracking-wider px-1">
                    {msg.time}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {isTyping && (
          <div className="flex items-center gap-2 self-start max-w-[80%]">
            <div className="h-8.5 w-8.5 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center shadow-sm">
              <Bot className="h-4.5 w-4.5" />
            </div>
            <div className="bg-slate-50 border border-slate-200/50 rounded-2xl px-4 py-3 shadow-sm rounded-tl-sm flex gap-1 items-center">
              <span className="h-2 w-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="h-2 w-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="h-2 w-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick suggestions */}
      {messages.length === 1 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-4 shrink-0 grid grid-cols-1 sm:grid-cols-2 gap-2 relative z-10"
        >
          {quickQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q[language] || q.en)}
              className="text-left p-3.5 bg-white hover:bg-slate-50 border border-slate-200/60 rounded-2xl text-xs font-bold text-slate-700 transition-all shadow-sm hover:border-slate-350 transform hover:scale-[1.01]"
            >
              {q[language] || q.en}
            </button>
          ))}
        </motion.div>
      )}

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="mt-4 flex gap-3 shrink-0 relative z-10"
      >
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type your problem in English, Sinhala, or Tamil..."
          className="flex-1 bg-white border border-slate-200/60 rounded-2xl px-5 py-4 text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-550 shadow-sm"
        />
        <button
          type="submit"
          className="px-5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-705 text-white flex items-center justify-center transition-all shadow-md shadow-blue-500/10 hover:shadow-lg active:scale-95"
        >
          <Send className="h-4.5 w-4.5" />
        </button>
      </form>
    </motion.div>
  );
};

export default AIChat;
