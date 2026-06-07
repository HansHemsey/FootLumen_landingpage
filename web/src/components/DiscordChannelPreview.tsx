import { motion } from "framer-motion";
import { Bell, Hash, LockKeyhole, MessageCircle } from "lucide-react";

const channels = [
  { name: "annonces", label: "Gratuit", icon: Bell, tone: "text-signal-blue" },
  { name: "communaute-foot", label: "Gratuit", icon: MessageCircle, tone: "text-pitch-700" },
  { name: "analyses-premium", label: "Abonnés", icon: LockKeyhole, tone: "text-signal-violet" },
  { name: "cdm-2026", label: "Premium", icon: Hash, tone: "text-signal-cyan" }
];

export default function DiscordChannelPreview() {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-950 p-4 text-white shadow-glow">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm font-black">Discord Soccer Pronos</span>
        <span className="rounded-lg bg-white/10 px-2 py-1 text-xs font-black text-cyan-100">preview</span>
      </div>
      <div className="space-y-2">
        {channels.map((channel, index) => (
          <motion.div
            key={channel.name}
            className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.07] px-3 py-3"
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
          >
            <span className="flex min-w-0 items-center gap-3 text-sm font-bold text-slate-100">
              <channel.icon className={`h-4 w-4 shrink-0 ${channel.tone}`} aria-hidden="true" />
              <span className="truncate">#{channel.name}</span>
            </span>
            <span className="ml-3 shrink-0 rounded-lg bg-white/10 px-2 py-1 text-xs font-black text-slate-200">{channel.label}</span>
          </motion.div>
        ))}
      </div>
      <p className="mt-4 text-xs leading-5 text-slate-400">Le gratuit reste communautaire. Les analyses sont séparées dans les accès premium.</p>
    </div>
  );
}
