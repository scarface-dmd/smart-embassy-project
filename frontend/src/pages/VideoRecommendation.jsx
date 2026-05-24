import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Video, Sparkles, ExternalLink, Play, Eye } from 'lucide-react';
import axios from 'axios';

const VideoRecommendation = () => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchVideos = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await axios.get(`https://smart-embassy-project-production.up.railway.app/api/youtube/channel-videos?category=${selectedCategory}`);
        setVideos(response.data);
      } catch (err) {
        setError('No videos found from your channel');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, [selectedCategory]);

  const categories = ['All', 'Salary', 'Visa', 'Legal', 'Emergency', 'General'];

  const filteredVideos = videos;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="flex-1 p-6 lg:p-10 max-w-5xl mx-auto flex flex-col gap-8 bg-slate-50 relative overflow-hidden"
    >
      <div className="absolute top-[-10%] left-[-10%] w-[300px] h-[300px] rounded-full bg-gradient-to-br from-blue-300/10 to-indigo-300/10 blur-3xl pointer-events-none" />

      {/* Page Title */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shrink-0 relative z-10">
        <div className="flex items-center gap-3.5">
          <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-650 text-white flex items-center justify-center shadow-lg shadow-blue-500/15 shrink-0">
            <Video className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              {t('videosTitle') || 'YouTube Guidance Videos'}
              <span className="inline-flex items-center gap-0.5 px-2.5 py-0.5 rounded-full text-[9px] font-extrabold bg-blue-50 text-blue-600 border border-blue-105 uppercase tracking-wider">
                <Sparkles className="h-2.5 w-2.5 animate-pulse" /> Verified
              </span>
            </h1>
            <p className="text-xs text-slate-500 font-semibold mt-1">Official tutorials and counseling guides from @riswarhasan YouTube Channel</p>
          </div>
        </div>

        {/* Categories selector */}
        <div className="flex items-center gap-2 flex-wrap">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setSelectedCategory(c)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all transform hover:scale-[1.02]
                ${selectedCategory === c
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/15'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300'}
              `}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col items-center justify-center p-12 text-slate-400"
          >
            <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4" />
            <span className="text-xs font-bold">Loading recommended videos...</span>
          </motion.div>
        ) : error ? (
          <motion.div
            key="error"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex items-center justify-center p-8 bg-rose-50 border border-rose-100 rounded-3xl text-rose-700 text-xs font-bold"
          >
            {error}
          </motion.div>
        ) : filteredVideos.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col items-center justify-center p-12 bg-white border border-slate-200/60 rounded-3xl text-center relative z-10"
          >
            <Video className="h-12 w-12 text-slate-300 mb-4 animate-bounce" />
            <h3 className="text-base font-extrabold text-slate-800">No videos available</h3>
            <p className="text-xs text-slate-500 mt-1 font-semibold">Check back later or view our full channel at @riswarhasan</p>
            <a
              href="https://youtube.com/@riswarhasan"
              target="_blank"
              rel="noreferrer"
              className="mt-6 px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold rounded-2xl flex items-center gap-1.5 shadow transition-all transform hover:scale-[1.02]"
            >
              <span>Visit Channel</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </motion.div>
        ) : (
          /* Videos Grid */
          <motion.div
            key="grid"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10"
          >
            {filteredVideos.map((vid) => (
              <motion.div
                layout
                whileHover={{ y: -4 }}
                key={vid._id}
                className="bg-white border border-slate-200/60 rounded-3xl overflow-hidden shadow-sm flex flex-col hover:shadow-lg transition-all group"
              >
                {/* Image Thumbnail Container */}
                <div className="relative overflow-hidden shrink-0">
                  <img
                    src={vid.thumbnail || `https://img.youtube.com/vi/${vid.videoId}/hqdefault.jpg`}
                    alt={vid.title}
                    className="w-full h-44 object-cover rounded-t-2xl"
                    onError={(e) => {
                      e.currentTarget.src = `https://img.youtube.com/vi/${vid.videoId}/mqdefault.jpg`;
                    }}
                  />

                  {/* Floating category details */}
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-xl bg-black/60 backdrop-blur-sm text-[8px] font-extrabold text-white uppercase tracking-wider">
                    {vid.category}
                  </span>

                  <span className="absolute top-3 right-3 px-2 py-0.5 rounded-lg bg-blue-600 text-[8px] font-extrabold text-white uppercase tracking-wider">
                    {vid.language}
                  </span>

                  {/* Play Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                    <div className="h-12 w-12 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-300">
                      <Play className="h-5 w-5 fill-current ml-0.5" />
                    </div>
                  </div>
                </div>

                {/* Content details */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <h3 className="font-extrabold text-slate-800 text-xs leading-snug line-clamp-2 group-hover:text-blue-600 transition-colors">
                      {vid.title}
                    </h3>
                    <p className="text-[10px] text-slate-500 leading-relaxed line-clamp-3 font-semibold">
                      {vid.description}
                    </p>
                  </div>

                  {/* Watch Button & Stats */}
                  <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-[10px] font-bold text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Eye className="h-4 w-4 text-slate-400 shrink-0" />
                      <span>{vid.views} views</span>
                    </span>

                    <a
                      href={vid.url || vid.youtubeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-extrabold flex items-center gap-1 transition-all uppercase tracking-wider shadow-md shadow-rose-500/10 text-center"
                    >
                      <span>WATCH GUIDE</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default VideoRecommendation;
