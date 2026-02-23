import { ReactNode } from "react";
import NotificationCom from "./NotificationCom";

interface PageWrapperProps {
  children: ReactNode;
  /** If false, hides the top notification header */
  showHeader?: boolean;
}

export default function PageWrapper({
  children,
  showHeader = true,
}: PageWrapperProps) {
  return (
    <div className="min-h-screen font-sans text-foreground pb-32 md:pb-10 max-w-2xl mx-auto transition-colors duration-300">
      {showHeader && <NotificationCom />}
      {children}
    </div>
  );
}
