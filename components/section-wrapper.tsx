import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionWrapperProps = {
  children: ReactNode;
  className?: string;
};

export function SectionWrapper({ children, className }: SectionWrapperProps) {
  return <section className={cn("mx-auto w-full max-w-[1200px] px-6 md:px-8", className)}>{children}</section>;
}
