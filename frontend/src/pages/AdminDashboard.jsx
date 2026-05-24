import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileWarning, 
  AlertOctagon, 
  Settings, 
  CheckCircle2, 
  Clock, 
  HelpCircle, 
  ShieldAlert, 
  Building, 
  CreditCard,
  Phone,
  Edit2,
  Youtube,
  Trash2,
  PlusCircle,
  ExternalLink,
  Eye
} from 'lucide-react';

const AdminDashboard = () => {
  const { isAdmin } = useAuth();
  
  const [complaints, setComplaints] = useState([]);
  const [emergencies, setEmergencies] = useState([]);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('complaints');

  // Modal / Editing state for Complaint
  const [editingComplaint, setEditingComplaint] = useState(null);
  const [compStatus, setCompStatus] = useState('');
  const [compNotes, setCompNotes] = useState('');
  
  // Modal / Editing state for Emergency
  const [editingEmergency, setEditingEmergency] = useState(null);
  const [emergStatus, setEmergStatus] = useState('');

  // Form states for adding video
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newThumbnail, setNewThumbnail] = useState('');
  const [newCategory, setNewCategory] = useState('General');
  const [newLanguage, setNewLanguage] = useState('English');
  const [videoError, setVideoError] = useState('');
  const [videoSuccess, setVideoSuccess] = useState('');

  // Editing state for Video
  const [editingVideo, setEditingVideo] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editUrl, setEditUrl] = useState('');
  const [editThumbnail, setEditThumbnail] = useState('');
  const [editCategory, setEditCategory] = useState('General');
  const [editLanguage, setEditLanguage] = useState('English');
  const [editKeywords, setEditKeywords] = useState('');

  const fetchData = async () => {
    try {
      const [compRes, emergRes, videoRes] = await Promise.all([
        axios.get('/api/complaints/all'),
        axios.get('/api/emergencies/all'),
        axios.get('/api/videos')
      ]);
      setComplaints(compRes.data);
      setEmergencies(emergRes.data);
      setVideos(videoRes.data);
    } catch (err) {
      console.error("Error fetching admin statistics", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      fetchData();
    }
  }, [isAdmin]);

  const handleUpdateComplaint = async (e) => {
    e.preventDefault();
    if (!editingComplaint) return;

    try {
      await axios.put(`/api/complaints/${editingComplaint._id}`, {
        status: compStatus,
        adminNotes: compNotes
      });
      setEditingComplaint(null);
      fetchData();
    } catch (err) {
      console.error("Error updating complaint", err);
    }
  };

  const handleUpdateEmergency = async (e) => {
    e.preventDefault();
    if (!editingEmergency) return;

    try {
      await axios.put(`/api/emergencies/${editingEmergency._id}`, {
        status: emergStatus
      });
      setEditingEmergency(null);
      fetchData();
    } catch (err) {
      console.error("Error updating emergency status", err);
    }
  };

  const handleAddVideo = async (e) => {
    e.preventDefault();
    setVideoError('');
    setVideoSuccess('');

    if (!newTitle || !newUrl || !newThumbnail || !newCategory) {
      setVideoError('Please fill out all required fields.');
      return;
    }

    if (!newUrl.includes('youtube.com') && !newUrl.includes('youtu.be')) {
      setVideoError('Please enter a valid YouTube URL from your channel (@riswarhasan).');
      return;
    }

    try {
      await axios.post('/api/videos', {
        title: newTitle,
        description: newDesc,
        youtubeUrl: newUrl,
        thumbnail: newThumbnail,
        category: newCategory,
        language: newLanguage
      });

      setVideoSuccess('YouTube video recommended successfully!');
      setNewTitle('');
      setNewDesc('');
      setNewUrl('');
      setNewThumbnail('');
      setNewCategory('General');
      setNewLanguage('English');
      
      fetchData();
    } catch (err) {
      setVideoError(err.response?.data?.message || 'Failed to add video recommendation.');
    }
  };

  const handleUpdateVideo = async (e) => {
    e.preventDefault();
    if (!editingVideo) return;

    if (!editTitle || !editUrl || !editThumbnail || !editCategory) {
      alert('Please fill out all required fields.');
      return;
    }

    if (!editUrl.includes('youtube.com') && !editUrl.includes('youtu.be')) {
      alert('Please enter a valid YouTube URL.');
      return;
    }

    try {
      await axios.put(`/api/videos/${editingVideo._id}`, {
        title: editTitle,
        description: editDesc,
        youtubeUrl: editUrl,
        thumbnail: editThumbnail,
        category: editCategory,
        language: editLanguage,
        keywords: editKeywords
      });

      setEditingVideo(null);
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update video.');
    }
  };

  const handleDeleteVideo = async (id) => {
    if (!window.confirm('Are you sure you want to remove this recommended video?')) return;
    try {
      await axios.delete(`/api/videos/${id}`);
      fetchData();
    } catch (err) {
      console.error('Failed to delete video', err);
    }
  };

  const handleSyncVideos = async () => {
    if (!window.confirm('Are you sure you want to sync all videos from the YouTube channel? This may take a moment.')) return;
    try {
      setLoading(true);
      const res = await axios.post('/api/youtube/sync-channel', {}, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      alert(res.data.message || 'Sync successful!');
      fetchData();
    } catch (err) {
      console.error('Failed to sync videos', err);
      alert(err.response?.data?.message || 'Failed to sync videos.');
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Resolved':
      case 'Assisted':
      case 'Closed':
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-success-50 text-success-600 border border-success-100"><CheckCircle2 className="h-3 w-3" /> {status}</span>;
      case 'In Progress':
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-600 border border-amber-100"><Clock className="h-3 w-3 animate-spin" /> {status}</span>;
      case 'Pending':
      case 'Active':
      default:
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-600 border border-rose-100"><HelpCircle className="h-3 w-3" /> {status}</span>;
    }
  };

  if (!isAdmin) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 bg-slate-50">
        <div className="text-center bg-white p-6 border border-slate-200 rounded-2xl max-w-sm">
          <ShieldAlert className="h-10 w-10 text-rose-500 mx-auto mb-3 animate-bounce" />
          <h2 className="text-lg font-bold text-slate-800">Access Denied</h2>
          <p className="text-xs text-slate-400 mt-1.5 leading-relaxed font-semibold">
            This module is strictly locked for Sri Lankan Embassy Administrators only. Please return back to the user home page.
          </p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 bg-slate-50">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm font-semibold text-slate-500">Loading Admin Metrics...</p>
        </div>
      </div>
    );
  }

  // Calculate statistics metrics
  const stats = {
    totalComplaints: complaints.length,
    pendingComplaints: complaints.filter(c => c.status === 'Pending').length,
    resolvedComplaints: complaints.filter(c => c.status === 'Resolved').length,
    totalSOS: emergencies.length,
    activeSOS: emergencies.filter(e => e.status === 'Active').length,
    totalVideos: videos.length
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="flex-1 p-6 lg:p-10 max-w-6xl mx-auto flex flex-col gap-8 bg-slate-50 relative overflow-hidden"
    >
      <div className="absolute top-[-10%] right-[-10%] w-[350px] h-[350px] rounded-full bg-gradient-to-tr from-blue-300/10 to-purple-300/10 blur-3xl pointer-events-none" />

      {/* Page Title */}
      <div className="flex items-center gap-3.5 shrink-0 relative z-10">
        <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-650 text-white flex items-center justify-center shadow-lg shadow-blue-500/15 shrink-0">
          <Settings className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Embassy Administrative Portal</h1>
          <p className="text-xs text-slate-500 font-semibold mt-1">Official dashboard to monitor logged labor disputes, update case statuses, and manage emergency SOS coordinates</p>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 relative z-10">
        
        <div className="bg-white border border-slate-200/60 rounded-2xl p-4 flex flex-col justify-center shadow-sm hover:shadow-md transition-shadow">
          <span className="text-[9px] uppercase font-extrabold text-slate-400 tracking-wider">Total Disputes</span>
          <span className="text-2xl font-black text-slate-800 mt-1">{stats.totalComplaints}</span>
        </div>

        <div className="bg-white border border-slate-200/60 rounded-2xl p-4 flex flex-col justify-center shadow-sm hover:shadow-md transition-shadow">
          <span className="text-[9px] uppercase font-extrabold text-slate-400 tracking-wider">Pending Review</span>
          <span className="text-2xl font-black text-amber-600 mt-1">{stats.pendingComplaints}</span>
        </div>

        <div className="bg-white border border-slate-200/60 rounded-2xl p-4 flex flex-col justify-center shadow-sm hover:shadow-md transition-shadow">
          <span className="text-[9px] uppercase font-extrabold text-slate-400 tracking-wider">Resolved Cases</span>
          <span className="text-2xl font-black text-emerald-600 mt-1">{stats.resolvedComplaints}</span>
        </div>

        <div className="bg-white border border-slate-200/60 rounded-2xl p-4 flex flex-col justify-center shadow-sm hover:shadow-md transition-shadow">
          <span className="text-[9px] uppercase font-extrabold text-slate-400 tracking-wider">Total SOS Signals</span>
          <span className="text-2xl font-black text-rose-700 mt-1">{stats.totalSOS}</span>
        </div>

        <div className="bg-rose-50/50 border border-rose-100/60 rounded-2xl p-4 flex flex-col justify-center shadow-sm hover:shadow-md transition-shadow">
          <span className="text-[9px] uppercase font-extrabold text-rose-500 tracking-wider">Active Danger SOS</span>
          <span className="text-2xl font-black text-rose-600 mt-1 animate-pulse">{stats.activeSOS}</span>
        </div>

        <div className="bg-white border border-slate-200/60 rounded-2xl p-4 flex flex-col justify-center shadow-sm hover:shadow-md transition-shadow">
          <span className="text-[9px] uppercase font-extrabold text-slate-400 tracking-wider">Videos</span>
          <span className="text-2xl font-black text-blue-600 mt-1">{stats.totalVideos}</span>
        </div>

      </div>

      {/* Selection Tabs */}
      <div className="flex border-b border-slate-200/60 relative z-10">
        <button
          onClick={() => setActiveTab('complaints')}
          className={`px-5 py-3.5 text-xs font-bold transition-all border-b-2 flex items-center gap-2
            ${activeTab === 'complaints' 
              ? 'border-blue-600 text-blue-650 font-extrabold' 
              : 'border-transparent text-slate-500 hover:text-slate-800'}
          `}
        >
          <FileWarning className="h-4.5 w-4.5" />
          <span>Labor Complaints ({complaints.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('emergencies')}
          className={`px-5 py-3.5 text-xs font-bold transition-all border-b-2 flex items-center gap-2
            ${activeTab === 'emergencies' 
              ? 'border-rose-500 text-rose-650 font-extrabold' 
              : 'border-transparent text-slate-500 hover:text-slate-800'}
          `}
        >
          <AlertOctagon className="h-4.5 w-4.5" />
          <span>Emergency SOS ({emergencies.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('videos')}
          className={`px-5 py-3.5 text-xs font-bold transition-all border-b-2 flex items-center gap-2
            ${activeTab === 'videos' 
              ? 'border-blue-600 text-blue-650 font-extrabold' 
              : 'border-transparent text-slate-500 hover:text-slate-800'}
          `}
        >
          <Youtube className="h-4.5 w-4.5 text-rose-500 fill-current" />
          <span>YouTube Recommendations ({videos.length})</span>
        </button>
      </div>

      {/* Lists Layout */}
      {activeTab === 'complaints' ? (
        <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden">
          {complaints.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-xs font-semibold">No complaints reported.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-[10px] uppercase font-bold text-slate-400 tracking-wider bg-slate-50/30">
                    <th className="px-6 py-3">Expat Name</th>
                    <th className="px-6 py-3">Passport & Phone</th>
                    <th className="px-6 py-3">Employer / Category</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm font-medium">
                  {complaints.map((c) => (
                    <tr key={c._id} className="hover:bg-slate-50/20">
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-800">{c.name}</span>
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{c.country}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-500 text-xs font-semibold">
                        <div className="flex flex-col">
                          <span className="flex items-center gap-1"><CreditCard className="h-3.5 w-3.5" /> {c.passportNumber}</span>
                          <span className="flex items-center gap-1 mt-0.5"><Phone className="h-3.5 w-3.5" /> {c.user?.phoneNumber || "No Phone"}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-xs font-semibold">
                        <div className="flex flex-col">
                          <span className="flex items-center gap-1 font-bold text-slate-800"><Building className="h-3.5 w-3.5" /> {c.companyName}</span>
                          <span className="text-slate-500 mt-0.5">{c.category}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">{getStatusBadge(c.status)}</td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => {
                            setEditingComplaint(c);
                            setCompStatus(c.status);
                            setCompNotes(c.adminNotes);
                          }}
                          className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 transition-colors"
                          title="Edit Details"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : activeTab === 'emergencies' ? (
        <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden">
          {emergencies.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-xs font-semibold">No active emergencies.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-[10px] uppercase font-bold text-slate-400 tracking-wider bg-slate-50/30">
                    <th className="px-6 py-3">Expat Name</th>
                    <th className="px-6 py-3">Distress Type</th>
                    <th className="px-6 py-3">Hostel / Camp Coordinates</th>
                    <th className="px-6 py-3">Reporter Phone</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm font-medium">
                  {emergencies.map((e) => (
                    <tr key={e._id} className="hover:bg-slate-50/20">
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-800">{e.name}</span>
                          <span className="text-[10px] text-rose-500 font-bold uppercase tracking-wider">{e.country}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-bold text-rose-700 text-xs">{e.emergencyType}</td>
                      <td className="px-6 py-4 text-slate-600 text-xs max-w-xs truncate">{e.location}</td>
                      <td className="px-6 py-4 text-slate-500 text-xs font-bold">{e.phone}</td>
                      <td className="px-6 py-4">{getStatusBadge(e.status)}</td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => {
                            setEditingEmergency(e);
                            setEmergStatus(e.status);
                          }}
                          className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 transition-colors"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : (
        /* YouTube Videos recommendation system manager */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Add YouTube Video Form */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm lg:col-span-1">
            <h3 className="text-sm font-extrabold text-slate-800 flex items-center gap-1.5 border-b border-slate-100 pb-3 mb-4">
              <PlusCircle className="h-4.5 w-4.5 text-primary-500" />
              <span>Add Channel Video</span>
            </h3>

            {videoError && (
              <div className="mb-4 p-3 bg-rose-50 border border-rose-100 rounded-xl text-rose-700 text-[11px] font-bold">
                {videoError}
              </div>
            )}

            {videoSuccess && (
              <div className="mb-4 p-3 bg-success-50 border border-success-100 rounded-xl text-success-700 text-[11px] font-bold">
                {videoSuccess}
              </div>
            )}

            <form onSubmit={handleAddVideo} className="flex flex-col gap-3.5">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-600 uppercase">Video Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. How to recover delayed wages"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-primary-500 bg-slate-50/50 font-semibold"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-600 uppercase">YouTube Video URL *</label>
                <input
                  type="url"
                  required
                  placeholder="e.g. https://www.youtube.com/watch?v=..."
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-primary-500 bg-slate-50/50 font-semibold"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-600 uppercase">Thumbnail Image URL *</label>
                <input
                  type="url"
                  required
                  placeholder="e.g. https://images.unsplash.com/photo-..."
                  value={newThumbnail}
                  onChange={(e) => setNewThumbnail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-primary-500 bg-slate-50/50 font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-600 uppercase">Category *</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none bg-white font-semibold text-slate-700"
                  >
                    <option value="Salary">Salary</option>
                    <option value="Visa">Visa</option>
                    <option value="Legal">Legal</option>
                    <option value="Emergency">Emergency</option>
                    <option value="General">General</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-600 uppercase">Language</label>
                  <select
                    value={newLanguage}
                    onChange={(e) => setNewLanguage(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none bg-white font-semibold text-slate-700"
                  >
                    <option value="English">English</option>
                    <option value="Sinhala">Sinhala</option>
                    <option value="Tamil">Tamil</option>
                    <option value="All">All</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-600 uppercase">Short Description</label>
                <textarea
                  rows={3}
                  placeholder="Provide a quick overview of what is answered in this guide video..."
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-primary-500 bg-slate-50/50 font-medium resize-none leading-relaxed"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 mt-2 rounded-xl bg-gradient-to-r from-primary-500 to-indigo-500 text-white font-bold shadow-md shadow-primary-500/10 text-xs flex items-center justify-center gap-1.5 hover:opacity-95 transition-opacity"
              >
                <PlusCircle className="h-4 w-4" />
                <span>Recommend Video</span>
              </button>
            </form>
          </div>

          {/* List of Existing Videos */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm lg:col-span-2 flex flex-col gap-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-sm font-extrabold text-slate-800">
                Recommended Channel Videos ({videos.length})
              </h3>
              <button
                onClick={handleSyncVideos}
                className="px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-600 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1 transition-colors"
              >
                <Youtube className="h-3.5 w-3.5" />
                <span>Sync YouTube Channel Videos</span>
              </button>
            </div>

            {videos.length === 0 ? (
              <div className="p-8 text-center text-slate-400 text-xs font-semibold">No recommended videos added yet.</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[580px] overflow-y-auto pr-1">
                {videos.map((vid) => (
                  <div 
                    key={vid._id} 
                    className="border border-slate-150 rounded-xl overflow-hidden flex flex-col justify-between bg-slate-50/30 hover:border-slate-350 transition-colors"
                  >
                    <div>
                      {/* Image Preview */}
                      <div className="relative aspect-video bg-slate-900 overflow-hidden">
                        <img src={vid.thumbnail} alt={vid.title} className="w-full h-full object-cover" />
                        <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-black/60 text-[8px] font-extrabold text-white uppercase tracking-wider">
                          {vid.category}
                        </span>
                        <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-primary-600/90 text-[8px] font-extrabold text-white uppercase">
                          {vid.language}
                        </span>
                      </div>

                      <div className="p-4.5">
                        <h4 className="font-extrabold text-slate-800 text-xs line-clamp-2 leading-snug">
                          {vid.title}
                        </h4>
                        <p className="text-[11px] text-slate-500 leading-relaxed mt-1.5 line-clamp-2 font-medium">
                          {vid.description || 'No description provided.'}
                        </p>
                      </div>
                    </div>

                    <div className="px-4.5 pb-4.5 pt-2 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1">
                        <Eye className="h-3.5 w-3.5" /> {vid.views || '0'} Views
                      </span>

                      <div className="flex items-center gap-2">
                        <a
                          href={vid.youtubeUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-800 flex items-center gap-0.5 text-[10px] font-bold"
                          title="Watch video"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                        <button
                          onClick={() => {
                            setEditingVideo(vid);
                            setEditTitle(vid.title);
                            setEditDesc(vid.description);
                            setEditUrl(vid.youtubeUrl);
                            setEditThumbnail(vid.thumbnail);
                            setEditCategory(vid.category);
                            setEditLanguage(vid.language);
                            setEditKeywords((vid.keywords || []).join(', '));
                          }}
                          className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 transition-colors"
                          title="Edit video"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteVideo(vid._id)}
                          className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 hover:text-rose-700 transition-colors"
                          title="Delete video"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      )}

      {/* Editing Complaint Modal */}
      {editingComplaint && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-white border border-slate-200 shadow-2xl rounded-2xl p-6 animate-in zoom-in-95 duration-200">
            <h3 className="font-extrabold text-slate-800 text-base border-b border-slate-100 pb-3 mb-4">
              Update Expat Complaint
            </h3>
            
            <div className="flex flex-col gap-3.5 mb-4 text-xs font-semibold text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl">
              <p><strong>Employee:</strong> {editingComplaint.name} ({editingComplaint.passportNumber})</p>
              <p><strong>Category:</strong> {editingComplaint.category}</p>
              <p><strong>Employer / Company:</strong> {editingComplaint.companyName}</p>
              <p className="bg-white border border-slate-200/50 p-2.5 rounded-lg font-medium max-h-[120px] overflow-y-auto">
                <strong>Description:</strong> {editingComplaint.description}
              </p>
            </div>

            <form onSubmit={handleUpdateComplaint} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-700">Update Status</label>
                <select
                  value={compStatus}
                  onChange={(e) => setCompStatus(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium"
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-700">Official Embassy Notes</label>
                <textarea
                  rows={3}
                  value={compNotes}
                  onChange={(e) => setCompNotes(e.target.value)}
                  placeholder="Record case details, court status, or negotiation notes here..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium leading-relaxed resize-none"
                />
              </div>

              <div className="flex gap-2 justify-end mt-2">
                <button
                  type="button"
                  onClick={() => setEditingComplaint(null)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-primary-500 hover:bg-primary-600 text-white text-xs font-bold transition-colors shadow-sm"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Editing Emergency Modal */}
      {editingEmergency && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white border border-slate-200 shadow-2xl rounded-2xl p-6 animate-in zoom-in-95 duration-200">
            <h3 className="font-extrabold text-slate-800 text-base border-b border-slate-100 pb-3 mb-4 text-rose-700">
              Update Emergency SOS Case
            </h3>
            
            <div className="flex flex-col gap-3.5 mb-4 text-xs font-semibold text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl">
              <p><strong>Expat Name:</strong> {editingEmergency.name}</p>
              <p><strong>Distress Type:</strong> {editingEmergency.emergencyType}</p>
              <p><strong>Coordinates/Location:</strong> {editingEmergency.location}</p>
              <p><strong>Emergency Contact Phone:</strong> {editingEmergency.phone}</p>
              <p className="bg-white border border-slate-200/50 p-2.5 rounded-lg font-medium">
                <strong>Distress Details:</strong> {editingEmergency.details}
              </p>
            </div>

            <form onSubmit={handleUpdateEmergency} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-700">Update Status</label>
                <select
                  value={emergStatus}
                  onChange={(e) => setEmergStatus(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium"
                >
                  <option value="Active">Active</option>
                  <option value="Assisted">Assisted</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>

              <div className="flex gap-2 justify-end mt-2">
                <button
                  type="button"
                  onClick={() => setEditingEmergency(null)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors shadow-sm"
                >
                  Save Status
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Editing Video Modal */}
      {editingVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-white border border-slate-200 shadow-2xl rounded-2xl p-6 animate-in zoom-in-95 duration-200">
            <h3 className="font-extrabold text-slate-800 text-base border-b border-slate-100 pb-3 mb-4 flex items-center gap-1.5">
              <Edit2 className="h-5 w-5 text-primary-500" />
              <span>Edit Video Recommendation</span>
            </h3>

            <form onSubmit={handleUpdateVideo} className="flex flex-col gap-3.5">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-600 uppercase">Video Title *</label>
                <input
                  type="text"
                  required
                  placeholder="Video Title"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-primary-500 bg-slate-50/50 font-semibold"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-600 uppercase">YouTube Video URL *</label>
                <input
                  type="url"
                  required
                  placeholder="YouTube Video URL"
                  value={editUrl}
                  onChange={(e) => setEditUrl(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-primary-500 bg-slate-50/50 font-semibold"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-600 uppercase">Thumbnail Image URL *</label>
                <input
                  type="url"
                  required
                  placeholder="Thumbnail URL"
                  value={editThumbnail}
                  onChange={(e) => setEditThumbnail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-primary-500 bg-slate-50/50 font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-600 uppercase">Category *</label>
                  <select
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none bg-white font-semibold text-slate-700"
                  >
                    <option value="Salary">Salary</option>
                    <option value="Visa">Visa</option>
                    <option value="Legal">Legal</option>
                    <option value="Emergency">Emergency</option>
                    <option value="General">General</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-600 uppercase">Language</label>
                  <select
                    value={editLanguage}
                    onChange={(e) => setEditLanguage(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none bg-white font-semibold text-slate-700"
                  >
                    <option value="English">English</option>
                    <option value="Sinhala">Sinhala</option>
                    <option value="Tamil">Tamil</option>
                    <option value="All">All</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-600 uppercase">Keywords (Comma separated)</label>
                <input
                  type="text"
                  placeholder="e.g. visa, passport, help"
                  value={editKeywords}
                  onChange={(e) => setEditKeywords(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-primary-500 bg-slate-50/50 font-semibold"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-600 uppercase">Short Description</label>
                <textarea
                  rows={3}
                  placeholder="Short Description"
                  value={editDesc}
                  onChange={(e) => setEditDesc(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-primary-500 bg-slate-50/50 font-medium resize-none leading-relaxed"
                />
              </div>

              <div className="flex gap-2 justify-end mt-2">
                <button
                  type="button"
                  onClick={() => setEditingVideo(null)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-primary-500 hover:bg-primary-600 text-white text-xs font-bold transition-colors shadow-sm"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </motion.div>
  );
};

export default AdminDashboard;
