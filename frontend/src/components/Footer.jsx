import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="w-full bg-white border-t border-slate-200/80 py-6 px-4 text-center mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600 text-sm">
            {t('title')}
          </span>
          <span className="text-slate-300">|</span>
          <span className="text-xs text-slate-500 font-medium">Sri Lankan Expats Support System</span>
        </div>

        <div className="text-xs text-slate-400 font-medium">
          &copy; {new Date().getFullYear()} Embassy of Sri Lanka. All Rights Reserved.
        </div>

        <div className="flex gap-4 text-xs text-slate-500">
          <a href="#" className="hover:text-primary-500 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-primary-500 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-primary-500 transition-colors">SLBFE Portal</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
