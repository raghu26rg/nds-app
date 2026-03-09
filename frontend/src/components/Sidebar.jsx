import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { LogOut, User as UserIcon, Calendar, Settings as SettingsIcon, LayoutDashboard, CreditCard } from 'lucide-react';

export const Sidebar = ({ isOpen, closeMobileMenu }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  const isAdmin = user.role === 'admin';

  const isActive = (path) => location.pathname === path;

  const navItemClass = (path) =>
    `flex items-center w-full p-3 rounded-lg text-sm font-medium transition-all duration-300 ${isActive(path)
      ? 'bg-gradient-to-r from-accent to-[#FF4757] text-white shadow-lg shadow-accent/40 translate-x-1'
      : 'text-text-secondary hover:text-text-primary hover:bg-bg-elevated hover:translate-x-1'
    }`;

  const handleNavClick = (path) => {
    navigate(path);
    if (closeMobileMenu) closeMobileMenu();
  };

  return (
    <aside className={`fixed md:relative w-64 bg-bg-surface backdrop-blur-xl border-r border-border min-h-screen p-4 flex flex-col shadow-[4px_0_24px_rgba(0,0,0,0.1)] z-50 transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'} top-0 left-0 h-full`}>
      <div className="mb-8 flex flex-col justify-center items-center text-center">
        <h1 className="text-5xl font-black tracking-tighter mb-1 text-transparent bg-clip-text bg-gradient-to-r from-accent to-[#FF4757] drop-shadow-sm font-serif italic">NDS</h1>
        <p className="text-xs text-text-muted font-medium tracking-widest uppercase mt-1">Neha Motor Driving School</p>
      </div>

      <nav className="flex-1">
        <ul className="space-y-2">
          {isAdmin ? (
            <>
              <li>
                <button onClick={() => handleNavClick('/admin/dashboard')} className={navItemClass('/admin/dashboard')}>
                  <LayoutDashboard className="w-4 h-4 mr-3" /> Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('/admin/students')} className={navItemClass('/admin/students')}>
                  <UserIcon className="w-4 h-4 mr-3" /> Students
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('/admin/schedule')} className={navItemClass('/admin/schedule')}>
                  <Calendar className="w-4 h-4 mr-3" /> Schedules
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('/admin/payments')} className={navItemClass('/admin/payments')}>
                  <CreditCard className="w-4 h-4 mr-3" /> Payments
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('/admin/settings')} className={navItemClass('/admin/settings')}>
                  <SettingsIcon className="w-4 h-4 mr-3" /> Settings
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <button onClick={() => handleNavClick('/student/dashboard')} className={navItemClass('/student/dashboard')}>
                  <LayoutDashboard className="w-4 h-4 mr-3" /> Profile
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('/student/payments')} className={navItemClass('/student/payments')}>
                  <CreditCard className="w-4 h-4 mr-3" /> Payments
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('/student/settings')} className={navItemClass('/student/settings')}>
                  <SettingsIcon className="w-4 h-4 mr-3" /> Settings
                </button>
              </li>
            </>
          )}
        </ul>
      </nav>

      <div className="mt-auto border-t border-border pt-4">
        <div className="mb-4">
          <p className="text-xl font-bold text-text-primary">{user.name}</p>
          <p className="text-sm text-text-muted capitalize">{user.role}</p>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center w-full p-2 text-error hover:bg-bg-elevated rounded transition-colors"
        >
          <LogOut className="w-4 h-4 mr-3" /> Logout
        </button>
      </div>
    </aside>
  );
};
