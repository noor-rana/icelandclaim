"use client";
import { motion } from "framer-motion";
import { ROADMAP_PHASES } from "@/lib/constants";
import { CheckCircle2, Clock, HelpCircle } from "lucide-react";

const statusIcon = (status: string) => {
  switch (status) {
    case "Completed": return <CheckCircle2 className="w-4 h-4 text-green-400" />;
    case "In Progress": return <Clock className="w-4 h-4 text-yellow-400" />;
    default: return <HelpCircle className="w-4 h-4 text-white/30" />;
  }
};

const statusColor = (status: string) => {
  switch (status) {
    case "Completed": return "text-green-400 border-green-500/20 bg-green-500/10";
    case "In Progress": return "text-yellow-400 border-yellow-500/20 bg-yellow-500/10";
    default: return "text-white/30 border-white/[0.05] bg-white/[0.02]";
  }
};

export function Roadmap() {
  return (
    <section id="roadmap" className="relative py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">Roadmap</h2>
          <p className="text-lg text-white/40 max-w-2xl mx-auto">
            Our strategic roadmap outlines the key milestones and developments for the Iceland Project ecosystem.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {ROADMAP_PHASES.map((phase, index) => (
            <motion.div
              key={phase.phase}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-blue-500/20 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-xs font-medium text-blue-400 uppercase tracking-wider">{phase.phase}</p>
                  <h3 className="text-xl font-bold text-white mt-1">{phase.title}</h3>
                </div>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border ${statusColor(phase.status)}`}>
                  {statusIcon(phase.status)}
                  {phase.status}
                </span>
              </div>

              <div className="space-y-4">
                {phase.items.map((item) => (
                  <div key={item.title} className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.03]">
                    <h4 className="text-sm font-semibold text-white mb-1.5">{item.title}</h4>
                    <p className="text-xs text-white/40 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
