"use client";
import { motion } from "framer-motion";
import { Shield, Globe, Cpu, Users, Eye, TrendingUp, Brain, Building2 } from "lucide-react";

const features = [
  { icon: Globe, title: "Cross-Chain Future", description: "Building interoperability across major blockchain networks for seamless asset transfer and universal accessibility." },
  { icon: Brain, title: "AI Integration", description: "Leveraging artificial intelligence for enhanced security, predictive analytics, and intelligent ecosystem automation." },
  { icon: TrendingUp, title: "Staking Ecosystem", description: "Earn rewards by participating in network security through our advanced staking mechanisms." },
  { icon: Building2, title: "Future Governance", description: "Community-driven DAO governance enabling token holders to shape the future of the protocol." },
  { icon: Shield, title: "Security", description: "Military-grade smart contract security with regular audits and transparent verification processes." },
  { icon: Eye, title: "Transparency", description: "All contract interactions are publicly verifiable on-chain with real-time data availability." },
  { icon: Cpu, title: "Innovation", description: "Continuous research and development of cutting-edge blockchain solutions and DeFi primitives." },
  { icon: Users, title: "Community", description: "A vibrant, global community of token holders, developers, and enthusiasts driving ecosystem growth." },
];

export function About() {
  return (
    <section id="about" className="relative py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            About{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Iceland Project
            </span>
          </h2>
          <p className="text-lg text-white/40 max-w-3xl mx-auto leading-relaxed">
            Iceland Project is a next-generation blockchain ecosystem built on BNB Smart Chain,
            designed to redefine digital asset ownership through innovation, security, and
            community-driven governance. Our mission is to create a decentralized platform
            that bridges traditional finance with the future of Web3.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] hover:border-blue-500/20 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
                <feature.icon className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-white/40 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 p-8 rounded-3xl bg-gradient-to-br from-blue-500/5 to-cyan-500/5 border border-blue-500/10"
        >
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-3xl font-bold text-white">100M</p>
              <p className="text-sm text-white/40 mt-1">Total Supply</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">BSC</p>
              <p className="text-sm text-white/40 mt-1">Blockchain Network</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">Global</p>
              <p className="text-sm text-white/40 mt-1">Community Reach</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
