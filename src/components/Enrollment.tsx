"use client";
/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, CheckCircle2, Lock, Clock } from "lucide-react";
import { generateRegistrationId, formatTimestamp } from "@/lib/utils";
import { REGISTRATION_END_DATE } from "@/lib/constants";
import toast from "react-hot-toast";

interface Registration {
  address: string;
  registrationId: string;
  timestamp: string;
}

interface EnrollmentProps {
  address: `0x${string}`;
}

export function Enrollment({ address }: EnrollmentProps) {
  const [showConfirm, setShowConfirm] = useState(false);
  const [registration, setRegistration] = useState<Registration | null>(null);
  const [isRegistering, setIsRegistering] = useState(false);
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    setIsExpired(Date.now() >= REGISTRATION_END_DATE.getTime());
  }, []);
  useEffect(() => {
    const stored = localStorage.getItem(`ice_registration_${address}`);
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as Registration;
        setRegistration(parsed);
      } catch {}
    }
  }, [address]);

  const handleEnroll = () => {
    setIsRegistering(true);
    const id = generateRegistrationId();
    const reg: Registration = {
      address,
      registrationId: id,
      timestamp: formatTimestamp(),
    };
    localStorage.setItem(`ice_registration_${address}`, JSON.stringify(reg));
    setRegistration(reg);
    setShowConfirm(false);
    setIsRegistering(false);
    toast.success("Registration successful!");
  };

  if (isExpired) {
    return (
      <div className="flex items-center gap-3 p-4 rounded-xl bg-red-500/5 border border-red-500/20">
        <Lock className="w-5 h-5 text-red-400 flex-shrink-0" />
        <div>
          <p className="text-sm font-medium text-red-400">Registration Closed</p>
          <p className="text-xs text-white/40 mt-0.5">Token Unlock Enrollment Has Ended</p>
        </div>
      </div>
    );
  }

  if (registration) {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-3 p-4 rounded-xl bg-green-500/5 border border-green-500/20">
          <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-green-400">Registration Successful</p>
            <p className="text-xs text-white/40 mt-0.5">Wallet Registered</p>
          </div>
        </div>
        <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.03] space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-white/40">Registration ID</span>
            <span className="text-white font-mono">{registration.registrationId}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-white/40">Timestamp</span>
            <span className="text-white">{registration.timestamp}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <motion.button
        onClick={() => setShowConfirm(true)}
        className="w-full px-6 py-3.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl text-white font-semibold text-sm shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300"
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        Enroll for Token Unlock
      </motion.button>

      <AnimatePresence>
        {showConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowConfirm(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md p-6 rounded-2xl bg-[#0D1225] border border-white/[0.08] shadow-2xl"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white text-center mb-2">
                Confirm Registration
              </h3>
              <p className="text-sm text-white/40 text-center mb-6">
                You are about to enroll in the ICE Token Unlock Program. This action will be recorded locally.
              </p>

              <div className="flex items-center gap-2 p-3 rounded-xl bg-yellow-500/5 border border-yellow-500/20 mb-6">
                <Clock className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                <p className="text-xs text-yellow-400/80">Registration is free. No gas fees required.</p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowConfirm(false)}
                  className="flex-1 px-4 py-3 rounded-xl border border-white/[0.08] text-white/60 text-sm font-medium hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleEnroll}
                  disabled={isRegistering}
                  className="flex-1 px-4 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm font-medium shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all disabled:opacity-50"
                >
                  {isRegistering ? "Processing..." : "Confirm Enrollment"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
