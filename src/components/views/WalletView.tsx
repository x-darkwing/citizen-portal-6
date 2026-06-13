import React from 'react';
import { ShieldCheck, QrCode, CreditCard, Download, ExternalLink } from 'lucide-react';

export default function WalletView({ userData }: any) {
  const documents = userData?.documents || [];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Digital Identity Wallet</h2>
        <p className="text-slate-500 text-sm mt-1">Securely view and manage your verified government documents.</p>
      </div>

      <div className="bg-gradient-to-br from-emerald-800 to-slate-900 rounded-2xl p-6 shadow-lg border border-slate-700 relative overflow-hidden text-white">
         <div className="absolute top-0 right-0 p-6 opacity-20"><ShieldCheck size={120} /></div>
         <div className="relative z-10">
            <div className="flex justify-between items-start mb-8">
              <div>
                 <p className="text-emerald-400 text-xs font-semibold tracking-widest uppercase mb-1">National Identity CNIC</p>
                 <h3 className="text-3xl font-mono tracking-wider">{userData?.cnic}</h3>
              </div>
              <div className="bg-white p-1 rounded-md">
                 <QrCode size={40} className="text-slate-900" />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
               <div>
                  <p className="text-slate-400 text-xs">Full Name</p>
                  <p className="font-medium">{userData?.name}</p>
               </div>
               <div>
                  <p className="text-slate-400 text-xs">Date of Birth</p>
                  <p className="font-medium">{userData?.dob}</p>
               </div>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
         {documents.map((doc: any) => (
           <div key={doc.id} className="bg-white border border-slate-200 rounded-xl p-5 hover:border-emerald-300 transition-colors shadow-sm">
             <div className="flex justify-between items-start">
               <div className="bg-emerald-50 text-emerald-600 p-2.5 rounded-lg mb-3">
                 <CreditCard size={24} />
               </div>
               <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${doc.status === 'Valid' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-red-50 text-red-700 border-red-200'}`}>
                 {doc.status}
               </span>
             </div>
             <h4 className="font-bold text-slate-900 mb-1">{doc.name}</h4>
             <p className="text-xs text-slate-500 mb-4">Issued: {doc.issueDate}</p>
             
             <div className="flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-1.5 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg text-xs font-medium transition-colors">
                  <ExternalLink size={14} /> View View
                </button>
                <button className="flex-1 flex items-center justify-center gap-1.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 rounded-lg text-xs font-medium transition-colors">
                  <Download size={14} /> PDF
                </button>
             </div>
           </div>
         ))}
      </div>
    </div>
  );
}
