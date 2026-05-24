import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { Lock, Mail, ShieldAlert, ArrowLeft, User, ShieldCheck } from 'lucide-react';

const Login = () => {
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const { login, logout } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);

    try {
      const loggedUser = await login(email, password);
      
      if (isAdminMode) {
        if (loggedUser.role !== 'admin') {
          logout(); // Purge invalid session immediately
          throw new Error('Access Denied: The requested credentials do not possess administrator rights.');
        }
        navigate('/admin');
      } else {
        if (loggedUser.role !== 'user') {
          logout(); // Purge invalid session immediately
          throw new Error('Access Denied: Admins must utilize the Admin Login tab to access the system.');
        }
        navigate('/dashboard');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Invalid email or password');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center p-4 py-16 bg-slate-50 relative overflow-hidden">
      {/* Background gradients changing based on mode */}
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full blur-3xl pointer-events-none transition-all duration-500
        ${isAdminMode ? 'bg-secondary-200/40' : 'bg-primary-100/50'}
      `} />
      <div className="absolute top-1/3 right-10 w-[200px] h-[200px] bg-success-100/20 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md bg-white border border-slate-200/80 shadow-2xl rounded-2xl p-6 relative z-10 animate-in zoom-in-95 duration-200">
        
        {/* Back Link */}
        <Link to="/" className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-800 mb-6 transition-colors">
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{t('backToHome')}</span>
        </Link>

        {/* Auth Role Switcher */}
        <div className="flex rounded-xl bg-slate-100 p-1 mb-6">
          <button
            type="button"
            onClick={() => { setIsAdminMode(false); setErrorMsg(''); }}
            className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-bold rounded-lg transition-all
              ${!isAdminMode 
                ? 'bg-white text-primary-600 shadow-sm' 
                : 'text-slate-500 hover:text-slate-800'}
            `}
          >
            <User className="h-3.5 w-3.5" />
            <span>{t('userLogin') || 'User Login'}</span>
          </button>
          
          <button
            type="button"
            onClick={() => { setIsAdminMode(true); setErrorMsg(''); }}
            className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-bold rounded-lg transition-all
              ${isAdminMode 
                ? 'bg-gradient-to-r from-secondary-500 to-indigo-600 text-white shadow-sm' 
                : 'text-slate-500 hover:text-slate-800'}
            `}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>{t('adminLogin') || 'Admin Login'}</span>
          </button>
        </div>

        <div className="text-center mb-6">
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            {isAdminMode ? 'Embassy Officer Login' : 'Expatriate Sign In'}
          </h2>
          <p className="text-xs text-slate-500 mt-1.5">
            {isAdminMode 
              ? 'Authorized consular and labor affairs administrators only' 
              : 'Sign in to access secure complaint logs and SOS channels'}
          </p>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3.5 rounded-xl bg-rose-50 border border-rose-100 flex items-start gap-2.5 text-rose-700 text-xs font-medium animate-in fade-in duration-200">
            <ShieldAlert className="h-4.5 w-4.5 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-700">{t('email')}</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="email"
                required
                placeholder={isAdminMode ? "officer@embassy.gov.lk" : "example@domain.com"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/10 transition-all bg-slate-50/50 font-medium text-slate-800"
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
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/10 transition-all bg-slate-50/50 font-medium text-slate-800"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-2.5 mt-2 rounded-xl text-white font-semibold shadow-md transition-opacity disabled:opacity-50 text-sm
              ${isAdminMode 
                ? 'bg-gradient-to-r from-secondary-500 to-indigo-600 shadow-secondary-500/15' 
                : 'bg-gradient-to-r from-primary-500 to-indigo-500 shadow-primary-500/15'}
            `}
          >
            {isSubmitting ? t('loading') : (isAdminMode ? 'Admin Access Login' : t('login'))}
          </button>
        </form>

        {!isAdminMode && (
          <div className="mt-6 text-center border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary-600 hover:underline font-bold">
              {t('register')}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;
