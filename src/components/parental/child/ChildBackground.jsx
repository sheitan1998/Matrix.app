import React from "react";

const STARS = [
  { top: "8%", left: "6%", size: 3, opacity: 0.5, delay: "0s" },
  { top: "14%", left: "22%", size: 2, opacity: 0.4, delay: "1.2s" },
  { top: "7%", left: "38%", size: 3, opacity: 0.6, delay: "0.6s" },
  { top: "18%", left: "54%", size: 2, opacity: 0.45, delay: "2s" },
  { top: "10%", left: "68%", size: 4, opacity: 0.55, delay: "1.6s" },
  { top: "20%", left: "82%", size: 2, opacity: 0.4, delay: "0.3s" },
  { top: "28%", left: "92%", size: 3, opacity: 0.5, delay: "2.4s" },
  { top: "32%", left: "12%", size: 2, opacity: 0.35, delay: "1.8s" },
  { top: "40%", left: "4%", size: 3, opacity: 0.4, delay: "0.9s" },
  { top: "46%", left: "28%", size: 2, opacity: 0.3, delay: "2.8s" },
  { top: "36%", left: "74%", size: 2, opacity: 0.4, delay: "1.1s" },
  { top: "52%", left: "88%", size: 3, opacity: 0.35, delay: "0.4s" },
  { top: "60%", left: "16%", size: 2, opacity: 0.3, delay: "2.2s" },
  { top: "66%", left: "44%", size: 2, opacity: 0.3, delay: "1.4s" },
  { top: "58%", left: "62%", size: 3, opacity: 0.4, delay: "0.8s" },
];

export default function ChildBackground({ variant = "home" }) {
  const night = variant === "night";

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background: night
            ? "radial-gradient(ellipse at 72% 16%, rgba(196,181,253,0.22) 0%, rgba(30,20,52,0) 46%), linear-gradient(180deg, #0B0818 0%, #120C26 46%, #1B1333 100%)"
            : "radial-gradient(ellipse at 76% 14%, rgba(255,206,140,0.26) 0%, rgba(40,24,74,0) 48%), linear-gradient(180deg, #1A1033 0%, #251845 42%, #3A2859 100%)",
        }}
      />

      <div
        className="child-float absolute rounded-full"
        style={{
          top: "7%",
          right: "8%",
          width: night ? 170 : 130,
          height: night ? 170 : 130,
          background: night
            ? "radial-gradient(circle at 38% 34%, #FFF8E7 0%, #F3E2B8 34%, #C9A86A 72%, rgba(201,168,106,0) 74%)"
            : "radial-gradient(circle at 38% 34%, #FFF4D6 0%, #F7D9A0 38%, #D9A96A 70%, rgba(217,169,106,0) 72%)",
          boxShadow: night ? "0 0 90px rgba(243,226,184,0.22)" : "0 0 80px rgba(247,217,160,0.3)",
          opacity: night ? 0.9 : 0.85,
        }}
      />

      {STARS.map((star, index) => (
        <span
          key={index}
          className="child-twinkle absolute rounded-full"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            backgroundColor: "#FFF4D6",
            opacity: star.opacity,
            animationDelay: star.delay,
            boxShadow: "0 0 6px rgba(255,244,214,0.7)",
          }}
        />
      ))}

      <div
        className="absolute -left-16 bottom-[-6rem] h-64 w-[130%] rounded-[50%]"
        style={{
          background: night
            ? "linear-gradient(180deg, rgba(60,42,92,0.5) 0%, rgba(15,10,30,0.9) 100%)"
            : "linear-gradient(180deg, rgba(88,62,128,0.55) 0%, rgba(26,16,51,0.95) 100%)",
        }}
      />
      <div
        className="absolute -right-24 bottom-[-8rem] h-56 w-[110%] rounded-[50%]"
        style={{
          background: night
            ? "linear-gradient(180deg, rgba(42,30,72,0.55) 0%, rgba(11,8,24,0.95) 100%)"
            : "linear-gradient(180deg, rgba(58,40,89,0.6) 0%, rgba(26,16,51,0.95) 100%)",
        }}
      />

      {!night && (
        <div
          className="absolute left-1/2 top-[18%] h-40 w-[46rem] max-w-[92%] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
          style={{ background: "radial-gradient(ellipse, rgba(255,196,120,0.18) 0%, rgba(255,196,120,0) 70%)" }}
        />
      )}
    </div>
  );
}