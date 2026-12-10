import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import BottomTabs from "./BottomTabs";
import PageSuspense from "./PageSuspense";

export default function AppSidebarLayout() {
  return (
    <div className="min-h-screen bg-transparent text-foreground flex">
      <Sidebar noTopbar />
      <main className="flex-1 min-w-0 pb-16 md:pb-0">
        <PageSuspense>
          <Outlet />
        </PageSuspense>
      </main>
      <BottomTabs />
    </div>
  );
}