"use client";
import { useReadContract, useBalance, useChainId } from "wagmi";
import { formatUnits } from "viem";
import { ICE_TOKEN_ADDRESS } from "@/lib/constants";

const erc20Abi = [
  {
    type: "function",
    name: "balanceOf",
    stateMutability: "view",
    inputs: [{ type: "address", name: "account" }],
    outputs: [{ type: "uint256" }],
  },
  {
    type: "function",
    name: "decimals",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "uint8" }],
  },
  {
    type: "function",
    name: "symbol",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "string" }],
  },
  {
    type: "function",
    name: "totalSupply",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "uint256" }],
  },
  {
    type: "function",
    name: "name",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "string" }],
  },
] as const;

export function useICEBalance(address: `0x${string}` | undefined) {
  const chainId = useChainId();
  return useReadContract({
    address: ICE_TOKEN_ADDRESS as `0x${string}`,
    abi: erc20Abi,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    chainId,
  });
}

export function useICEDecimals() {
  const chainId = useChainId();
  return useReadContract({
    address: ICE_TOKEN_ADDRESS as `0x${string}`,
    abi: erc20Abi,
    functionName: "decimals",
    chainId,
  });
}

export function useICEInfo() {
  const chainId = useChainId();
  const name = useReadContract({
    address: ICE_TOKEN_ADDRESS as `0x${string}`,
    abi: erc20Abi,
    functionName: "name",
    chainId,
  });
  const symbol = useReadContract({
    address: ICE_TOKEN_ADDRESS as `0x${string}`,
    abi: erc20Abi,
    functionName: "symbol",
    chainId,
  });
  const totalSupply = useReadContract({
    address: ICE_TOKEN_ADDRESS as `0x${string}`,
    abi: erc20Abi,
    functionName: "totalSupply",
    chainId,
  });
  const decimals = useICEDecimals();

  return {
    name: name.data as string | undefined,
    symbol: symbol.data as string | undefined,
    totalSupply: totalSupply.data ? formatUnits(totalSupply.data as bigint, (decimals.data as number) ?? 18) : undefined,
    isLoading: name.isLoading || symbol.isLoading || totalSupply.isLoading,
  };
}

export function useBNBBalance(address: `0x${string}` | undefined) {
  const chainId = useChainId();
  return useBalance({
    address,
    chainId,
  });
}
