"use client";
import { useAccount, useBalance, useChainId } from "wagmi";
import { motion } from "framer-motion";
import { Wallet, Network, Coins, Fuel, CheckCircle2, XCircle } from "lucide-react";
import { shortenAddress, formatBalance } from "@/lib/utils";

export function WalletStatus() {
  const { isConnected, connector, address } = useAccount();
  const currentChainId = useChainId();

  const { data: bnbBalance } = useBalance({
    address,
    chainId: currentChainId,
  });

  if (!isConnected || !address) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05]"
    >
      <h3 className="text-lg font-semibold text-white mb-5">Wallet Status</h3>
      <div className="space-y-3">
        <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/[0.03]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-blue-500/10 flex items-center justify-center">
              <Wallet className="w-4 h-4 text-blue-400" />
            </div>
            <div>
              <p className="text-xs text-white/40">Wallet Address</p>
              <p className="text-sm font-medium text-white">{shortenAddress(address)}</p>
            </div>
          </div>
          <span className="flex items-center gap-1.5 text-xs text-green-400">
            <CheckCircle2 className="w-3 h-3" />
            Connected
          </span>
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/[0.03]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-purple-500/10 flex items-center justify-center">
              <Network className="w-4 h-4 text-purple-400" />
            </div>
            <div>
              <p className="text-xs text-white/40">Network</p>
              <p className="text-sm font-medium text-white">
                BNB Smart Chain
              </p>
            </div>
          </div>
          {currentChainId === 56 ? (
            <span className="flex items-center gap-1.5 text-xs text-green-400">
              <CheckCircle2 className="w-3 h-3" />
              Correct
            </span>
          ) : (
            <span className="flex items-center gap-1.5 text-xs text-red-400">
              <XCircle className="w-3 h-3" />
              Switch to BSC
            </span>
          )}
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/[0.03]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-yellow-500/10 flex items-center justify-center">
              <Fuel className="w-4 h-4 text-yellow-400" />
            </div>
            <div>
              <p className="text-xs text-white/40">BNB Balance</p>
              <p className="text-sm font-medium text-white">
                {bnbBalance ? formatBalance(bnbBalance.formatted, 4) : "0.0000"} BNB
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/[0.03]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-cyan-500/10 flex items-center justify-center">
              <Coins className="w-4 h-4 text-cyan-400" />
            </div>
            <div>
              <p className="text-xs text-white/40">Wallet Provider</p>
              <p className="text-sm font-medium text-white">
                {connector?.name || "Unknown"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
