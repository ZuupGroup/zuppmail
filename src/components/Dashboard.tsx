import { Users, MailOpen, Send, CheckCircle2, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export default function Dashboard() {
  const stats = [
    { label: 'Total Subscribers', value: '45,231', trend: '+12%', icon: <Users className="w-5 h-5 text-slate-400" /> },
    { label: 'Avg. Open Rate', value: '54.2%', trend: '+4.1%', icon: <MailOpen className="w-5 h-5 text-slate-400" /> },
    { label: 'Recent Deliverability', value: '99.8%', trend: '+0.2%', icon: <Send className="w-5 h-5 text-slate-400" /> },
  ];

  const recentBroadcasts = [
    { title: 'BharatTech Update', status: 'Sent', date: 'Oct 24, 2024', opens: '62%' },
    { title: 'Jio Institute Summer Research Internship Mails', status: 'Draft', date: '-', opens: '-' },
    { title: 'System Architecture Deep Dive', status: 'Sent', date: 'Oct 17, 2024', opens: '58%' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Overview</h1>
        <p className="text-slate-400">Your newsletter performance at a glance.</p>
      </div>

      {/* Top Row Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm">
            <div className="flex items-center justify-between mb-4">
              {stat.icon}
              <span className="text-xs font-semibold text-[#FF3D7F] bg-[#FF3D7F]/10 px-2.5 py-1 rounded-full drop-shadow-[0_0_8px_rgba(255,61,127,0.5)]">
                {stat.trend}
              </span>
            </div>
            <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
            <div className="text-sm text-slate-400">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Recent Broadcasts */}
      <div>
        <h2 className="text-xl font-bold text-white mb-4">Recent Broadcasts</h2>
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm overflow-hidden">
          <div className="divide-y divide-white/10">
            {recentBroadcasts.map((broadcast, idx) => (
              <div key={idx} className="flex items-center justify-between p-5 hover:bg-white/[0.02] transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${broadcast.status === 'Sent' ? 'border-[#FF3D7F]/30 bg-[#FF3D7F]/10' : 'border-slate-700 bg-slate-800'}`}>
                    {broadcast.status === 'Sent' ? <CheckCircle2 className={`w-5 h-5 ${broadcast.status === 'Sent' ? 'text-[#FF3D7F]' : 'text-slate-400'}`} /> : <Clock className="w-5 h-5 text-slate-400" />}
                  </div>
                  <div>
                    <h3 className="font-medium text-white mb-1">{broadcast.title}</h3>
                    <div className="flex items-center gap-3 text-xs text-slate-400">
                      <span>{broadcast.date}</span>
                      {broadcast.status === 'Sent' && (
                        <>
                          <span className="w-1 h-1 rounded-full bg-slate-600"></span>
                          <span>{broadcast.opens} opens</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <div>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${
                    broadcast.status === 'Sent' ? 'bg-white/5 border-white/10 text-slate-300' : 'bg-slate-800 border-slate-700 text-slate-400'
                  }`}>
                    {broadcast.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
