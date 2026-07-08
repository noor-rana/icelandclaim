"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Clock, Lock } from "lucide-react";
import { getTimeRemaining } from "@/lib/utils";
import { REGISTRATION_END_DATE } from "@/lib/constants";

export function Countdown() {
  const [time, setTime] = useState({ total: 0, days: 5, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getTimeRemaining(REGISTRATION_END_DATE));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const isExpired = time.total <= 0;

  if (isExpired) {
    return (
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl bg-red-500/5 border border-red-500/20"
          >
            <div className="w-16 h-16 rounded-2xl bg-red-500/10 flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-red-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Registration Closed</h2>
            <p className="text-red-400/80">Token Unlock Enrollment Has Ended</p>
          </motion.div>
        </div>
      </section>
    );
  }

  const units = [
    { label: "Days", value: time.days },
    { label: "Hours", value: time.hours },
    { label: "Minutes", value: time.minutes },
    { label: "Seconds", value: time.seconds },
  ];

  return (
    <section className="py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-2 mb-8">
            <Clock className="w-5 h-5 text-blue-400" />
            <h2 className="text-xl font-semibold text-white">Registration Ends In</h2>
          </div>

          <div className="grid grid-cols-4 gap-4 max-w-lg mx-auto">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05]"
              >
                <p className="text-3xl sm:text-4xl font-bold text-white tabular-nums">
                  {String(unit.value).padStart(2, "0")}
                </p>
                <p className="text-xs text-white/40 mt-1">{unit.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
