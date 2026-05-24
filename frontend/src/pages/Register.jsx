import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { User, Lock, Mail, ShieldAlert, ArrowLeft, Phone, CreditCard, Globe } from 'lucide-react';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passportNumber, setPassportNumber] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [currentCountry, setCurrentCountry] = useState('Saudi Arabia');
  const [isAdminSignUp, setIsAdminSignUp] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const { register } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);

    const registrationData = {
      name,
      email,
      password,
      passportNumber,
      phoneNumber,
      currentCountry,
      role: isAdminSignUp ? 'admin' : 'user'
    };

    try {
      await register(registrationData);
      if (isAdminSignUp) {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Registration failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center p-4 py-12 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-secondary-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 right-10 w-[200px] h-[200px] bg-primary-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-lg bg-white border border-slate-200/80 shadow-2xl rounded-2xl p-6 relative z-10 my-4 animate-in zoom-in-95 duration-200">
        
        {/* Back Link */}
        <Link to="/" className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-800 mb-5 transition-colors">
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{t('backToHome')}</span>
        </Link>

        <div className="text-center mb-5">
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">{t('register')}</h2>
          <p className="text-xs text-slate-500 mt-1">Register for smart embassy legal aid and complaint portals</p>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-100 flex items-start gap-2.5 text-rose-700 text-xs font-medium animate-in fade-in duration-200">
            <ShieldAlert className="h-4.5 w-4.5 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <label className="text-xs font-semibold text-slate-700">{t('fullName')}</label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                required
                placeholder="Aashik Perera"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/10 transition-all bg-slate-50/50"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-700">{t('email')}</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="email"
                required
                placeholder="aashik@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/10 transition-all bg-slate-50/50"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-700">{t('password')}</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/10 transition-all bg-slate-50/50"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-700">{t('passportNumber')}</label>
            <div className="relative">
              <CreditCard className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                required
                placeholder="N1234567"
                value={passportNumber}
                onChange={(e) => setPassportNumber(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/10 transition-all bg-slate-50/50"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-700">{t('phoneNumber')}</label>
            <div className="relative">
              <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                required
                placeholder="+966 50 123 4567"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/10 transition-all bg-slate-50/50"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <label className="text-xs font-semibold text-slate-700">{t('currentCountry')}</label>
            <div className="relative">
              <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <select
                value={currentCountry}
                onChange={(e) => setCurrentCountry(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/10 transition-all bg-slate-50/50 appearance-none font-medium"
              >
                <option value="Saudi Arabia">Saudi Arabia 🇸🇦</option>
                <option value="UAE">United Arab Emirates (UAE) 🇦🇪</option>
                <option value="Qatar">Qatar 🇶🇦</option>
                <option value="Kuwait">Kuwait 🇰🇼</option>
                <option value="Oman">Oman 🇴🇲</option>
                <option value="Bahrain">Bahrain 🇧🇭</option>
              </select>
            </div>
          </div>

          {/* Toggle admin registration */}
          <div className="sm:col-span-2 flex items-center gap-2 px-1 mt-1">
            <input
              type="checkbox"
              id="adminCheckbox"
              checked={isAdminSignUp}
              onChange={(e) => setIsAdminSignUp(e.target.checked)}
              className="rounded text-primary-500 focus:ring-primary-500/10 border-slate-300"
            />
            <label htmlFor="adminCheckbox" className="text-xs font-semibold text-slate-500 hover:text-slate-700 cursor-pointer">
              Register as Embassy Administrator (Admin role)
            </label>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="sm:col-span-2 w-full py-2.5 mt-2 rounded-xl bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-semibold shadow-md shadow-primary-500/15 hover:opacity-95 transition-opacity disabled:opacity-50 text-sm"
          >
            {isSubmitting ? t('loading') : t('register')}
          </button>
        </form>

        <div className="mt-5 text-center border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
          Already have an account?{' '}
          <Link to="/login" className="text-primary-600 hover:underline font-bold">
            {t('login')}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
