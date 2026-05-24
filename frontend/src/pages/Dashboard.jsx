import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { 
  FileWarning, 
  AlertOctagon, 
  User, 
  Building, 
  Compass, 
  CreditCard, 
  Phone, 
  Clock, 
  CheckCircle2, 
  HelpCircle,
  Plus,
  Youtube,
  Eye,
  ExternalLink
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  
  const [complaints, setComplaints] = useState([]);
  const [emergencies, setEmergencies] = useState([]);
  const [videos, setVideos] = useState([]);
  const [videoError, setVideoError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [complaintsRes, emergenciesRes] = await Promise.all([
          axios.get('/api/complaints'),
          axios.get('/api/emergencies')
        ]);
        setComplaints(complaintsRes.data);
        setEmergencies(emergenciesRes.data);
      } catch (err) {
        console.error("Error fetching complaints/emergencies", err);
      }

      try {
        const videosRes = await axios.get('http://localhost:5000/api/youtube/channel-videos');
        setVideos(videosRes.data.slice(0, 12));
      } catch (err) {
        console.error("Error fetching channel videos", err);
        setVideoError('No videos found from your channel');
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchData();
    }
  }, [user]);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Resolved':
      case 'Assisted':
      case 'Closed':
        return <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-600 border border-emerald-100"><CheckCircle2 className="h-3.5 w-3.5" /> {status}</span>;
      case 'In Progress':
        return <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-600 border border-indigo-100"><Clock className="h-3.5 w-3.5 animate-spin" /> {status}</span>;
      case 'Pending':
      case 'Active':
      default:
        return <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-600 border border-rose-100"><HelpCircle className="h-3.5 w-3.5" /> {status}</span>;
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center p-12 bg-slate-50">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm font-semibold text-slate-500">{t('loading')}</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="flex-1 p-6 lg:p-10 max-w-6xl mx-auto flex flex-col gap-8 bg-slate-50"
    >
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{t('userDashboard')}</h1>
          <p className="text-xs text-slate-500 mt-1 font-medium">Manage and track your support tickets, complaints, and emergency SOS</p>
        </div>
        
        <div className="flex gap-3">
          <Link
            to="/labor-complaint"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 shadow-sm transition-all transform hover:scale-[1.02]"
          >
            <Plus className="h-4.5 w-4.5 text-blue-600" />
            <span>{t('newComplaint')}</span>
          </Link>
          <Link
            to="/emergency-support"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 shadow-lg shadow-rose-600/10 transition-all transform hover:scale-[1.02]"
          >
            <AlertOctagon className="h-4.5 w-4.5 animate-pulse" />
            <span>{t('newEmergency')}</span>
          </Link>
        </div>
      </div>

      {/* Profile Card */}
      <div className="bg-white border border-slate-200/60 rounded-3xl p-8 shadow-sm flex flex-col md:flex-row items-center md:items-stretch gap-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-blue-100/30 to-purple-100/30 rounded-bl-[100px] pointer-events-none" />
        
        <div className="h-20 w-20 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/10 font-bold text-2xl shrink-0">
          {user?.name.charAt(0).toUpperCase()}
        </div>

        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center md:text-left">
          <div className="flex flex-col justify-center">
            <span className="text-[10px] uppercase font-extrabold text-slate-400 tracking-wider">Full Name</span>
            <span className="text-sm font-bold text-slate-800 flex items-center justify-center md:justify-start gap-2 mt-1">
              <User className="h-4 w-4 text-blue-500" />
              {user?.name}
            </span>
          </div>

          <div className="flex flex-col justify-center">
            <span className="text-[10px] uppercase font-extrabold text-slate-400 tracking-wider">{t('passportNumber')}</span>
            <span className="text-sm font-bold text-slate-800 flex items-center justify-center md:justify-start gap-2 mt-1">
              <CreditCard className="h-4 w-4 text-purple-500" />
              {user?.passportNumber || "Not Provided"}
            </span>
          </div>

          <div className="flex flex-col justify-center">
            <span className="text-[10px] uppercase font-extrabold text-slate-400 tracking-wider">{t('phoneNumber')}</span>
            <span className="text-sm font-bold text-slate-800 flex items-center justify-center md:justify-start gap-2 mt-1">
              <Phone className="h-4 w-4 text-blue-600" />
              {user?.phoneNumber || "Not Provided"}
            </span>
          </div>

          <div className="flex flex-col justify-center">
            <span className="text-[10px] uppercase font-extrabold text-slate-400 tracking-wider">{t('currentCountry')}</span>
            <span className="text-sm font-bold text-slate-800 flex items-center justify-center md:justify-start gap-2 mt-1">
              <Compass className="h-4 w-4 text-indigo-500" />
              {user?.currentCountry || "Not Provided"}
            </span>
          </div>
        </div>
      </div>

      {/* Recommended Videos Section */}
      <div className="bg-white border border-slate-200/60 rounded-3xl shadow-sm p-8 flex flex-col gap-6 relative">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <Youtube className="h-6 w-6 text-rose-500 fill-current" />
            <h3 className="font-extrabold text-slate-800 text-base">Recommended Videos</h3>
          </div>
          <Link
            to="/videos"
            className="text-[10px] uppercase font-extrabold text-blue-600 hover:text-blue-700 tracking-wider"
          >
            View All Guides →
          </Link>
        </div>

        {videoError ? (
          <div className="text-center p-8 text-rose-500 text-xs font-bold italic">
            {videoError}
          </div>
        ) : videos.length === 0 ? (
          <div className="text-center p-8 text-slate-400 text-xs font-bold italic">
            No videos found from your channel
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {videos.map((vid) => (
              <motion.div 
                key={vid._id} 
                whileHover={{ y: -4 }}
                className="border border-slate-150 rounded-2xl overflow-hidden flex flex-col justify-between bg-slate-50/20 shadow-sm hover:shadow-md transition-all group"
              >
                <div>
                  <div className="relative overflow-hidden">
                    <img 
                      src={vid.thumbnail || `https://img.youtube.com/vi/${vid.videoId}/hqdefault.jpg`} 
                      alt={vid.title} 
                      className="w-full h-44 object-cover rounded-t-2xl" 
                      onError={(e) => {
                        e.currentTarget.src = `https://img.youtube.com/vi/${vid.videoId}/mqdefault.jpg`;
                      }}
                    />
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded bg-black/60 text-[8px] font-extrabold text-white uppercase tracking-wider">
                      {vid.category}
                    </span>
                    <span className="absolute top-2.5 right-2.5 px-1.5 py-0.5 rounded bg-blue-600 text-[8px] font-extrabold text-white uppercase">
                      {vid.language}
                    </span>
                  </div>

                  <div className="p-5">
                    <h4 className="font-extrabold text-slate-800 text-xs leading-snug line-clamp-2 group-hover:text-blue-600 transition-colors">
                      {vid.title}
                    </h4>
                    <p className="text-[10px] text-slate-500 mt-2 leading-relaxed line-clamp-2 font-semibold">
                      {vid.description}
                    </p>
                  </div>
                </div>

                <div className="p-4 border-t border-slate-100 flex items-center justify-between text-[10px] font-bold text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Eye className="h-3.5 w-3.5 text-slate-450" /> {vid.views} Views
                  </span>

                  <a
                    href={vid.url || vid.youtubeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-0.5 text-blue-600 hover:text-blue-700 uppercase tracking-wide font-extrabold"
                  >
                    <span>Watch</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Complaints Section */}
      <div className="bg-white border border-slate-200/60 rounded-3xl shadow-sm overflow-hidden">
        <div className="px-8 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2.5">
            <FileWarning className="h-5 w-5 text-blue-600" />
            <h3 className="font-extrabold text-slate-800 text-sm">{t('yourComplaints')}</h3>
          </div>
          <span className="px-3 py-1 rounded-xl bg-slate-100 text-slate-600 font-extrabold text-xs">
            {complaints.length}
          </span>
        </div>

        {complaints.length === 0 ? (
          <div className="p-10 text-center text-slate-400 text-xs font-bold italic">
            {t('noRecords')}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-[10px] uppercase font-bold text-slate-400 tracking-wider bg-slate-50/20">
                  <th className="px-8 py-4">Category</th>
                  <th className="px-8 py-4">Employer / Company</th>
                  <th className="px-8 py-4">Submission Date</th>
                  <th className="px-8 py-4">Status</th>
                  <th className="px-8 py-4">Embassy Action Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm font-semibold">
                {complaints.map((c) => (
                  <tr key={c._id} className="hover:bg-slate-50/30 transition-colors">
                    <td className="px-8 py-5 font-bold text-slate-800">{c.category}</td>
                    <td className="px-8 py-5 text-slate-600 flex items-center gap-2">
                      <Building className="h-4 w-4 text-slate-400" />
                      {c.companyName}
                    </td>
                    <td className="px-8 py-5 text-slate-500">
                      {new Date(c.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-8 py-5">{getStatusBadge(c.status)}</td>
                    <td className="px-8 py-5 text-xs font-semibold text-slate-500 max-w-xs truncate">
                      {c.adminNotes || "Awaiting review by labor officer."}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Emergencies Section */}
      <div className="bg-white border border-slate-200/60 rounded-3xl shadow-sm overflow-hidden">
        <div className="px-8 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2.5">
            <AlertOctagon className="h-5 w-5 text-rose-500" />
            <h3 className="font-extrabold text-slate-800 text-sm">{t('yourEmergencies')}</h3>
          </div>
          <span className="px-3 py-1 rounded-xl bg-rose-50 text-rose-600 font-extrabold text-xs">
            {emergencies.length}
          </span>
        </div>

        {emergencies.length === 0 ? (
          <div className="p-10 text-center text-slate-400 text-xs font-bold italic">
            {t('noRecords')}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-[10px] uppercase font-bold text-slate-400 tracking-wider bg-slate-50/20">
                  <th className="px-8 py-4">Emergency Type</th>
                  <th className="px-8 py-4">Location Details</th>
                  <th className="px-8 py-4">Reporter Phone</th>
                  <th className="px-8 py-4">Request Date</th>
                  <th className="px-8 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm font-semibold">
                {emergencies.map((e) => (
                  <tr key={e._id} className="hover:bg-slate-50/30 transition-colors">
                    <td className="px-8 py-5 font-bold text-rose-700">{e.emergencyType}</td>
                    <td className="px-8 py-5 text-slate-600 truncate max-w-xs">{e.location}</td>
                    <td className="px-8 py-5 text-slate-500">{e.phone}</td>
                    <td className="px-8 py-5 text-slate-500">
                      {new Date(e.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-8 py-5">{getStatusBadge(e.status)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Dashboard;
