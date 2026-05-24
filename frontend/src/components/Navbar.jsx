import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { Globe, LogOut, User, Menu, ShieldAlert } from 'lucide-react';

const Navbar = ({ onMenuClick }) => {
  const { user, logout, isAdmin } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const [langDropdown, setLangDropdown] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 w-full glass border-b border-slate-200/80 px-4 lg:px-6 h-16 flex items-center justify-between">
      {/* Left side: Hamburger and Logo */}
      <div className="flex items-center gap-3">
        <button 
          onClick={onMenuClick}
          className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
        >
          <Menu className="h-5 w-5" />
        </button>
        
        <Link to="/" className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-primary-500 to-secondary-500 flex items-center justify-center text-white shadow-md shadow-primary-500/20">
            <span className="font-extrabold text-lg">🇱🇰</span>
          </div>
          <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600 hidden sm:inline-block font-sans text-lg tracking-tight">
            {t('title')}
          </span>
        </Link>
      </div>

      {/* Right side: Actions, Lang switch, User profile */}
      <div className="flex items-center gap-4">
        {/* Language selector */}
        <div className="relative">
          <button
            onClick={() => setLangDropdown(!langDropdown)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 text-sm font-medium transition-colors"
          >
            <Globe className="h-4 w-4 text-primary-500" />
            <span className="uppercase">{language}</span>
          </button>

          {langDropdown && (
            <div className="absolute right-0 mt-2 w-32 rounded-xl bg-white shadow-xl border border-slate-100 py-1.5 text-sm z-50 animate-in fade-in slide-in-from-top-2 duration-200">
              <button
                onClick={() => { setLanguage('en'); setLangDropdown(false); }}
                className={`w-full text-left px-4 py-2 hover:bg-slate-50 transition-colors ${language === 'en' ? 'text-primary-600 font-semibold' : 'text-slate-600'}`}
              >
                English
              </button>
              <button
                onClick={() => { setLanguage('si'); setLangDropdown(false); }}
                className={`w-full text-left px-4 py-2 hover:bg-slate-50 transition-colors ${language === 'si' ? 'text-primary-600 font-semibold' : 'text-slate-600'}`}
              >
                සිංහල (Sinhala)
              </button>
              <button
                onClick={() => { setLanguage('ta'); setLangDropdown(false); }}
                className={`w-full text-left px-4 py-2 hover:bg-slate-50 transition-colors ${language === 'ta' ? 'text-primary-600 font-semibold' : 'text-slate-600'}`}
              >
                தமிழ் (Tamil)
              </button>
            </div>
          )}
        </div>

        {/* User Account / Navigation */}
        {user ? (
          <div className="flex items-center gap-3">
            <div className="hidden md:flex flex-col text-right">
              <span className="text-sm font-semibold text-slate-800">{user.name}</span>
              <span className="text-xs text-slate-500 capitalize flex items-center justify-end gap-1">
                {isAdmin && <ShieldAlert className="h-3 w-3 text-secondary-500 inline" />}
                {user.role}
              </span>
            </div>
            
            <Link 
              to="/dashboard" 
              className="h-9 w-9 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center hover:bg-primary-200 transition-colors"
              title="Dashboard"
            >
              <User className="h-4.5 w-4.5" />
            </Link>

            <button
              onClick={handleLogout}
              className="h-9 w-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center hover:bg-rose-100 transition-colors"
              title={t('logout')}
            >
              <LogOut className="h-4.5 w-4.5" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link
              to="/login"
              className="text-sm font-semibold text-slate-600 hover:text-primary-600 px-3 py-2 rounded-xl transition-colors"
            >
              {t('login')}
            </Link>
            <Link
              to="/register"
              className="text-sm font-semibold bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-4 py-2 rounded-xl hover:opacity-95 shadow-md shadow-primary-500/20 transition-all"
            >
              {t('register')}
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
