import React, { useEffect, useRef, useState } from 'react';
import { AppRoute, RegisteredUser, StudentAchievement } from '../../types';
import {
  Bell,
  ChevronDown,
  Menu,
  X,
  User,
  LayoutDashboard,
  Edit3,
  Settings,
  LogOut,
  Award,
} from 'lucide-react';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, options?: { editProfile?: boolean; dashboardSection?: string }) => void;
  user: RegisteredUser;
  achievements: StudentAchievement[];
  onSignOut: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  user,
  achievements,
  onSignOut,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const profileMenuRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);

  const navLinks: { route: AppRoute; label: string }[] = [
    { route: '/', label: 'Home' },
    { route: '/aptitude', label: 'Aptitude' },
    { route: '/coding', label: 'Programming Practice' },
    { route: '/interview-prep', label: 'Interview Preparation' },
    { route: '/companies', label: 'Companies' },
  ];

  // Close dropdowns on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target as Node)
      ) {
        setProfileDropdownOpen(false);
      }
      if (
        notificationsRef.current &&
        !notificationsRef.current.contains(event.target as Node)
      ) {
        setNotificationsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setProfileDropdownOpen(false);
        setNotificationsOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLinkClick = (
    route: AppRoute,
    options?: { editProfile?: boolean; dashboardSection?: string }
  ) => {
    setProfileDropdownOpen(false);
    setNotificationsOpen(false);
    setMobileMenuOpen(false);
    onNavigate(route, options);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-blue-100 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-6 px-4 sm:px-6 py-3.5">
        {/* Left Side: Campus Prep Logo */}
        <button
          type="button"
          onClick={() => handleLinkClick('/')}
          className="flex items-center gap-2.5 text-left group focus-visible:outline-none shrink-0 cursor-pointer"
        >
          <div className="w-9 h-9 rounded-xl bg-[#0F294A] flex items-center justify-center text-white font-extrabold text-sm shadow-xs group-hover:bg-[#173B6B] transition-colors">
            CP
          </div>
          <span className="text-xl font-extrabold tracking-tight text-[#0F294A] dark:text-white whitespace-nowrap shrink-0">
            Campus Prep
          </span>
        </button>

        {/* Main Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          {navLinks.map((link) => {
            const isActive =
              currentRoute === link.route ||
              (link.route === '/interview-prep' && currentRoute === '/ai-interviewer');
            return (
              <button
                key={link.route}
                type="button"
                onClick={() => handleLinkClick(link.route)}
                className={`transition-colors whitespace-nowrap shrink-0 py-1.5 cursor-pointer ${
                  isActive
                    ? 'text-[#0F294A] dark:text-sky-400 font-semibold border-b-2 border-[#0F294A] dark:border-sky-400'
                    : 'hover:text-[#0F294A] dark:hover:text-white'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right Side: Notifications Icon + Student Profile Dropdown */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Notifications Icon */}
          <div ref={notificationsRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setNotificationsOpen((prev) => !prev);
                setProfileDropdownOpen(false);
              }}
              aria-label="Notifications"
              aria-expanded={notificationsOpen}
              className="p-2 rounded-xl text-slate-600 hover:text-[#0F294A] dark:text-slate-300 dark:hover:text-white hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors cursor-pointer relative"
            >
              <Bell className="w-4 h-4" />
            </button>

            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 shadow-xl p-4 z-50 text-xs">
                <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-100 dark:border-slate-800">
                  <span className="font-bold text-[#0F294A] dark:text-white">
                    Notifications
                  </span>
                  <span className="text-[11px] text-slate-500 font-mono tabular-nums">
                    {achievements.length} updates
                  </span>
                </div>

                {achievements.length === 0 ? (
                  <div className="py-4 text-center text-slate-500 dark:text-slate-400 leading-relaxed">
                    No preparation notifications yet. Complete your first practice session to earn milestones.
                  </div>
                ) : (
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {achievements.slice(0, 4).map((ach) => (
                      <div
                        key={ach.id}
                        className="p-2.5 rounded-xl bg-blue-50/60 dark:bg-slate-800/60 border border-blue-100 dark:border-slate-800 flex items-start gap-2.5"
                      >
                        <Award className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400 shrink-0 mt-0.5" />
                        <div>
                          <div className="font-semibold text-slate-900 dark:text-white">
                            {ach.title}
                          </div>
                          <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                            {ach.description}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Student Profile Picture, Name, and Dropdown Arrow */}
          <div ref={profileMenuRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setProfileDropdownOpen((prev) => !prev);
                setNotificationsOpen(false);
              }}
              aria-expanded={profileDropdownOpen}
              aria-haspopup="menu"
              className="flex items-center gap-2.5 py-1.5 px-2.5 rounded-xl border border-blue-100 dark:border-slate-800 hover:border-blue-300 dark:hover:border-slate-700 bg-blue-50/40 dark:bg-slate-800/50 text-left transition-colors cursor-pointer"
            >
              <div className="w-7 h-7 rounded-lg bg-[#0F294A] text-white text-xs font-bold flex items-center justify-center shrink-0">
                {user.name.trim().charAt(0).toUpperCase() || 'S'}
              </div>
              <span className="hidden sm:inline-block text-xs font-semibold text-[#0F294A] dark:text-white max-w-[140px] truncate">
                {user.name}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-500 transition-transform ${
                  profileDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {/* Required 5-item Dropdown Menu */}
            {profileDropdownOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-60 rounded-2xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 shadow-xl p-2 z-50 text-xs"
              >
                <div className="px-3 py-2.5 mb-1.5 border-b border-slate-100 dark:border-slate-800">
                  <div className="font-bold text-[#0F294A] dark:text-white truncate">
                    {user.name}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                    {user.programme || 'B.Tech'}
                    {user.semester ? ` · ${user.semester} Sem` : ''}
                    {user.graduationYear ? ` · Class of ${user.graduationYear}` : ''}
                  </div>
                </div>

                <div className="space-y-0.5">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleLinkClick('/profile')}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-slate-800 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors font-medium text-left cursor-pointer"
                  >
                    <User className="w-4 h-4 text-[#0F294A] dark:text-sky-400 shrink-0" />
                    <span>My Profile</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleLinkClick('/dashboard', { dashboardSection: 'overall' })}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-slate-800 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors font-medium text-left cursor-pointer"
                  >
                    <LayoutDashboard className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400 shrink-0" />
                    <span>My Placement Dashboard</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleLinkClick('/profile', { editProfile: true })}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-slate-800 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors font-medium text-left cursor-pointer"
                  >
                    <Edit3 className="w-4 h-4 text-[#0F294A] dark:text-sky-400 shrink-0" />
                    <span>Edit Profile</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleLinkClick('/settings')}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-slate-800 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors font-medium text-left cursor-pointer"
                  >
                    <Settings className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" />
                    <span>Settings</span>
                  </button>
                </div>

                <div className="pt-1.5 mt-1.5 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setProfileDropdownOpen(false);
                      onSignOut();
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors font-semibold text-left cursor-pointer"
                  >
                    <LogOut className="w-4 h-4 shrink-0" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Collapsible Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden px-4 pt-2 pb-4 border-t border-blue-100 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col gap-1">
          {navLinks.map((link) => {
            const isActive =
              currentRoute === link.route ||
              (link.route === '/interview-prep' && currentRoute === '/ai-interviewer');
            return (
              <button
                key={link.route}
                type="button"
                onClick={() => handleLinkClick(link.route)}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-blue-50 dark:bg-blue-950/50 text-[#0F294A] dark:text-sky-400 font-semibold'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {link.label}
              </button>
            );
          })}

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 mt-1 space-y-1">
            <button
              type="button"
              onClick={() => handleLinkClick('/profile')}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-800 rounded-xl cursor-pointer"
            >
              <User className="w-4 h-4 text-[#0F294A] dark:text-sky-400" />
              <span>My Profile</span>
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('/dashboard', { dashboardSection: 'overall' })}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-800 rounded-xl cursor-pointer"
            >
              <LayoutDashboard className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400" />
              <span>My Placement Dashboard</span>
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('/profile', { editProfile: true })}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-800 rounded-xl cursor-pointer"
            >
              <Edit3 className="w-4 h-4 text-[#0F294A] dark:text-sky-400" />
              <span>Edit Profile</span>
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('/settings')}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-800 rounded-xl cursor-pointer"
            >
              <Settings className="w-4 h-4 text-slate-500" />
              <span>Settings</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onSignOut();
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/30 rounded-xl cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
