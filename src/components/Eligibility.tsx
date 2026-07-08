"use client";
import { useAccount } from "wagmi";
import { motion } from "framer-motion";
import { CheckCircle2, XCircle, AlertCircle } from "lucide-react";
import { useEligibility } from "@/hooks/useEligibility";
import { formatBalance } from "@/lib/utils";
import { Enrollment } from "./Enrollment";

export function EligibilitySection() {
  const { isConnected, address } = useAccount();
  const { isEligible, bnbAmount, usdValue, isLoading } = useEligibility(address);

  if (!isConnected || !address) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05]"
    >
      <h3 className="text-lg font-semibold text-white mb-5">Eligibility Status</h3>

      {isLoading ? (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/[0.03]">
          <div className="w-5 h-5 rounded-full border-2 border-blue-400 border-t-transparent animate-spin" />
          <p className="text-sm text-white/50">Checking eligibility...</p>
        </div>
      ) : isEligible ? (
        <div>
          <div className="flex items-center gap-3 p-4 rounded-xl bg-green-500/5 border border-green-500/20 mb-4">
            <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-green-400">Eligible for Unlock Registration</p>
              <p className="text-xs text-white/40 mt-0.5">
                BNB Balance: {formatBalance(bnbAmount, 4)} BNB (~${formatBalance(usdValue, 2)})
              </p>
            </div>
          </div>
          <Enrollment address={address} />
        </div>
      ) : (
        <div>
          <div className="flex items-center gap-3 p-4 rounded-xl bg-red-500/5 border border-red-500/20 mb-4">
            <XCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-red-400">Not Eligible</p>
              <p className="text-xs text-white/40 mt-0.5">
                You need at least $10 worth of BNB in your wallet to register.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/[0.03]">
            <AlertCircle className="w-5 h-5 text-yellow-400 flex-shrink-0" />
            <p className="text-xs text-white/40">
              Current BNB: {formatBalance(bnbAmount, 4)} BNB (~${formatBalance(usdValue, 2)})
            </p>
          </div>
        </div>
      )}
    </motion.div>
  );
}
