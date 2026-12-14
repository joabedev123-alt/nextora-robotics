"use client";

import type { ReactNode } from "react";
import type { RequestType } from "@/content/en";
import { useContactIntent } from "./ContactIntent";

type Props = {
  intent: RequestType;
  service?: string;
  className?: string;
  children: ReactNode;
};

export function ContactCta({ intent, service, className, children }: Props) {
  const { setPrefill } = useContactIntent();

  return (
    <a
      className={className}
      href="#contact"
      onClick={() => setPrefill({ intent, service })}
    >
      {children}
    </a>
  );
}
