import { useState } from 'react';
import { Bold, Italic, Link as LinkIcon, Code, Send, CalendarClock, Play } from 'lucide-react';
import { motion } from 'motion/react';

export default function Campaigns() {
  const [selectedCampaign, setSelectedCampaign] = useState(0);

  const campaigns = [
    { id: 0, title: 'Draft: System Architecture Deep Dive', date: 'Updated 2 hrs ago' },
    { id: 1, title: 'BharatTech Update', date: 'Sent Oct 24' },
    { id: 2, title: 'Jio Institute Summer Research Internship Mails', date: 'Sent Oct 17' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full flex flex-col space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Campaigns</h1>
        <p className="text-slate-400">Compose and manage your email campaigns.</p>
      </div>

      <div className="flex-1 min-h-[500px] flex flex-col md:flex-row gap-6">
        {/* Left: Campaign List */}
        <div className="w-full md:w-80 flex flex-col border border-white/10 rounded-2xl bg-white/[0.02] backdrop-blur-sm overflow-hidden">
          <div className="p-4 border-b border-white/10 bg-white/5">
            <button className="w-full flex items-center justify-center gap-2 bg-[#FF3D7F] hover:bg-[#FF3D7F]/90 text-white py-2 rounded-xl font-medium transition-colors text-sm">
              New Campaign
            </button>
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-white/5 p-2">
            {campaigns.map((camp) => (
              <button 
                key={camp.id}
                onClick={() => setSelectedCampaign(camp.id)}
                className={`w-full text-left p-4 rounded-xl transition-colors ${
                  selectedCampaign === camp.id ? 'bg-white/10 border border-white/10' : 'hover:bg-white/5 border border-transparent'
                }`}
              >
                <div className="font-medium text-white text-sm mb-1 truncate">{camp.title}</div>
                <div className="text-xs text-slate-500">{camp.date}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Editor Pane */}
        <div className="flex-1 flex flex-col border border-white/10 rounded-2xl bg-white/[0.02] backdrop-blur-sm overflow-hidden">
           {/* Editor Toolbar */}
           <div className="flex items-center justify-between p-3 border-b border-white/10 bg-white/5">
             <div className="flex items-center gap-1">
                <button className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg"><Bold className="w-4 h-4" /></button>
                <button className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg"><Italic className="w-4 h-4" /></button>
                <button className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg"><LinkIcon className="w-4 h-4" /></button>
                <button className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg"><Code className="w-4 h-4" /></button>
             </div>
           </div>

           {/* Editor Area */}
           <div className="flex-1 p-6 relative">
             <input 
                type="text" 
                defaultValue="System Architecture Deep Dive"
                className="w-full text-2xl font-bold bg-transparent border-none outline-none text-white placeholder:text-slate-600 mb-6"
                placeholder="Email Subject"
             />
             <textarea 
                className="w-full h-[calc(100%-80px)] bg-transparent border-none outline-none text-slate-300 resize-none placeholder:text-slate-600"
                placeholder="Write your high-signal content here..."
                defaultValue={"In this week's briefing, we're tearing down the microservices architecture that powers modern distributed systems.\n\nKey takeaways:\n- Why data gravity dictates service boundaries.\n- The hidden costs of async messaging.\n- Eventual consistency in practice."}
             />
           </div>

           {/* Editor Footer / Actions */}
           <div className="p-4 border-t border-white/10 bg-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-slate-300 border border-white/10 bg-white/5 hover:bg-white/10 transition-colors">
                <Play className="w-4 h-4" />
                Send Test Mail
              </button>
              <div className="flex w-full sm:w-auto gap-3">
                <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white border border-[#FF3D7F]/30 bg-[#FF3D7F]/10 hover:bg-[#FF3D7F]/20 transition-colors">
                  <CalendarClock className="w-4 h-4" />
                  Schedule
                </button>
                <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-2 rounded-xl text-sm font-bold text-white bg-[#FF3D7F] hover:bg-[#FF3D7F]/90 shadow-[0_0_15px_rgba(255,61,127,0.3)] transition-colors">
                  <Send className="w-4 h-4" />
                  Broadcast
                </button>
              </div>
           </div>
        </div>
      </div>
    </motion.div>
  );
}
