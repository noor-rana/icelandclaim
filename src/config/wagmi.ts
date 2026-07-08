"use client";
import { http, createConfig } from "wagmi";
import { bsc } from "wagmi/chains";
import { metaMask } from "wagmi/connectors";

export const config = createConfig({
  chains: [bsc],
  transports: {
    [bsc.id]: http(),
  },
  connectors: [metaMask()],
});
