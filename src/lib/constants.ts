export const ICE_TOKEN_ADDRESS = "0xeEff3F2E147A56C3aD752B0901E2eEd56C561977";
export const ICE_TOKEN_DECIMALS = 18;

export const REGISTRATION_END_DATE = new Date("2026-07-13T23:59:59Z");

export const BNB_PRICE_THRESHOLD_USD = 10;

export const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Tokenomics", href: "#tokenomics" },
  { label: "FAQ", href: "#faq" },
];

export const ROADMAP_PHASES = [
  {
    phase: "Phase 1",
    title: "Foundation",
    status: "Completed",
    items: [
      { title: "Project Research", description: "Extensive market research and feasibility analysis of blockchain-based token ecosystem for the Iceland Project." },
      { title: "Token Development", description: "Development and deployment of the ICE token smart contract on BNB Smart Chain with comprehensive security considerations." },
      { title: "Community Formation", description: "Establishment of initial community channels and early supporter network across multiple social platforms." },
      { title: "Smart Contract Deployment", description: "Successful deployment of ICE token contract with verified source code and renounced ownership." },
      { title: "Security Review", description: "Internal security audit of smart contract code and infrastructure to ensure maximum protection for holders." },
      { title: "Website Launch", description: "Launch of the official Iceland Project portal with real-time blockchain data and token information." },
    ],
  },
  {
    phase: "Phase 2",
    title: "Growth",
    status: "In Progress",
    items: [
      { title: "Community Growth", description: "Expanding the Iceland Project community through strategic campaigns, educational content, and global outreach initiatives." },
      { title: "Marketing", description: "Multi-channel marketing strategy including influencer partnerships, content marketing, and targeted advertising." },
      { title: "Partnerships", description: "Establishing strategic partnerships with DeFi platforms, liquidity providers, and blockchain infrastructure projects." },
      { title: "DEX Launch", description: "Initial liquidity provision and trading activation on decentralized exchanges within the BNB Smart Chain ecosystem." },
      { title: "Token Unlock Registration", description: "Opening the official registration portal for ICE token unlock program with eligibility verification." },
    ],
  },
  {
    phase: "Phase 3",
    title: "Expansion",
    status: "Upcoming",
    items: [
      { title: "Token Listing", description: "Listing on centralized exchanges to increase accessibility and trading volume. Status and timeline to be announced." },
      { title: "Liquidity Expansion", description: "Deepening liquidity pools across multiple DEXs to ensure stable trading conditions and reduced slippage." },
      { title: "Global Marketing", description: "Large-scale global marketing campaigns targeting crypto enthusiasts, investors, and blockchain communities worldwide." },
      { title: "Staking Platform", description: "Launch of the ICE staking platform allowing holders to earn rewards by participating in network security." },
      { title: "NFT Integration", description: "Integration of NFT capabilities including digital collectibles and token-gated experiences for the community." },
      { title: "DAO Governance", description: "Implementation of decentralized governance allowing ICE holders to vote on key protocol decisions." },
    ],
  },
  {
    phase: "Phase 4",
    title: "Ecosystem",
    status: "Upcoming",
    items: [
      { title: "Cross-chain Expansion", description: "Expanding ICE token presence across multiple blockchain networks through bridge technology and cross-chain interoperability." },
      { title: "Mobile Wallet", description: "Development of a dedicated mobile wallet application with full ICE token support and staking capabilities." },
      { title: "Developer SDK", description: "Releasing a comprehensive software development kit for developers to build applications within the Iceland ecosystem." },
      { title: "Enterprise Partnerships", description: "Collaboration with enterprise-level organizations for real-world blockchain adoption and integration." },
      { title: "Large Ecosystem Growth", description: "Scaling the entire ecosystem with a focus on sustainability, user acquisition, and long-term value creation." },
    ],
  },
];

export const FAQ_ITEMS = [
  {
    question: "What is ICE?",
    answer: "ICE is the native utility token of the Iceland Project, built on the BNB Smart Chain. It powers a comprehensive blockchain ecosystem focused on innovation, security, and community governance. ICE enables staking, NFT integration, cross-chain functionality, and future DAO participation."
  },
  {
    question: "How do I qualify for the unlock registration?",
    answer: "To qualify for the ICE Token Unlock Program, your wallet must hold at least $10 USD worth of BNB. This ensures participants have a genuine interest in the ecosystem. Simply connect your MetaMask wallet to check your eligibility status automatically."
  },
  {
    question: "Why is registration required?",
    answer: "Registration is required to ensure a fair and organized token unlock distribution. It allows us to verify wallet eligibility, prevent duplicate claims, and maintain transparency throughout the process. All registration data is stored securely and locally."
  },
  {
    question: "When is the official token listing?",
    answer: "The official listing date is currently TBD (To Be Determined). We are actively working with exchange partners and will announce the listing through our official channels. Stay tuned to our social media for the latest updates."
  },
  {
    question: "Is registration free?",
    answer: "Yes, registration for the ICE Token Unlock Program is completely free. There are no fees associated with enrolling. You only need to ensure your wallet meets the minimum BNB balance requirement to be eligible."
  },
  {
    question: "How long does the verification process take?",
    answer: "Verification is instantaneous. Once you connect your wallet and meet the eligibility requirements, you can enroll immediately. The entire process takes less than a minute from wallet connection to successful registration."
  },
  {
    question: "What makes Iceland Project unique?",
    answer: "Iceland Project combines cutting-edge blockchain technology with a vision for cross-chain interoperability, AI integration, and community-driven governance. Our focus on security, transparency, and real-world utility sets us apart in the decentralized ecosystem."
  },
  {
    question: "Can I register multiple wallets?",
    answer: "Each unique wallet address must meet the eligibility requirements independently. There are no restrictions on registering multiple wallets as long as each one holds the minimum required BNB balance."
  },
];

export const TOKENOMICS = [
  { label: "Total Supply", value: "100,000,000 ICE", percentage: 100, color: "#60A5FA" },
  { label: "Community Allocation", value: "40,000,000 ICE", percentage: 40, color: "#34D399" },
  { label: "Liquidity", value: "20,000,000 ICE", percentage: 20, color: "#F472B6" },
  { label: "Marketing", value: "12,000,000 ICE", percentage: 12, color: "#FBBF24" },
  { label: "Development", value: "10,000,000 ICE", percentage: 10, color: "#A78BFA" },
  { label: "Treasury", value: "8,000,000 ICE", percentage: 8, color: "#FB923C" },
  { label: "Ecosystem", value: "6,000,000 ICE", percentage: 6, color: "#38BDF8" },
  { label: "Burn Reserve", value: "4,000,000 ICE", percentage: 4, color: "#F87171" },
];
