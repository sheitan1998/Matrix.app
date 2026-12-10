import React, { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { CHILD_CATEGORIES } from "@/lib/childSpaceData";
import ChildHome from "@/components/parental/child/ChildHome";
import ChildCategoryPage from "@/components/parental/child/ChildCategoryPage";
import ChildComingSoon from "@/components/parental/child/ChildComingSoon";

export default function ChildSpace({ profile, onChangeProfile }) {
  const location = useLocation();
  const navigate = useNavigate();
  const path = (location.pathname || "").replace(/\/+$/, "");
  const match = path.match(/^\/enfant\/(0-3|3-6)(?:\/([a-z0-9-]+))?$/);
  const ageId = match?.[1] || "0-3";
  const categoryId = match?.[2] || null;
  const entryPath = useRef(location.pathname || "/");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname]);

  const handleQuit = () => {
    navigate(entryPath.current || "/");
    onChangeProfile?.();
  };

  if (categoryId && ageId === "0-3") {
    return <ChildCategoryPage categoryId={categoryId} profile={profile} onQuit={handleQuit} />;
  }

  if (categoryId && ageId === "3-6") {
    const category = (CHILD_CATEGORIES["3-6"] || []).find((value) => value.id === categoryId);
    return (
      <ChildComingSoon
        profile={profile}
        onQuit={handleQuit}
        ageId="3-6"
        title={category?.title || "Bientôt disponible"}
        subtitle={category?.description || "Cette activité se prépare tout doucement."}
        emoji={category?.emoji || "🌈"}
        accent={category?.accent || "#F2B880"}
        backTo="/enfant/3-6"
        backLabel="Retour à l'accueil 3-6 ans"
      />
    );
  }

  return <ChildHome ageId={ageId} profile={profile} onQuit={handleQuit} />;
}