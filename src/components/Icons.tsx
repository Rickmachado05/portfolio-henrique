import type { SVGProps } from "react";

export type IconName = "arrow" | "external" | "menu" | "close" | "mail" | "spark" | "play" | "chevron" | "github" | "download" | "linkedin" | "code" | "palette" | "users" | "coffee" | "headphones" | "stars" | "dice" | "book" | "gamepad" | "copy" | "up" | "trophy" | "presentation" | "compass" | "layers";
export function Icon({ name, size = 18, ...props }: SVGProps<SVGSVGElement> & { name: IconName; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.65, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const, ...props };
  if (name === "compass") return <svg {...common}><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/></svg>;
  if (name === "layers") return <svg {...common}><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/></svg>;
  if (name === "trophy") return <svg {...common}><path d="M8 3h8v5c0 4-2 6-4 6s-4-2-4-6V3ZM8 5H4v2c0 3 2 5 5 5m7-7h4v2c0 3-2 5-5 5M12 14v5m-4 2h8m-6-2h4"/></svg>;
  if (name === "presentation") return <svg {...common}><rect x="3" y="3" width="18" height="12" rx="1"/><path d="M12 15v6m-5 0 5-6 5 6M7 11l3-3 3 2 4-4"/></svg>;
  if (name === "copy") return <svg {...common}><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg>;
  if (name === "up") return <svg {...common}><path d="M12 20V4m-6 6 6-6 6 6"/></svg>;
  if (name === "arrow") return <svg {...common}><path d="M5 12h14m-6-6 6 6-6 6"/></svg>;
  if (name === "external") return <svg {...common}><path d="M8 5h11v11M19 5 9 15M19 13v6H5V5h6"/></svg>;
  if (name === "menu") return <svg {...common}><path d="M4 7h16M4 12h16M4 17h16"/></svg>;
  if (name === "close") return <svg {...common}><path d="m5 5 14 14M19 5 5 19"/></svg>;
  if (name === "mail") return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>;
  if (name === "spark") return <svg {...common}><path d="m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z"/></svg>;
  if (name === "play") return <svg {...common}><path d="M8 5v14l11-7L8 5Z" fill="currentColor" stroke="none"/></svg>;
  if (name === "chevron") return <svg {...common}><path d="m9 18 6-6-6-6"/></svg>;
  if (name === "download") return <svg {...common}><path d="M12 3v12m-4-4 4 4 4-4M4 17v4h16v-4"/></svg>;
  if (name === "linkedin") return <svg {...common}><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 10v7m0-10h.01M11 17v-7m0 3a3 3 0 0 1 6 0v4"/></svg>;
  if (name === "code") return <svg {...common}><path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/></svg>;
  if (name === "palette") return <svg {...common}><path d="M12 3a9 9 0 1 0 0 18h2a2 2 0 0 0 1.4-3.4A1.5 1.5 0 0 1 16.5 15H19a2 2 0 0 0 2-2 10 10 0 0 0-9-10Z"/><circle cx="7.5" cy="11" r=".7"/><circle cx="10" cy="7" r=".7"/><circle cx="15" cy="7.5" r=".7"/></svg>;
  if (name === "users") return <svg {...common}><circle cx="9" cy="7" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3m1-17a3 3 0 0 1 0 6m2 4a5 5 0 0 1 3 4v3"/></svg>;
  if (name === "coffee") return <svg {...common}><path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Zm13 1h2a3 3 0 1 1 0 6h-2M3 22h17M8 3v3m4-3v3"/></svg>;
  if (name === "headphones") return <svg {...common}><path d="M3 14v-3a9 9 0 0 1 18 0v3"/><rect x="3" y="12" width="5" height="8" rx="2"/><rect x="16" y="12" width="5" height="8" rx="2"/></svg>;
  if (name === "stars") return <svg {...common}><path d="m10 3 2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Zm9 0v4m-2-2h4m-2 12v4m-2-2h4"/></svg>;
  if (name === "dice") return <svg {...common}><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M7 7h.01M17 7h.01M12 12h.01M7 17h.01M17 17h.01" strokeWidth="3"/></svg>;
  if (name === "book") return <svg {...common}><path d="M12 6C9 3 5 3 2 4v16c3-1 7-1 10 2 3-3 7-3 10-2V4c-3-1-7-1-10 2Zm0 0v16"/></svg>;
  if (name === "gamepad") return <svg {...common}><path d="M7 7h10a4 4 0 0 1 4 3l1 6a3 3 0 0 1-5 3l-3-3h-4l-3 3a3 3 0 0 1-5-3l1-6a4 4 0 0 1 4-3Zm0 3v5m-2.5-2.5h5M16 11h.01M19 14h.01"/></svg>;
  return <svg {...common}><path d="M9 19c-4 1.5-4-2.5-6-3m13 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.1-1.5 6.1-6.6a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.1-.3-3.6 1.4a12.4 12.4 0 0 0-6.6 0C7 1.4 5.9 1.7 5.9 1.7a4.8 4.8 0 0 0-.1 3.6A5.2 5.2 0 0 0 4.4 9c0 5.1 3.1 6.3 6.1 6.6A3.4 3.4 0 0 0 9.6 18V22"/></svg>;
}
