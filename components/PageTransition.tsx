"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    // Trigger animation on pathname change
    setIsAnimating(true);
    
    // Reset animation state after animation completes
    const timer = setTimeout(() => {
      setIsAnimating(false);
    }, 600);

    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <div
      key={pathname} // Force remount on route change
      className="animate-slideUpFade"
    >
      {children}
    </div>
  );
}
