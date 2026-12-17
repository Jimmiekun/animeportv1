"use client";

import { useEffect } from "react";
import { clearVeil } from "@/lib/navigate";

/** Re-mounts on every navigation: fades the new experience in and lifts the transition veil. */
export default function Template({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    clearVeil();
  }, []);
  return <div className="page-enter">{children}</div>;
}
