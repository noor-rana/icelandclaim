"use client";
import { motion } from "framer-motion";
import { TOKENOMICS } from "@/lib/constants";

export function Tokenomics() {
  return (
    <section id="tokenomics" className="relative py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">Tokenomics</h2>
          <p className="text-lg text-white/40 max-w-2xl mx-auto">
            Transparent and sustainable token distribution designed for long-term ecosystem growth.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20">
              <p className="text-sm text-blue-400 font-medium">Total Supply</p>
              <p className="text-3xl font-bold text-white mt-1">{TOKENOMICS[0].value}</p>
            </div>

            {TOKENOMICS.slice(1).map((item) => (
              <div
                key={item.label}
                className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.05]"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm font-medium text-white">{item.label}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-white">{item.value}</p>
                    <p className="text-xs text-white/40">{item.percentage}%</p>
                  </div>
                </div>
                <div className="w-full h-2 rounded-full bg-white/[0.05] overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: item.color }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  />
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="sticky top-24 p-8 rounded-3xl bg-gradient-to-br from-blue-500/5 to-cyan-500/5 border border-blue-500/10 backdrop-blur-sm">
              <h3 className="text-xl font-bold text-white mb-6">Distribution Overview</h3>
              <div className="relative w-64 h-64 mx-auto mb-8">
                <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                  {TOKENOMICS.slice(1).reduce((acc, item) => {
                    const offset = acc.offset;
                    const percentage = item.percentage;
                    const circumference = 2 * Math.PI * 15;
                    const length = (percentage / 100) * circumference;
                    acc.elements.push(
                      <circle
                        key={item.label}
                        cx="18"
                        cy="18"
                        r="15"
                        fill="none"
                        stroke={item.color}
                        strokeWidth="2.5"
                        strokeDasharray={`${length} ${circumference - length}`}
                        strokeDashoffset={-offset}
                        strokeLinecap="round"
                      />
                    );
                    acc.offset += length;
                    return acc;
                  }, { offset: 0, elements: [] as React.ReactNode[] }).elements}
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">100%</p>
                    <p className="text-xs text-white/40">Total</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {TOKENOMICS.slice(1).map((item) => (
                  <div key={item.label} className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-white truncate">{item.label}</p>
                      <p className="text-[10px] text-white/40">{item.percentage}%</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05]"
        >
          <p className="text-sm text-white/50">
            <span className="text-white font-medium">Treasury Wallet:</span>{" "}
            0xeEff3F2E147A56C3aD752B0901E2eEd56C561977
          </p>
        </motion.div>
      </div>
    </section>
  );
}
