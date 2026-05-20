import { Search, Upload, MoreHorizontal } from 'lucide-react';
import { motion } from 'motion/react';

export default function Audience() {
  const subscribers = [
    { id: 1, name: 'Tejwardeep', email: 'tejwardeep@example.com', status: 'Active', date: 'Oct 24, 2024' },
    { id: 2, name: 'Aemryne', email: 'aemryne@example.com', status: 'Active', date: 'Oct 23, 2024' },
    { id: 3, name: 'Snehdeep', email: 'snehdeep@example.com', status: 'Active', date: 'Oct 21, 2024' },
    { id: 4, name: 'Alex', email: 'alex.b@example.com', status: 'Bounced', date: 'Oct 19, 2024' },
    { id: 5, name: 'Jordan', email: 'jordan.w@example.com', status: 'Active', date: 'Oct 18, 2024' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 h-full flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Audience</h1>
          <p className="text-slate-400">Manage your newsletter subscribers.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search subscribers..." 
              className="bg-white/5 border border-white/10 rounded-xl py-2 pl-9 pr-4 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-[#FF3D7F] focus:border-[#FF3D7F] w-full sm:w-64"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-sm font-medium text-white transition-colors whitespace-nowrap">
            <Upload className="w-4 h-4" />
            <span className="hidden sm:inline">Import CSV</span>
          </button>
        </div>
      </div>

      <div className="flex-1 bg-white/[0.02] border border-white/10 rounded-2xl backdrop-blur-sm overflow-hidden flex flex-col">
        <div className="overflow-x-auto min-h-0 flex-1">
          <table className="w-full text-left text-sm border-collapse">
            <thead className="text-xs text-slate-400 uppercase bg-white/5 border-b border-white/10">
              <tr>
                <th className="px-6 py-4 font-medium">Name</th>
                <th className="px-6 py-4 font-medium">Email</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Date Added</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {subscribers.map((sub) => (
                <tr key={sub.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-4 font-medium text-white">{sub.name}</td>
                  <td className="px-6 py-4 text-slate-400">{sub.email}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                      sub.status === 'Active' ? 'bg-[#FF3D7F]/10 text-[#FF3D7F]' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {sub.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-500">{sub.date}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-1 text-slate-500 hover:text-white hover:bg-white/10 rounded">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
