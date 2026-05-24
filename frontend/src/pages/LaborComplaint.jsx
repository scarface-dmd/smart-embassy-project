import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { FileWarning, ShieldAlert, ArrowLeft, CheckCircle2, Building, CreditCard, User, HelpCircle } from 'lucide-react';

const LaborComplaint = () => {
  const { t } = useLanguage();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [companyName, setCompanyName] = useState('');
  const [category, setCategory] = useState('Salary Delay');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);

    const complaintData = {
      name: user?.name || '',
      passportNumber: user?.passportNumber || '',
      companyName,
      country: user?.currentCountry || 'Saudi Arabia',
      category,
      description
    };

    try {
      await axios.post('/api/complaints', complaintData);
      setSuccess(true);
      setTimeout(() => {
        navigate('/dashboard');
      }, 3000);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to submit complaint. Please check fields.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex-1 p-4 lg:p-8 max-w-2xl mx-auto flex flex-col gap-6 bg-slate-50">
      
      {/* Back link */}
      <Link to="/dashboard" className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors shrink-0 self-start">
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Dashboard Center</span>
      </Link>

      {/* Header */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-primary-500 to-secondary-500 text-white flex items-center justify-center shadow-lg shadow-primary-500/10 shrink-0">
          <FileWarning className="h-5.5 w-5.5" />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">{t('laborComplaintTitle')}</h1>
          <p className="text-xs text-slate-500">Log a secure dispute regarding salaries, contracts, or visa issues for official embassy follow-ups</p>
        </div>
      </div>

      {success ? (
        <div className="bg-white border border-slate-200/80 shadow-md rounded-2xl p-8 text-center flex flex-col items-center gap-4 animate-in zoom-in-95 duration-200">
          <div className="h-12 w-12 rounded-full bg-success-50 text-success-600 flex items-center justify-center border border-success-100 shadow-md shadow-success-500/5">
            <CheckCircle2 className="h-6 w-6 animate-pulse" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-950">Complaint Logged Successfully!</h3>
            <p className="text-xs text-slate-500 leading-relaxed mt-1.5 max-w-sm">
              Your dispute has been logged securely under case references. Our Labor Welfare officers will investigate the issue. Redirecting you to your dashboard...
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm">
          {errorMsg && (
            <div className="mb-4 p-3.5 rounded-xl bg-rose-50 border border-rose-100 flex items-start gap-2.5 text-rose-700 text-xs font-medium animate-in fade-in duration-200">
              <ShieldAlert className="h-4.5 w-4.5 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            
            {/* Auto-filled details info warning */}
            <div className="bg-slate-50 border border-slate-200/60 rounded-xl p-4.5 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-semibold text-slate-600">
              <div className="flex flex-col">
                <span className="text-[9px] uppercase font-bold text-slate-400">Reporter Name:</span>
                <span className="flex items-center gap-1 mt-0.5"><User className="h-3.5 w-3.5 text-slate-400" />{user?.name}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] uppercase font-bold text-slate-400">Passport Number:</span>
                <span className="flex items-center gap-1 mt-0.5"><CreditCard className="h-3.5 w-3.5 text-slate-400" />{user?.passportNumber}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] uppercase font-bold text-slate-400">Gulf Country:</span>
                <span className="flex items-center gap-1 mt-0.5"><CheckCircle2 className="h-3.5 w-3.5 text-slate-400" />{user?.currentCountry}</span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-700">Company Name / Sponsor Name (Kafeel)</label>
              <div className="relative">
                <Building className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  required
                  placeholder="E.g., Al-Masa Contracting Co. or Sponsor Full Name"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/10 transition-all bg-slate-50/50"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-700">Complaint Category</label>
              <div className="relative">
                <HelpCircle className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/10 transition-all bg-slate-50/50 appearance-none font-medium text-slate-800"
                >
                  <option value="Salary Delay">Salary Delay (වැටුප් ප්‍රමාදයන් / சம்பளத் தாமதம்)</option>
                  <option value="Work Agreement Issue">Work Agreement / Contract Dispute (සේවා ගිවිසුම් ගැටළු / ஒப்பந்தப் பிரச்சினை)</option>
                  <option value="Visa/Passport Issue">Visa or Passport Unlawful Withholding (වීසා සහ පාස්පෝට් ගැටළු / விசா-பாஸ்போர்ட் சிக்கல்)</option>
                  <option value="Legal Problem">Legal Complication / Huroob Objection (නීතිමය ගැටළු / சட்ட சிக்கல்)</option>
                  <option value="Other">Other Issues (වෙනත් කරුණු / ஏனையவை)</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-700">Detailed Problem Description</label>
              <textarea
                required
                rows={5}
                placeholder="Explain in detail. Specify dates, exact delayed salary amount, or contract violations..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/10 transition-all bg-slate-50/50 font-medium leading-relaxed resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-semibold shadow-md shadow-primary-500/15 hover:opacity-95 transition-opacity disabled:opacity-50 text-sm flex items-center justify-center gap-1.5"
            >
              {isSubmitting ? t('loading') : <span>Submit Official Complaint</span>}
            </button>
          </form>
        </div>
      )}

    </div>
  );
};

export default LaborComplaint;
