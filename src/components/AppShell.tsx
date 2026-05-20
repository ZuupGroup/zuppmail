import { useState } from 'react';
import { LayoutDashboard, Users, Mail, Settings, Zap, LogOut } from 'lucide-react';
import Dashboard from './Dashboard';
import Audience from './Audience';
import Campaigns from './Campaigns';
import SettingsView from './Settings';

export type View = 'dashboard' | 'audience' | 'campaigns' | 'settings';

export default function AppShell({ onLogout }: { onLogout: () => void }) {
  const [currentView, setCurrentView] = useState<View>('dashboard');

  return (
    <div className="min-h-screen bg-[#07090E] text-white flex flex-col md:flex-row selection:bg-[#FF3D7F]/30 selection:text-white relative">
      {/* Ambient backgrounds */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#FF3D7F] opacity-[0.05] blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-5%] right-[5%] w-[400px] h-[400px] bg-[#3D7FFF] opacity-[0.03] blur-[100px] rounded-full pointer-events-none" />

      {/* Sidebar (Desktop) */}
      <aside className="hidden md:flex flex-col w-64 border-r border-white/10 bg-white/[0.01] backdrop-blur-3xl h-screen sticky top-0 z-20">
        <div className="h-[76px] flex items-center px-6 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#FF3D7F] rounded-lg flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold tracking-tight text-lg text-white">ZUUP<span className="text-[#FF3D7F]">.</span></span>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          <NavItem icon={<LayoutDashboard className="w-4 h-4" />} label="Dashboard" active={currentView === 'dashboard'} onClick={() => setCurrentView('dashboard')} />
          <NavItem icon={<Users className="w-4 h-4" />} label="Audience" active={currentView === 'audience'} onClick={() => setCurrentView('audience')} />
          <NavItem icon={<Mail className="w-4 h-4" />} label="Campaigns" active={currentView === 'campaigns'} onClick={() => setCurrentView('campaigns')} />
          <NavItem icon={<Settings className="w-4 h-4" />} label="Settings" active={currentView === 'settings'} onClick={() => setCurrentView('settings')} />
        </nav>

        <div className="p-4 border-t border-white/10">
          <button 
            onClick={onLogout}
            className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-white hover:bg-white/5 transition-all"
          >
            <LogOut className="w-4 h-4" />
            Log Out
          </button>
        </div>
      </aside>

      {/* Bottom Nav (Mobile) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 border-t border-white/10 bg-[#07090E]/80 backdrop-blur-xl z-50 flex items-center justify-around px-2">
        <MobileNavItem icon={<LayoutDashboard className="w-5 h-5" />} label="Dashboard" active={currentView === 'dashboard'} onClick={() => setCurrentView('dashboard')} />
        <MobileNavItem icon={<Users className="w-5 h-5" />} label="Audience" active={currentView === 'audience'} onClick={() => setCurrentView('audience')} />
        <MobileNavItem icon={<Mail className="w-5 h-5" />} label="Campaigns" active={currentView === 'campaigns'} onClick={() => setCurrentView('campaigns')} />
        <MobileNavItem icon={<Settings className="w-5 h-5" />} label="Settings" active={currentView === 'settings'} onClick={() => setCurrentView('settings')} />
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-y-auto pb-20 md:pb-0 z-10">
        {/* Mobile Header */}
        <header className="md:hidden h-[60px] border-b border-white/10 flex items-center px-6 sticky top-0 bg-[#07090E]/80 backdrop-blur-xl z-40">
           <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[#FF3D7F] rounded-md flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold tracking-tight text-md text-white">ZUUP<span className="text-[#FF3D7F]">.</span></span>
          </div>
        </header>

        <div className="p-6 md:p-10 flex-1 max-w-7xl mx-auto w-full">
          {currentView === 'dashboard' && <Dashboard />}
          {currentView === 'audience' && <Audience />}
          {currentView === 'campaigns' && <Campaigns />}
          {currentView === 'settings' && <SettingsView />}
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
        active 
          ? 'bg-[#FF3D7F]/10 text-[#FF3D7F] border border-[#FF3D7F]/20' 
          : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

function MobileNavItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center h-full flex-1 gap-1 ${
        active ? 'text-[#FF3D7F]' : 'text-slate-500'
      }`}
    >
      {icon}
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );
}
