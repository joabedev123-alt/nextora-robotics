"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { RequestType } from "@/content/en";

type Prefill = {
  intent?: RequestType;
  service?: string;
  token: number;
};

type ContactIntentValue = {
  prefill: Prefill;
  setPrefill: (next: { intent?: RequestType; service?: string }) => void;
};

const ContactIntentContext = createContext<ContactIntentValue | null>(null);

export function ContactIntentProvider({ children }: { children: ReactNode }) {
  const [prefill, setState] = useState<Prefill>({ token: 0 });

  const setPrefill = useCallback((next: { intent?: RequestType; service?: string }) => {
    setState((current) => ({
      intent: next.intent ?? current.intent,
      service: next.service ?? current.service,
      token: current.token + 1,
    }));
  }, []);

  const value = useMemo(() => ({ prefill, setPrefill }), [prefill, setPrefill]);

  return <ContactIntentContext.Provider value={value}>{children}</ContactIntentContext.Provider>;
}

export function useContactIntent() {
  const context = useContext(ContactIntentContext);
  if (!context) {
    throw new Error("useContactIntent must be used within ContactIntentProvider");
  }
  return context;
}
