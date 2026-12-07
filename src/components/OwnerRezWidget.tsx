"use client";

import { useEffect, useRef } from "react";

// OwnerRez's embeddable Booking/Inquiry widget (code from OwnerRez → Settings → Widgets).
// widget.js scans the page for .ownerrez-widget when it loads, so it's re-added on each
// mount; otherwise the widget would stay empty after navigating between pages.
export function OwnerRezWidget({ propertyId, widgetId, type = "Booking/Inquiry" }: { propertyId: string; widgetId: string; type?: string }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = box.current;
    if (!host) return;
    host.innerHTML = "";
    const div = document.createElement("div");
    div.className = "ownerrez-widget";
    div.setAttribute("data-propertyId", propertyId);
    div.setAttribute("data-widget-type", type);
    div.setAttribute("data-widgetId", widgetId);
    host.appendChild(div);
    const script = document.createElement("script");
    script.src = "https://app.ownerrez.com/widget.js";
    script.async = true;
    host.appendChild(script);
    return () => {
      host.innerHTML = "";
    };
  }, [propertyId, widgetId, type]);

  return <div ref={box} className="min-h-[200px]" />;
}
