import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { adminAPI } from '../utils/api';
import { AdminEventManager } from './AdminEventManager';
import { AdminLiveEventManager } from './AdminLiveEventManager';

// --- Icons (Using SVG for premium look vs emojis) ---
const Icons = {
  Overview: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>,
  Events: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>,
  Users: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>,
  Gallery: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>,
  Settings: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
  Menu: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>,
  Close: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
};

export const AdminDashboard: React.FC = () => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  
  // State for layout & data
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 1024);
  const [activeSection, setActiveSection] = useState('overview');
  const [ setDashboardData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Handle screen resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSidebarOpen(true);
      } else {
        setSidebarOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setIsLoading(true);
    try {
      const response = await adminAPI.getDashboard();
      setDashboardData(response.data.data);
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: <Icons.Overview /> },
    { id: 'events', label: 'Events', icon: <Icons.Events /> },
    { id: 'live-events', label: 'Live Events', icon: <Icons.Events /> },
    { id: 'gallery', label: 'Gallery', icon: <Icons.Gallery /> },
    { id: 'settings', label: 'Settings', icon: <Icons.Settings /> },
  ];

  return (
    <div className="flex h-screen bg-slate-950 font-sans text-slate-100 overflow-hidden">
      
      {/* --- Mobile Overlay Backdrop --- */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-20 lg:hidden transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* --- Sidebar --- */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-30 bg-slate-900 border-r border-slate-800 transition-all duration-300 ease-in-out flex flex-col ${
          sidebarOpen ? 'w-64 translate-x-0' : 'w-64 -translate-x-full lg:w-20 lg:translate-x-0'
        }`}
      >
        {/* Sidebar Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800 bg-slate-900/50">
          <div className={`flex items-center gap-3 overflow-hidden transition-all duration-300 ${!sidebarOpen && 'lg:opacity-0 lg:w-0'}`}>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center font-bold text-white text-lg">
              G
            </div>
            <span className="font-bold text-lg tracking-tight whitespace-nowrap">Admin Panel</span>
          </div>
          
          {/* Mobile Close Button */}
          <button 
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 text-slate-400 hover:text-white"
          >
            <Icons.Close />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
          {menuItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveSection(item.id);
                  if (window.innerWidth < 1024) setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative ${
                  isActive 
                    ? 'bg-blue-600/10 text-blue-400' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
                }`}
              >
                {/* Active Indicator Line */}
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-blue-500 rounded-r-full" />
                )}
                
                <span className={`flex-shrink-0 transition-colors ${isActive ? 'text-blue-500' : 'group-hover:text-white'}`}>
                  {item.icon}
                </span>
                
                <span className={`font-medium whitespace-nowrap transition-all duration-300 ${
                  !sidebarOpen ? 'lg:opacity-0 lg:w-0 overflow-hidden' : 'opacity-100'
                }`}>
                  {item.label}
                </span>
                
                {/* Tooltip for collapsed sidebar (Desktop only) */}
                {!sidebarOpen && (
                  <div className="hidden lg:block absolute left-full ml-2 px-2 py-1 bg-slate-800 text-xs text-white rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap shadow-xl border border-slate-700">
                    {item.label}
                  </div>
                )}
              </button>
            );
          })}
        </nav>

        {/* User Profile & Logout */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/50">
          <div className={`flex items-center gap-3 transition-all duration-300 ${!sidebarOpen ? 'lg:justify-center' : ''}`}>
             <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold shadow-lg shadow-purple-900/20 flex-shrink-0">
               {admin?.username?.charAt(0).toUpperCase() || 'A'}
             </div>
             
             <div className={`flex-1 overflow-hidden transition-all duration-300 ${!sidebarOpen ? 'lg:w-0 lg:opacity-0' : ''}`}>
               <p className="text-sm font-semibold text-white truncate">{admin?.name || 'Admin User'}</p>
               <p className="text-xs text-slate-500 truncate">{admin?.role || 'Super Admin'}</p>
             </div>
             
             {sidebarOpen && (
               <button 
                 onClick={handleLogout}
                 className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                 title="Logout"
               >
                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
               </button>
             )}
          </div>
        </div>
      </aside>

      {/* --- Main Content Area --- */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-slate-950 relative">
        {/* Background Gradients */}
        <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-blue-900/10 to-transparent pointer-events-none" />

        {/* Top Header (Mobile Toggle + Title) */}
        <header className="h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 border-b border-slate-800/50 bg-slate-950/80 backdrop-blur-md z-10 sticky top-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 text-slate-400 hover:text-white"
            >
              <Icons.Menu />
            </button>
            <h1 className="text-xl font-bold text-white tracking-tight">
              {menuItems.find((item) => item.id === activeSection)?.label}
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Notifications */}
            <div className="h-8 w-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-600 transition-colors cursor-pointer">
               <span className="text-xs">🔔</span>
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 relative z-0">
          
          {isLoading && activeSection === 'overview' ? (
            <div className="flex flex-col items-center justify-center h-96">
              <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500 mb-4"></div>
              <p className="text-slate-400 animate-pulse">Loading dashboard data...</p>
            </div>
          ) : (
            <div className="max-w-7xl mx-auto space-y-6">
              
              {/* Stats Grid - Show only on Overview */}
              {activeSection === 'overview' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                  {[
                    { label: 'Total Events', value: '12', icon: '📊', color: 'text-blue-400', bg: 'bg-blue-400/10' },
                    { label: 'Total Users', value: '245', icon: '👥', color: 'text-purple-400', bg: 'bg-purple-400/10' },
                    { label: 'Gallery Items', value: '89', icon: '🖼️', color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
                    { label: 'Active Sessions', value: '5', icon: '⚡', color: 'text-amber-400', bg: 'bg-amber-400/10' },
                  ].map((stat, idx) => (
                    <div key={idx} className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-colors group">
                      <div className="flex justify-between items-start mb-4">
                        <div className={`p-2 rounded-lg ${stat.bg} ${stat.color}`}>
                          {stat.icon}
                        </div>
                        <span className="text-xs font-medium text-slate-500 bg-slate-800 px-2 py-1 rounded-full">+2.5%</span>
                      </div>
                      <div>
                        <h3 className="text-slate-400 text-sm font-medium mb-1">{stat.label}</h3>
                        <p className="text-2xl font-bold text-white tracking-tight group-hover:scale-105 transition-transform origin-left">{stat.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Dynamic Section Content */}
              {activeSection === 'overview' && (
                <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 sm:p-8">
                  <h2 className="text-lg font-bold text-white mb-6">Dashboard Overview</h2>
                  <div className="border-2 border-dashed border-slate-800 rounded-lg py-12 flex flex-col items-center justify-center text-slate-500 bg-slate-950/30">
                    <p className="mb-2 text-lg font-medium">Welcome to GU Fest Admin</p>
                    <p className="text-sm">Manage events, users, gallery, and more from here.</p>
                  </div>
                </div>
              )}

              {/* Events Manager */}
              {activeSection === 'events' && (
                <AdminEventManager />
              )}
              {activeSection === 'live-events' && (
  <AdminLiveEventManager />
)}
              {/* Users Management */}
              {activeSection === 'users' && (
                <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 sm:p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-bold text-white">Users Management</h2>
                    <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors">
                      Add New User
                    </button>
                  </div>
                  <div className="border-2 border-dashed border-slate-800 rounded-lg h-64 flex flex-col items-center justify-center text-slate-500 bg-slate-950/30">
                    <p className="mb-2 text-lg font-medium">Users Component</p>
                    <p className="text-sm">User management component will be rendered here.</p>
                  </div>
                </div>
              )}

              {/* Gallery Management */}
              {activeSection === 'gallery' && (
                <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 sm:p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-bold text-white">Gallery Management</h2>
                    <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors">
                      Upload Images
                    </button>
                  </div>
                  <div className="border-2 border-dashed border-slate-800 rounded-lg h-64 flex flex-col items-center justify-center text-slate-500 bg-slate-950/30">
                    <p className="mb-2 text-lg font-medium">Gallery Component</p>
                    <p className="text-sm">Gallery management component will be rendered here.</p>
                  </div>
                </div>
              )}

              {/* Settings */}
              {activeSection === 'settings' && (
                <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 sm:p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-bold text-white">Settings</h2>
                    <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors">
                      Save Changes
                    </button>
                  </div>
                  <div className="border-2 border-dashed border-slate-800 rounded-lg h-64 flex flex-col items-center justify-center text-slate-500 bg-slate-950/30">
                    <p className="mb-2 text-lg font-medium">Settings Component</p>
                    <p className="text-sm">Settings and configuration component will be rendered here.</p>
                  </div>
                </div>
              )}

            </div>
          )}
        </div>
      </main>
    </div>
  );
};