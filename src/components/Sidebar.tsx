import React from 'react';
import { Landmark, LayoutDashboard, Wallet, FileText, CreditCard, AlertCircle, MessageSquare, LogOut, Settings, Bell } from 'lucide-react';

export const navigation = [
  { name: 'Dashboard', id: 'overview', icon: LayoutDashboard },
  { name: 'Digital Wallet', id: 'wallet', icon: Wallet },
  { name: 'Documents & Services', id: 'services', icon: FileText },
  { name: 'Bills & Payments', id: 'payments', icon: CreditCard },
  { name: 'Grievances', id: 'grievance', icon: AlertCircle },
];

export default function Sidebar({ activeTab, setActiveTab, user, onLogout }: any) {
  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 hidden md:flex flex-col h-screen fixed sticky top-0">
      <div className="h-16 flex items-center px-6 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="bg-emerald-600 p-1.5 rounded-lg">
            <Landmark size={20} className="text-white" />
          </div>
          <span className="text-lg font-bold text-white tracking-tight">CivicLink</span>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive 
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/20' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <Icon size={18} className={isActive ? 'text-emerald-100' : 'text-slate-500'} />
              {item.name}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-800/50 rounded-xl p-3 mb-3 border border-slate-700/50">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-slate-300 font-bold border border-slate-600">
              {user?.name?.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-200 truncate">{user?.name}</p>
              <p className="text-xs text-slate-500 truncate">{user?.cnic}</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex-1 flex justify-center items-center gap-2 p-2 text-xs font-semibold text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors">
            <Settings size={14} /> Settings
          </button>
          <button onClick={onLogout} className="flex-1 flex justify-center items-center gap-2 p-2 text-xs font-semibold text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/20 rounded-lg transition-colors">
            <LogOut size={14} /> Sign out
          </button>
        </div>
      </div>
    </aside>
  );
}
