import React from 'react';
import { FileCheck, AlertCircle, Calendar, ArrowUpRight } from 'lucide-react';

export default function OverviewView({ userData, setActiveTab }: any) {
  const tickets = userData?.tickets || [];
  const bills = userData?.bills || [];
  const documents = userData?.documents || [];

  const pendingBills = bills.filter((b:any) => b.status === 'Unpaid').length;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Citizen Dashboard</h2>
        <p className="text-slate-500 text-sm mt-1">Welcome back. Here's a summary of your automated civic services.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Quick Stats */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:border-blue-300 transition-colors cursor-pointer" onClick={() => setActiveTab('wallet')}>
           <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4">
             <FileCheck size={24} />
           </div>
           <h3 className="text-3xl font-bold text-slate-900 mb-1">{documents.length}</h3>
           <p className="text-sm font-medium text-slate-500 flex items-center justify-between">Verified Documents <ArrowUpRight size={14} className="text-slate-300"/></p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:border-amber-300 transition-colors cursor-pointer" onClick={() => setActiveTab('payments')}>
           <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center mb-4">
             <AlertCircle size={24} />
           </div>
           <h3 className="text-3xl font-bold text-slate-900 mb-1">{pendingBills}</h3>
           <p className="text-sm font-medium text-slate-500 flex items-center justify-between">Pending Bills <ArrowUpRight size={14} className="text-slate-300"/></p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:border-emerald-300 transition-colors cursor-pointer" onClick={() => setActiveTab('grievance')}>
           <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-4">
             <Calendar size={24} />
           </div>
           <h3 className="text-3xl font-bold text-slate-900 mb-1">{tickets.length}</h3>
           <p className="text-sm font-medium text-slate-500 flex items-center justify-between">Active Applications <ArrowUpRight size={14} className="text-slate-300"/></p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Recent Tickets Activity */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
             <h3 className="font-bold text-slate-800">Application Tracking</h3>
             <button onClick={() => setActiveTab('services')} className="text-xs font-semibold text-emerald-600 hover:text-emerald-700">View All</button>
          </div>
          <div className="flex-1 p-6 space-y-4">
             {tickets.map((t:any) => (
                <div key={t.id} className="flex justify-between items-start pb-4 border-b border-slate-100 last:border-0 last:pb-0">
                  <div>
                    <h4 className="font-semibold text-slate-900 text-sm">{t.title}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">{t.id} &bull; {t.date}</p>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${t.status === 'Completed' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                    {t.status}
                  </span>
                </div>
             ))}
             {tickets.length === 0 && <p className="text-sm text-slate-500 py-4 text-center">No active applications.</p>}
          </div>
        </div>

        {/* Upcomming Appointments or Quick Actions */}
        <div className="bg-slate-900 rounded-2xl shadow-sm border border-slate-800 p-6 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/20 blur-3xl rounded-full"></div>
          <h3 className="font-bold text-lg mb-4 relative z-10">Quick Actions</h3>
          <div className="space-y-3 relative z-10">
            <button className="w-full flex items-center justify-between bg-slate-800 hover:bg-slate-700 p-4 rounded-xl transition-colors border border-slate-700/50">
              <span className="font-medium text-sm">Book e-Appointment</span>
              <ArrowUpRight size={16} className="text-slate-400"/>
            </button>
            <button onClick={() => setActiveTab('wallet')} className="w-full flex items-center justify-between bg-slate-800 hover:bg-slate-700 p-4 rounded-xl transition-colors border border-slate-700/50">
              <span className="font-medium text-sm">View Digital CNIC</span>
              <ArrowUpRight size={16} className="text-slate-400"/>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
