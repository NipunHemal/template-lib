"use client";

import * as React from "react";

const MOBILE_BREAKPOINT_PX = 768;

export function useIsMobile(breakpointPx: number = MOBILE_BREAKPOINT_PX) {
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${breakpointPx - 1}px)`);

    const onChange = () => setIsMobile(mql.matches);
    onChange();

    // Safari < 14 fallback
    if (typeof mql.addEventListener === "function") {
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    }

    mql.addListener(onChange);
    return () => mql.removeListener(onChange);
  }, [breakpointPx]);

  return isMobile;
}
