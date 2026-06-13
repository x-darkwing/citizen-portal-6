import React from 'react';
import { CreditCard, CheckCircle2, FileText, ArrowRight } from 'lucide-react';

export default function PaymentsView({ userData }: any) {
  const bills = userData?.bills || [];
  
  const totalDue = bills.filter((b: any) => b.status === 'Unpaid').reduce((acc: number, curr: any) => acc + curr.amount, 0);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Utility Bills & Taxes</h2>
        <p className="text-slate-500 text-sm mt-1">Manage all your government and utility payments in one place.</p>
      </div>

      <div className="bg-slate-900 rounded-2xl p-6 shadow-md border border-slate-800 text-white flex justify-between items-center">
         <div>
           <p className="text-slate-400 text-sm mb-1">Total Outstanding Dues</p>
           <h3 className="text-3xl font-bold font-mono text-emerald-400">Rs. {totalDue.toLocaleString()}</h3>
         </div>
         <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 rounded-xl font-medium transition-colors shadow-lg shadow-emerald-900">
           Pay All Now
         </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
           <h3 className="font-semibold text-slate-800">Recent Statements</h3>
        </div>
        <div className="divide-y divide-slate-100">
           {bills.map((bill: any) => (
             <div key={bill.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl ${bill.status === 'Paid' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                    <FileText size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 tracking-tight">{bill.provider}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Due: {bill.dueDate} &bull; ID: {bill.id}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="font-mono font-bold text-lg text-slate-900">Rs. {bill.amount.toLocaleString()}</p>
                    <p className={`text-xs font-semibold uppercase tracking-wider ${bill.status === 'Paid' ? 'text-emerald-600' : 'text-amber-600'}`}>
                      {bill.status}
                    </p>
                  </div>
                  {bill.status === 'Unpaid' ? (
                    <button className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors flex items-center gap-2 shadow-sm">
                      Pay <ArrowRight size={14} />
                    </button>
                  ) : (
                    <button className="bg-slate-100 hover:bg-slate-200 text-slate-600 px-4 py-2 rounded-lg font-medium text-sm transition-colors flex items-center gap-2">
                       <CheckCircle2 size={14} className="text-emerald-600"/> Receipt
                    </button>
                  )}
                </div>
             </div>
           ))}
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-4 mt-4">
         <div className="bg-white border border-slate-200 p-4 rounded-xl flex items-center gap-3 text-sm font-medium text-slate-700 justify-center">
            <CreditCard size={20} className="text-blue-500"/> Debit / Credit
         </div>
         <div className="bg-white border border-slate-200 p-4 rounded-xl flex items-center gap-3 text-sm font-medium text-slate-700 justify-center text-center">
            JazzCash / Easypaisa
         </div>
         <div className="bg-white border border-slate-200 p-4 rounded-xl flex items-center gap-3 text-sm font-medium text-slate-700 justify-center text-center">
            Bank Transfer
         </div>
      </div>

    </div>
  );
}
