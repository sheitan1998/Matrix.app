import React from 'react';

export default function DofusSimulator() {
  return (
    <div className="w-full h-[calc(100dvh-57px)] pb-16 sm:pb-0 bg-black">
      <iframe
        src="/dofus-simulator.html"
        title="Simulateur de combat tactique Dofus"
        className="block w-full h-full border-0"
        allow="fullscreen"
        allowFullScreen
      />
    </div>
  );
}