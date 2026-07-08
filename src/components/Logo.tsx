export function Logo({ size = "sm" }: { size?: "sm" | "lg" }) {
  const textSize = size === "lg" ? "text-2xl" : "text-lg";
  const iconSize = size === "lg" ? "w-10 h-10" : "w-8 h-8";
  return (
    <div className="flex items-center gap-2.5">
      <div className={`${iconSize} rounded-xl bg-gradient-to-br from-blue-400 to-cyan-300 p-1.5 flex items-center justify-center shadow-lg shadow-blue-500/20`}>
        <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
          <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="#0A0F1E" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M2 17L12 22L22 17" stroke="#0A0F1E" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M2 12L12 17L22 12" stroke="#0A0F1E" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      </div>
      <div>
        <p className={`${textSize} font-bold text-white leading-tight tracking-tight`}>
          Iceland <span className="text-blue-400">Project</span>
        </p>
        <p className="text-[10px] text-white/40 font-medium tracking-widest uppercase">$ICE</p>
      </div>
    </div>
  );
}
