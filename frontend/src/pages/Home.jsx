import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { 
  MessageSquareCode, 
  FileCheck, 
  Building2, 
  HelpCircle, 
  FileWarning, 
  AlertOctagon, 
  Video, 
  ArrowRight,
  Shield,
  Activity,
  HeartHandshake
} from 'lucide-react';

const Home = () => {
  const { t } = useLanguage();
  const { user } = useAuth();

  const services = [
    {
      to: "/ai-chat",
      title: t('navAIChat'),
      desc: "Instantly chat with our AI trained in labor laws, contract rules, visa processes, and exit conditions.",
      icon: MessageSquareCode,
      color: "from-blue-600 to-indigo-600",
      shadow: "shadow-blue-500/10"
    },
    {
      to: "/doc-checker",
      title: t('navDocChecker'),
      desc: "Check documents, attestation papers, birth records, and processing fees for Gulf countries.",
      icon: FileCheck,
      color: "from-purple-600 to-fuchsia-600",
      shadow: "shadow-purple-500/10"
    },
    {
      to: "/embassy-finder",
      title: t('navEmbassyFinder'),
      desc: "Find exact coordinates, hotlines, and operation hours of Sri Lankan Embassies in GCC states.",
      icon: Building2,
      color: "from-blue-500 to-teal-500",
      shadow: "shadow-emerald-500/10"
    },
    {
      to: "/visa-solver",
      title: t('navVisaSolver'),
      desc: "Learn what to do in case of passport confiscation, Huroob run-away records, or visa overstays.",
      icon: HelpCircle,
      color: "from-indigo-500 to-purple-600",
      shadow: "shadow-amber-500/10"
    },
    {
      to: user ? "/labor-complaint" : "/login",
      title: t('navLaborComplaint'),
      desc: "Log your unpaid salary delays or working conditions securely for direct embassy follow-ups.",
      icon: FileWarning,
      color: "from-blue-600 to-purple-500",
      shadow: "shadow-rose-500/10"
    },
    {
      to: "/videos",
      title: t('navVideos'),
      desc: "Watch informative YouTube video recommendations and step-by-step guides by Sri Lankan officers.",
      icon: Video,
      color: "from-blue-500 to-indigo-700",
      shadow: "shadow-cyan-500/10"
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex-1 flex flex-col relative overflow-hidden bg-slate-50"
    >
      {/* Dynamic Background Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-gradient-to-br from-blue-300/20 to-purple-400/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-gradient-to-br from-purple-300/20 to-blue-400/20 blur-3xl pointer-events-none" />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100/50 mb-8"
          >
            <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
            <span className="text-xs font-extrabold text-blue-700 tracking-wide uppercase">AI-Powered Embassy Solution</span>
          </motion.div>

          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-8"
          >
            <span className="block text-slate-900 leading-tight drop-shadow-sm">{t('title')}</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 text-2xl sm:text-3xl lg:text-4xl mt-4 font-semibold">
              {t('subtitle')}
            </span>
          </motion.h1>

          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="max-w-3xl mx-auto text-base sm:text-lg text-slate-600 mb-10 leading-relaxed"
          >
            {t('heroText')}
          </motion.p>

          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Link
              to={user ? "/dashboard" : "/register"}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-extrabold shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/30 transition-all transform hover:scale-[1.02] flex items-center gap-2"
            >
              <span>{t('getStarted')}</span>
              <ArrowRight className="h-5 w-5 animate-pulse" />
            </Link>
            <a
              href="#services"
              className="px-8 py-4 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-extrabold shadow-sm transition-all transform hover:scale-[1.02]"
            >
              {t('exploreFeatures')}
            </a>
          </motion.div>

          {/* SOS Urgent Warning */}
          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="mt-16 max-w-2xl mx-auto glass rounded-3xl p-5 flex flex-col sm:flex-row items-center gap-5 shadow-xl border border-white"
          >
            <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-rose-500 to-red-600 flex items-center justify-center text-white shrink-0 shadow-lg shadow-rose-500/20">
              <AlertOctagon className="h-6 w-6 animate-bounce" />
            </div>
            <div className="text-center sm:text-left flex-1">
              <h4 className="text-sm font-extrabold text-slate-800">Urgent Emergency Support (SOS)</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">Physical danger, medical critical status, or passport theft? Submit an emergency request for immediate embassy outreach.</p>
            </div>
            {user ? (
              <Link 
                to="/emergency-support" 
                className="w-full sm:w-auto shrink-0 text-xs font-extrabold text-white bg-rose-600 hover:bg-rose-700 px-5 py-3 rounded-xl transition-all shadow-md shadow-rose-500/10 text-center"
              >
                SOS Page
              </Link>
            ) : (
              <Link 
                to="/login" 
                className="w-full sm:w-auto shrink-0 text-xs font-extrabold text-white bg-rose-600 hover:bg-rose-700 px-5 py-3 rounded-xl transition-all shadow-md shadow-rose-500/10 text-center"
              >
                Login First
              </Link>
            )}
          </motion.div>
        </div>
      </section>

      {/* Grid of services */}
      <section id="services" className="py-20 border-t border-slate-200/40 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Our Smart Services</h2>
            <p className="text-sm text-slate-500 mt-2">Comprehensive suite of tools tailored for Sri Lankan workers and expats</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((srv, idx) => {
              const IconComp = srv.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Link
                    to={srv.to}
                    className={`group block h-full bg-white border border-slate-200/60 rounded-3xl p-8 transition-all shadow-sm hover:shadow-xl flex flex-col justify-between`}
                  >
                    <div>
                      <div className={`h-14 w-14 rounded-2xl bg-gradient-to-tr ${srv.color} text-white flex items-center justify-center shadow-lg mb-6 group-hover:rotate-6 transition-transform`}>
                        <IconComp className="h-6 w-6" />
                      </div>
                      
                      <h3 className="text-lg font-extrabold text-slate-800 mb-3 group-hover:text-blue-600 transition-colors">
                        {srv.title}
                      </h3>
                      
                      <p className="text-sm text-slate-500 leading-relaxed mb-6 font-medium">
                        {srv.desc}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-bold text-blue-600 group-hover:gap-3 transition-all uppercase tracking-wider">
                      <span>Access Tool</span>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust & Safety stats */}
      <section className="py-20 border-t border-slate-200/40 relative z-10 bg-white/50 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-12 text-center">
          <div className="flex flex-col items-center">
            <div className="h-12 w-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 shadow-sm">
              <Shield className="h-6 w-6" />
            </div>
            <h4 className="text-xl font-extrabold text-slate-900">100% Secure</h4>
            <p className="text-xs text-slate-500 mt-1.5 font-medium leading-relaxed max-w-[200px]">Data encrypted under strict privacy and regulatory policies</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="h-12 w-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center mb-4 shadow-sm">
              <Activity className="h-6 w-6" />
            </div>
            <h4 className="text-xl font-extrabold text-slate-900">24/7 Monitoring</h4>
            <p className="text-xs text-slate-500 mt-1.5 font-medium leading-relaxed max-w-[200px]">Continuous updates on Gulf labor codes and regulatory changes</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="h-12 w-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 shadow-sm">
              <HeartHandshake className="h-6 w-6" />
            </div>
            <h4 className="text-xl font-extrabold text-slate-900">Direct Outreach</h4>
            <p className="text-xs text-slate-500 mt-1.5 font-medium leading-relaxed max-w-[200px]">Direct real-time coordination with Sri Lankan Embassies</p>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;
