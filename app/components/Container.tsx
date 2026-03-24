import { ReactNode } from "react";

export const MaxContainer = ({ children, className = "" }: { children: ReactNode, className?: string }) => (
  <div className={`mx-auto px-2 md:pl-12 ${className}`}>
    {children}
  </div>
);