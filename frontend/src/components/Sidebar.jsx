import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { 
  Home, 
  LayoutDashboard, 
  MessageSquareCode, 
  FileCheck, 
  Building2, 
  HelpCircle, 
  FileWarning, 
  AlertOctagon, 
  Video, 
  Settings,
  X
} from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  const { user, isAdmin } = useAuth();
  const { t } = useLanguage();

  const links = [
    { to: "/", label: t('navHome'), icon: Home },
    ...(user ? [
      { to: "/dashboard", label: t('navDashboard'), icon: LayoutDashboard },
      { to: "/ai-chat", label: t('navAIChat'), icon: MessageSquareCode },
      { to: "/doc-checker", label: t('navDocChecker'), icon: FileCheck },
      { to: "/embassy-finder", label: t('navEmbassyFinder'), icon: Building2 },
      { to: "/visa-solver", label: t('navVisaSolver'), icon: HelpCircle },
      { to: "/labor-complaint", label: t('navLaborComplaint'), icon: FileWarning },
      { to: "/emergency-support", label: t('navEmergency'), icon: AlertOctagon },
      { to: "/videos", label: t('navVideos'), icon: Video }
    ] : []),
    ...(isAdmin ? [{ to: "/admin", label: t('navAdmin'), icon: Settings }] : []),
  ];

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div 
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside className={`
        fixed top-0 bottom-0 left-0 z-50 w-64 bg-white border-r border-slate-200/80 p-4 flex flex-col justify-between
        transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:z-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col gap-6">
          {/* Mobile close button */}
          <div className="flex items-center justify-between lg:hidden">
            <span className="font-bold text-slate-800 text-sm">{t('subtitle')}</span>
            <button 
              onClick={onClose}
              className="p-1 rounded-lg hover:bg-slate-100 text-slate-500"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-1.5">
            {links.map((link) => {
              const Icon = link.icon;
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={onClose}
                  className={({ isActive }) => `
                    flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
                    ${isActive 
                      ? 'bg-gradient-to-r from-primary-50 to-primary-100/50 text-primary-600 border-l-4 border-primary-500 font-semibold' 
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}
                  `}
                >
                  <Icon className="h-4.5 w-4.5" />
                  <span>{link.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Info footer inside sidebar */}
        <div className="border-t border-slate-100 pt-4 text-center">
          <p className="text-[10px] text-slate-400 font-medium tracking-wide">
            SRI LANKA EMBASSY PORTAL &copy; 2026
          </p>
          <p className="text-[9px] text-slate-300 mt-0.5">
            Empowered with AI Technology
          </p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
