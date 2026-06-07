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
    <div className="dark-data-panel signal-line rounded-lg p-4 text-white">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm font-black">Discord FootLumen</span>
        <span className="rounded-lg bg-cyan-300 px-2 py-1 text-xs font-black text-slate-950">centre de diffusion</span>
      </div>
      <div className="space-y-2">
        {channels.map((channel, index) => (
          <motion.div
            key={channel.name}
            className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.07] px-3 py-3 transition hover:border-cyan-200/35 hover:bg-white/[0.10]"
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
      <p className="mt-4 rounded-lg border border-white/10 bg-white/[0.06] p-3 text-xs font-bold leading-5 text-slate-300">
        Le gratuit reste communautaire. Les analyses sont séparées dans les accès premium.
      </p>
    </div>
  );
}
