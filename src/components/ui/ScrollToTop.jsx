import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    const el = document.getElementById("scroll-container");

    // skip chat
    if (!el || pathname.startsWith("/messages")) return;

    // instant reset BEFORE paint → no flick
    el.scrollTop = 0;
  }, [pathname]);

  return null;
}