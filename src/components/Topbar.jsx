import { useState, useRef, useEffect } from 'react';
import { HiOutlineMenuAlt2, HiOutlineBell, HiOutlineUser, HiOutlineMail, HiOutlineLogout } from 'react-icons/hi';
import { useAuth } from '../context/AuthContext';

const Topbar = ({ onMenuToggle }) => {
  const { user, logout } = useAuth();
  const [showProfile, setShowProfile] = useState(false);
  const profileRef = useRef(null);

  // Close popover when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfile(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="h-16 glass-card rounded-none border-x-0 border-t-0 flex items-center justify-between px-6 relative z-50">
      {/* Left - Menu toggle */}
      <button
        onClick={onMenuToggle}
        className="lg:hidden text-surface-400 hover:text-surface-100 transition-colors"
      >
        <HiOutlineMenuAlt2 size={24} />
      </button>

      <div className="hidden lg:block" />

      {/* Right - User info */}
      <div className="flex items-center gap-4">
        {/* Notification bell */}
        <button className="relative text-surface-400 hover:text-brand-400 transition-colors">
          <HiOutlineBell size={22} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-brand-500 rounded-full" />
        </button>

        {/* User avatar + info */}
        <div className="relative" ref={profileRef}>
          <button 
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center gap-3 p-1 rounded-full hover:bg-surface-800/50 transition-colors"
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-500 to-purple-500 flex items-center justify-center text-white text-sm font-semibold">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-sm font-medium text-surface-100">{user?.name || 'User'}</p>
              <p className="text-xs text-surface-500 capitalize">{user?.role || 'guest'}</p>
            </div>
          </button>

          {/* Profile Popover */}
          {showProfile && (
            <div className="bg-white rounded-2xl absolute right-0 mt-3 w-72 p-4 shadow-2xl animate-fade-in-up border border-surface-700/50">
              <div className="flex items-center gap-4 mb-4 pb-4 border-b border-surface-700/50">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-500 to-purple-500 flex items-center justify-center text-white text-xl font-bold">
                  {user?.name?.charAt(0)?.toUpperCase()}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-surface-100">{user?.name}</h3>
                  <p className="text-xs text-surface-400 capitalize">{user?.role}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-surface-300">
                  <HiOutlineMail className="text-brand-400" size={18} />
                  <div className="text-xs">
                    <p className="text-surface-500">Email Address</p>
                    <p className="font-medium text-surface-200">{user?.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-surface-300">
                  <HiOutlineUser className="text-brand-400" size={18} />
                  <div className="text-xs">
                    <p className="text-surface-500">Gender</p>
                    <p className="font-medium text-surface-200">{user?.gender || 'Not specified'}</p>
                  </div>
                </div>
              </div>

              <button 
                onClick={logout}
                className="w-full mt-6 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-red-500/10 text-red-400 text-xs font-semibold hover:bg-red-500/20 transition-all border border-red-500/20"
              >
                <HiOutlineLogout size={16} /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Topbar;
