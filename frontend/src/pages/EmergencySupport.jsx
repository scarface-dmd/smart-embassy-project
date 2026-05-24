import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { AlertOctagon, ShieldAlert, ArrowLeft, CheckCircle2, Phone, MapPin, Sparkles } from 'lucide-react';

const EmergencySupport = () => {
  const { t } = useLanguage();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [phone, setPhone] = useState(user?.phoneNumber || '');
  const [location, setLocation] = useState('');
  const [emergencyType, setEmergencyType] = useState('Physical Abuse / Violence');
  const [details, setDetails] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const hotlines = [
    { name: "SLBFE (24/7 Hotline)", num: "+94 11 2879900" },
    { name: "Embassy Riyadh (KSA)", num: "+966 54 969 6605" },
    { name: "Consulate Jeddah (KSA)", num: "+966 55 464 6994" },
    { name: "Embassy Abu Dhabi (UAE)", num: "+971 50 148 4933" },
    { name: "Consulate Dubai (UAE)", num: "+971 54 779 9233" },
    { name: "Embassy Doha (Qatar)", num: "+974 7002 9660" },
    { name: "Embassy Kuwait City", num: "+965 6075 5100" },
    { name: "Embassy Muscat (Oman)", num: "+968 9965 4100" },
    { name: "Embassy Manama (Bahrain)", num: "+973 3925 5650" }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);

    const emergencyData = {
      name: user?.name || '',
      phone,
      location,
      country: user?.currentCountry || 'Saudi Arabia',
      emergencyType,
      details
    };

    try {
      await axios.post('/api/emergencies', emergencyData);
      setSuccess(true);
      setTimeout(() => {
        navigate('/dashboard');
      }, 3000);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'SOS report failed. Please check inputs.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex-1 p-4 lg:p-8 max-w-5xl mx-auto flex flex-col gap-6 lg:gap-8 bg-slate-50">
      
      {/* Back link */}
      <Link to="/dashboard" className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors shrink-0 self-start">
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Control Dashboard</span>
      </Link>

      {/* Header */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="h-10 w-10 rounded-xl bg-rose-600 text-white flex items-center justify-center shadow-lg shadow-rose-600/10 shrink-0">
          <AlertOctagon className="h-5.5 w-5.5 animate-bounce" />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">{t('emergencyTitle')}</h1>
          <p className="text-xs text-slate-500">Submit a critical SOS trigger. Emergency coordinates are dispatched to embassy outreach representatives</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Left Form Panel */}
        <div className="lg:col-span-2">
          {success ? (
            <div className="bg-white border border-slate-200/80 shadow-md rounded-2xl p-8 text-center flex flex-col items-center gap-4 animate-in zoom-in-95 duration-200">
              <div className="h-12 w-12 rounded-full bg-success-50 text-success-600 flex items-center justify-center border border-success-100 shadow-md shadow-success-500/5">
                <CheckCircle2 className="h-6 w-6 animate-pulse" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-950">Emergency SOS Submitted!</h3>
                <p className="text-xs text-slate-500 leading-relaxed mt-1.5 max-w-sm">
                  Your SOS distress coordinate has been received. Our diplomatic protection units are alert. Please remain safe. Redirecting to control panel...
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm">
              
              <div className="mb-5 p-3.5 bg-rose-50 border border-rose-100 rounded-xl flex items-start gap-2.5 text-rose-700 text-xs font-semibold leading-relaxed">
                <ShieldAlert className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                <span>Urgent Warning: Use this SOS system strictly for critical emergencies such as physical danger, medical crises, passport theft, or being stranded without food/shelter.</span>
              </div>

              {errorMsg && (
                <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-100 flex items-start gap-2.5 text-rose-700 text-xs font-medium">
                  <ShieldAlert className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-700">Reporter Contact Phone</label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        required
                        placeholder="+966 50 123 4567"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-500/10 transition-all bg-slate-50/50"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-slate-700">Select Emergency Type</label>
                    <select
                      value={emergencyType}
                      onChange={(e) => setEmergencyType(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-500/10 transition-all bg-slate-50/50 font-medium text-slate-800"
                    >
                      <option value="Physical Abuse / Violence">Physical Abuse / Violence (ශාරීරික හිරිහැර / வன்முறை)</option>
                      <option value="Medical Emergency">Medical Emergency (හදිසි අසනීප / மருத்துவ அவசரம்)</option>
                      <option value="Stranded / No Food / No Shelter">Stranded / No Food / No Shelter (ආහාර හෝ නවාතැන් නොමැතිව අතරමං වීම)</option>
                      <option value="Passport Confiscated">Passport Confiscated (විදේශ ගමන් බලපත්‍රය පැහැරගැනීම)</option>
                      <option value="Other">Other Critical Situation (වෙනත් හදිසි තත්ත්වයක් / ஏனையவை)</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">Exact Current Location Details (Hostel / Workplace / Road Coordinates)</label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      required
                      placeholder="E.g., Room 12, Labor Camp block 4, Riyadh Industrial Area"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-500/10 transition-all bg-slate-50/50"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">Urgent Details of the Situation</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your current status clearly..."
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-500/10 transition-all bg-slate-50/50 font-medium leading-relaxed resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-red-500 text-white font-extrabold shadow-md shadow-rose-600/15 hover:opacity-95 transition-opacity disabled:opacity-50 text-sm flex items-center justify-center gap-1.5"
                >
                  {isSubmitting ? t('loading') : <span>TRIGGER EMERGENCY SOS</span>}
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Right Hotlines side panel */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm flex flex-col gap-4.5">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
            <Phone className="h-5 w-5 text-rose-500 animate-pulse" />
            <h4 className="font-extrabold text-sm text-slate-800 uppercase tracking-wide flex items-center gap-1">
              Direct Helplines
              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[8px] font-bold bg-rose-50 text-rose-600 border border-rose-100 tracking-wide uppercase"><Sparkles className="h-1.5 w-1.5" /> Call Now</span>
            </h4>
          </div>

          <div className="flex flex-col gap-3 max-h-[350px] overflow-y-auto pr-1">
            {hotlines.map((h, i) => (
              <div 
                key={i} 
                className="bg-slate-50 hover:bg-slate-100/85 border border-slate-100 rounded-xl p-3 flex items-center justify-between text-xs font-semibold tracking-tight transition-colors"
              >
                <div className="flex flex-col gap-0.5">
                  <span className="text-slate-500 font-bold text-[10px] uppercase tracking-wider">{h.name}</span>
                  <span className="text-slate-800 text-sm font-black">{h.num}</span>
                </div>
                <a
                  href={`tel:${h.num.replace(/\s+/g, '')}`}
                  className="h-8 px-3 rounded-lg bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center text-[10px] font-black tracking-wider transition-colors shadow-sm"
                >
                  CALL
                </a>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};

export default EmergencySupport;
