"use client";

import { SiteDataProvider } from "@/context/SiteDataContext";

export default function Providers({ children }) {
  return (
    <SiteDataProvider>
      {children}
    </SiteDataProvider>
  );
}