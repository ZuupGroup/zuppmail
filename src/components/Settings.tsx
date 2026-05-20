import { motion } from 'motion/react';
import { ShieldCheck, Server, AlertCircle } from 'lucide-react';

export default function Settings() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Settings</h1>
        <p className="text-slate-400">Configure your infrastructure and integrations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* DNS Status Card */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#FF3D7F]" />
            DNS Configuration
          </h2>
          <div className="border border-white/10 rounded-2xl bg-white/[0.02] backdrop-blur-sm p-6 space-y-6">
            
            <div className="flex items-center justify-between">
              <div>
                <div className="text-white font-medium text-sm">SPF Record</div>
                <div className="text-xs text-slate-500 mt-1">v=spf1 include:_spf.example.com ~all</div>
              </div>
              <div className="flex items-center gap-1 text-[#00E676] bg-[#00E676]/10 px-2.5 py-1 rounded-full text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                Valid
              </div>
            </div>

            <div className="h-px w-full bg-white/5"></div>

            <div className="flex items-center justify-between">
              <div>
                <div className="text-white font-medium text-sm">DKIM Record</div>
                <div className="text-xs text-slate-500 mt-1">api._domainkey.zuup.dev</div>
              </div>
              <div className="flex items-center gap-1 text-[#00E676] bg-[#00E676]/10 px-2.5 py-1 rounded-full text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                Valid
              </div>
            </div>

            <div className="h-px w-full bg-white/5"></div>

            <div className="flex items-center justify-between">
              <div>
                <div className="text-white font-medium text-sm">DMARC Record</div>
                <div className="text-xs text-slate-500 mt-1">_dmarc.zuup.dev</div>
              </div>
              <div className="flex items-center gap-1 text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-full text-xs font-semibold">
                <AlertCircle className="w-3.5 h-3.5" />
                Monitor
              </div>
            </div>

          </div>
        </div>

        {/* API Credentials Card */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <Server className="w-5 h-5 text-[#FF3D7F]" />
            API & Infrastructure
          </h2>
          <div className="border border-white/10 rounded-2xl bg-white/[0.02] backdrop-blur-sm p-6 space-y-4">
            
            <div className="space-y-2">
              <label className="block text-xs font-medium text-slate-300">SMTP Host</label>
              <input 
                type="text" 
                defaultValue="smtp.eu.mailgun.org"
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-white/30 transition-colors"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
               <div className="space-y-2">
                <label className="block text-xs font-medium text-slate-300">SMTP User</label>
                <input 
                  type="text" 
                  defaultValue="postmaster@zuup.dev"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-white/30 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-medium text-slate-300">SMTP Password</label>
                <input 
                  type="password" 
                  defaultValue="••••••••••••••••"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-white/30 transition-colors"
                />
              </div>
            </div>

            <div className="h-px w-full bg-white/5 my-2"></div>

             <div className="space-y-2">
              <label className="block text-xs font-medium text-slate-300">Listmonk API Endpoint</label>
              <input 
                type="text" 
                defaultValue="https://listmonk.zuup.dev/api"
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-white/30 transition-colors"
              />
            </div>
            
             <div className="space-y-2">
              <label className="block text-xs font-medium text-slate-300">Webhook URL</label>
              <input 
                type="text" 
                defaultValue="https://api.zuup.dev/webhooks/mail-events"
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-white/30 transition-colors"
              />
            </div>

            <div className="pt-2">
               <button className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-sm font-medium transition-colors border border-white/5 w-full">
                 Save Integration Settings
               </button>
            </div>

          </div>
        </div>
      </div>
    </motion.div>
  );
}
