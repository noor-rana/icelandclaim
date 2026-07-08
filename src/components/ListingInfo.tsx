"use client";
import { motion } from "framer-motion";
import { TrendingUp, Info } from "lucide-react";

export function ListingInfo() {
  return (
    <section className="py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-8 rounded-3xl bg-gradient-to-br from-blue-500/5 to-cyan-500/5 border border-blue-500/10 backdrop-blur-sm"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Listing Information</h2>
              <p className="text-sm text-white/40">Token Exchange Availability</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]">
              <p className="text-xs text-white/40 mb-1">Status</p>
              <p className="text-sm font-semibold text-yellow-400">Pending</p>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]">
              <p className="text-xs text-white/40 mb-1">Listing Date</p>
              <p className="text-sm font-semibold text-white">TBD</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/[0.03]">
            <Info className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-white/40 leading-relaxed">
              The official listing announcement will be published through our official channels.
              Stay tuned for updates on exchange partnerships and trading launch dates.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
