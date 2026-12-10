import React, { Suspense } from "react";
import PageLoader from "@/components/PageLoader";

/** Garde la structure de la page (sidebar, header) pendant le chargement du contenu. */
export default function PageSuspense({ children }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}