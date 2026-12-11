import React, { Suspense, lazy, useEffect, useState } from "react";
import {
  clearChildScreenDeadline,
  getParentalControl,
  PARENTAL_EVENT,
} from "@/lib/parentalControl";

const ProfileSelection = lazy(() => import("@/components/parental/ProfileSelection"));
const ChildSpace = lazy(() => import("@/components/parental/ChildSpace"));

function GateFallback() {
  return <div className="min-h-screen w-full" style={{ background: "#160F2E" }} />;
}

export default function ParentalGate({ children }) {
  const [settings, setSettings] = useState(getParentalControl);
  const [selectedProfileId, setSelectedProfileId] = useState(null);

  const hasPin = Boolean(settings.pinHash);
  const selectedProfile = selectedProfileId
    ? settings.profiles.find((profile) => profile.id === selectedProfileId) || null
    : null;

  useEffect(() => {
    const sync = () => setSettings(getParentalControl());
    window.addEventListener(PARENTAL_EVENT, sync);
    window.addEventListener("storage", sync);

    return () => {
      window.removeEventListener(PARENTAL_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  useEffect(() => {
    if (!hasPin && selectedProfileId) setSelectedProfileId(null);
  }, [hasPin, selectedProfileId]);

  const handleSelect = (profile) => {
    if (profile.type === "main") clearChildScreenDeadline();
    setSelectedProfileId(profile.id);
  };

  if (!hasPin) return children;

  if (!selectedProfile) {
    return (
      <Suspense fallback={<GateFallback />}>
        <ProfileSelection
          profiles={settings.profiles}
          onSelect={handleSelect}
        />
      </Suspense>
    );
  }

  if (selectedProfile.type === "child") {
    return (
      <Suspense fallback={<GateFallback />}>
        <ChildSpace
          profile={selectedProfile}
          onChangeProfile={() => setSelectedProfileId(null)}
        />
      </Suspense>
    );
  }

  return children;
}