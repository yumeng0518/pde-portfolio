"use client";

import { createContext, useState } from "react";

// Keep the chosen layout when navigating between cases in the same tab.
export const ProjectView = createContext<{ compact: boolean; setCompact: (value: boolean) => void }>({
  compact: false,
  setCompact: () => {},
});

export function ProjectViewProvider({ children }: { children: React.ReactNode }) {
  const [compact, setCompact] = useState(false);
  return (
    <ProjectView.Provider value={{ compact, setCompact }}>
      {children}
    </ProjectView.Provider>
  );
}
