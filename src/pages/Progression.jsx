import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Zap } from "lucide-react";
import { useProgression } from "@/context/ProgressionContext";
import ProgressionPanel from "@/components/progression/ProgressionPanel";
import TrixWalletBar from "@/components/TrixWalletBar";

export default function Progression() {
  const nav = useNavigate();
  const progression = useProgression();

  if (!progression || !progression.progress) {
    return (
      <div className="min-h-screen flex items-center justify-center vip-page" style={{ background: "#0a0a0c" }}>
        <div className="w-9 h-9 border-4 border-white/10 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  const { prestigeInfo } = progression;

  return (
    <div className="min-h-screen relative vip-page" style={{ background: "#0a0a0c" }}>
      <div className="relative z-10 max-w-5xl mx-auto px-4 py-4 pb-20">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => nav(-1)} className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "rgba(255,255,255,0.04)" }}>
            <ArrowLeft className="w-4 h-4 text-white/60" />
          </button>
          <div className="flex-1">
            <h1 className="text-lg font-black text-white flex items-center gap-2">
              <Zap className="w-5 h-5" style={{ color: "#ff9f1c" }} />
              Progression
              {prestigeInfo && <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: `${prestigeInfo.color}20`, color: prestigeInfo.color }}>{prestigeInfo.name}</span>}
            </h1>
          </div>
          <TrixWalletBar />
        </div>

        <ProgressionPanel />
      </div>
    </div>
  );
}