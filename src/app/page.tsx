"use client";
import { useAccount } from "wagmi";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Roadmap } from "@/components/Roadmap";
import { Tokenomics } from "@/components/Tokenomics";
import { WalletStatus } from "@/components/WalletStatus";
import { EligibilitySection } from "@/components/Eligibility";
import { Countdown } from "@/components/Countdown";
import { ListingInfo } from "@/components/ListingInfo";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";

export default function Home() {
  const { isConnected } = useAccount();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />

        <section id="wallet-section" className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Wallet & Registration
              </h2>
              <p className="text-white/40">
                {isConnected
                  ? "Your wallet is connected. Check your eligibility below."
                  : "Connect your MetaMask wallet to begin the registration process."}
              </p>
            </div>
            <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <WalletStatus />
              <EligibilitySection />
            </div>
          </div>
        </section>

        <Countdown />
        <ListingInfo />
        <Roadmap />
        <Tokenomics />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
