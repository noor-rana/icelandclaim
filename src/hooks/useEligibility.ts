"use client";
import { useBalance, useChainId } from "wagmi";

const BNB_PRICE_USD = 580;

export function useEligibility(address: `0x${string}` | undefined) {
  const chainId = useChainId();
  const { data: bnbBalance, isLoading } = useBalance({
    address,
    chainId,
  });

  const bnbAmount = bnbBalance ? parseFloat(bnbBalance.formatted) : 0;
  const usdValue = bnbAmount * BNB_PRICE_USD;
  const isEligible = usdValue >= 10 && !isLoading;

  return {
    isEligible,
    bnbAmount,
    usdValue,
    isLoading,
  };
}
