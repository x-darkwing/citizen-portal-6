import React, { useState, useEffect } from 'react';
import { Landmark, Search, Shield, Key } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Sub components
import Sidebar from './Sidebar';
import OverviewView from './views/OverviewView';
import WalletView from './views/WalletView';
import PaymentsView from './views/PaymentsView';

// Temporary inline components because of token limits. 
// A full implementation would abstract these further.

const ServicesView = ({ services }: any) => (
  <div className="space-y-6">
    <div>
      <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Services Catalog</h2>
      <p className="text-slate-500 text-sm mt-1">Apply for certificates, permits, and civic registrations.</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {services.map((srv: any) => (
        <div key={srv.id} className="bg-white border border-slate-200 rounded-xl p-5 hover:border-emerald-300 transition-colors shadow-sm flex flex-col justify-between">
          <div>
            <span className="inline-block px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 mb-3">{srv.category}</span>
            <h4 className="font-bold text-slate-900 mb-1">{srv.name}</h4>
            <p className="text-xs text-slate-500 mb-4">{srv.department}</p>
          </div>
          <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-4">
            <span className="text-[11px] font-medium text-slate-400 bg-slate-50 px-2 py-1 rounded">{srv.processingTime}</span>
            <button className="text-xs font-bold text-emerald-600 hover:text-emerald-700">Apply &rarr;</button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const GrievancesView = ({ tickets, onSubmit }: any) => (
  <div className="space-y-6">
    <div>
      <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Complaint Management</h2>
      <p className="text-slate-500 text-sm mt-1">Report issues securely. Attachments and precise location enabled.</p>
    </div>
    <div className="bg-white p-6 border border-slate-200 rounded-2xl shadow-sm">
      <h3 className="font-bold text-slate-800 mb-4">Lodge New Grievance</h3>
      <form onSubmit={onSubmit} className="space-y-4 max-w-2xl">
        <input name="subject" required placeholder="Subject / Title" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
        <select name="category" required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none">
          <option value="">Select Category...</option>
          <option value="Infrastructure">Infrastructure</option>
          <option value="Corruption">Anti-Corruption</option>
          <option value="Municipal">Municipal / Utilities</option>
        </select>
        <textarea name="description" required rows={4} placeholder="Description... (attach photos in mobile app)" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none resize-none" />
        <button type="submit" className="bg-slate-900 text-white px-6 py-2.5 rounded-xl font-medium text-sm hover:bg-slate-800 transition-colors">Submit Tracking Ticket</button>
      </form>
    </div>
  </div>
);


export default function Dashboard() {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);
  const [userData, setUserData] = useState<any>(null); // tickets, bills, docs
  const [services, setServices] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'overview' | 'wallet' | 'services' | 'payments' | 'grievance'>('overview');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
     fetchServices();
  }, []);

  useEffect(() => {
    if (token) {
      fetchUserData();
      setActiveTab('overview');
    }
  }, [token]);

  const fetchServices = async () => {
    try {
      const res = await fetch('/api/civic/services');
      const data = await res.json();
      if (res.ok) setServices(data.data);
    } catch (err) { }
  };

  const fetchUserData = async () => {
    try {
      const res = await fetch('/api/civic/user-data', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) setUserData(data.data);
    } catch (err) { }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'citizen@gov.local', password: 'password123' })
      });
      const data = await res.json();
      if (res.ok) {
        setToken(data.accessToken);
        setUser(data.user);
      }
    } catch (err) { }
    setLoading(false);
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user?.id })
      });
      setToken(null);
      setUser(null);
      setUserData(null);
    } catch (err) {}
  };

  const submitComplaint = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!token) return;
    try {
      const res = await fetch('/api/civic/complaint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ subject: 'New', category: 'Other' })
      });
      if (res.ok) {
        fetchUserData();
        (e.target as HTMLFormElement).reset();
        setActiveTab('overview');
      }
    } catch (err) {}
  };

  if (!token) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
           <div className="flex flex-col items-center mb-8">
              <div className="bg-emerald-600 p-3 rounded-2xl shadow-lg shadow-emerald-500/30 mb-4">
                <Landmark size={32} className="text-white" />
              </div>
              <h1 className="text-3xl font-bold text-slate-900 tracking-tight">CivicLink</h1>
              <p className="text-slate-500 text-sm mt-1">Unified State Services Portal</p>
           </div>

           <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8">
             <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg w-max mx-auto mb-6">
                <Shield size={16} /> <span className="text-xs font-bold tracking-wider uppercase">Secure Auth Gateway</span>
             </div>
             
             <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">National ID / Email</label>
                  <input type="email" value="citizen@gov.local" disabled className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-600 text-sm font-medium focus:outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">Password / PIN</label>
                  <input type="password" value="password123" disabled className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-600 text-sm font-medium focus:outline-none" />
                </div>
                <div className="pt-2">
                  <button type="submit" disabled={loading} className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-xl px-4 py-3.5 font-bold transition-all disabled:opacity-50">
                    {loading ? 'Verifying Identity...' : 'Access Services'}
                  </button>
                </div>
             </form>

             <div className="mt-6 flex justify-center gap-4 text-xs font-medium text-slate-400">
                <span>Supports 2FA</span> &bull; <span>Biometric Enabled</span>
             </div>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} user={user} onLogout={handleLogout} />
      
      <main className="flex-1 overflow-y-auto">
        {/* Mobile Header */}
        <header className="md:hidden bg-white border-b border-slate-200 p-4 flex items-center justify-between sticky top-0 z-50">
           <div className="flex items-center gap-2">
            <Landmark size={24} className="text-emerald-600" />
            <span className="font-bold text-slate-900">CivicLink</span>
          </div>
          <button onClick={handleLogout} className="text-sm font-semibold text-slate-600">Logout</button>
        </header>

        <div className="p-6 md:p-10 max-w-5xl mx-auto">
           <AnimatePresence mode="wait">
             <motion.div
               key={activeTab}
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.98 }}
               transition={{ duration: 0.2 }}
             >
               {activeTab === 'overview' && <OverviewView userData={userData} setActiveTab={setActiveTab} />}
               {activeTab === 'wallet' && <WalletView userData={userData} />}
               {activeTab === 'services' && <ServicesView services={services} />}
               {activeTab === 'payments' && <PaymentsView userData={userData} />}
               {activeTab === 'grievance' && <GrievancesView tickets={userData?.tickets} onSubmit={submitComplaint} />}
             </motion.div>
           </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
