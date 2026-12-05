import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

/**
 * The top navigation bar exposes a "slot" element. SaveBar renders into it (React portal),
 * so the save bar appears ON TOP of the navigation menu, like Shopify's contextual save bar.
 */
interface SaveBarSlotContextValue {
  slot: HTMLElement | null;
  setSlot: (element: HTMLElement | null) => void;
}

const SaveBarSlotContext = createContext<SaveBarSlotContextValue | undefined>(undefined);

export const SaveBarSlotProvider = ({ children }: { children: ReactNode }) => {
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  return (
    <SaveBarSlotContext.Provider value={{ slot, setSlot }}>{children}</SaveBarSlotContext.Provider>
  );
};

export const useSaveBarSlot = () => {
  const context = useContext(SaveBarSlotContext);
  if (!context) {
    throw new Error("useSaveBarSlot must be used within a SaveBarSlotProvider");
  }
  return context;
};
