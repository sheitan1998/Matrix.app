import React from "react";

export default function ChildPanel({ tone = "cream", className = "", children, ...props }) {
  const night = tone === "night";
  return (
    <section
      className={`rounded-3xl border p-4 shadow-[0_18px_45px_rgba(8,4,20,0.35)] sm:p-5 ${
        night
          ? "border-[#C4B5FD]/20 bg-[#1C1430]/85 text-[#F8F1E5]"
          : "border-[#F2B880]/30 bg-[#FFF6E6] text-[#3B2A4A]"
      } ${className}`}
      {...props}
    >
      {children}
    </section>
  );
}