// components/NavDropdown.jsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

// Import icons used in dropdowns
import {
  ChevronDown,
  Code,
  Smartphone,
  LayoutDashboard,
  Brush,
  Megaphone,
  // Add more icons here if you need them in dropdown items
} from "lucide-react";

const iconMap = {
  Code,
  Smartphone,
  LayoutDashboard,
  Brush,
  Megaphone,
  // ← extend this object when you add new icons
};

export default function NavDropdown({
  label,
  items = [], // array of { href, label, icon?: string }
  className = "",
}) {
  const pathname = usePathname();

  // Check if ANY child route is currently active
  const isAnyChildActive = items.some((item) => {
    if (item.exact === false) {
      return (
        pathname.startsWith(item.href) &&
        (item.href === "/" || pathname !== "/")
      );
    }
    return pathname === item.href;
  });

  return (
    <div className={clsx("dropdown dropdown-hover", className)}>
      {/* Trigger button */}
      {/* Trigger button */}
      <div
        tabIndex={0}
        role="button"
        className={clsx(
          "group flex items-center gap-1.5 px-3 py-2.5 text-[15px] md:text-base tracking-wide rounded-md transition-all duration-300",
          "hover:text-primary hover:bg-base-200/40",
          isAnyChildActive
            ? "nav-active font-semibold text-primary bg-base-200/30"
            : "text-base-content/70"
        )}
      >
        <span>{label}</span>
        <ChevronDown
          className={clsx(
            "h-4 w-4 transition-transform duration-300 ease-out",
            "group-hover:rotate-180",
            isAnyChildActive && "text-primary"
          )}
        />
      </div>

      {/* Dropdown content */}
      <ul
        tabIndex={0}
        className={clsx(
          "dropdown-content menu menu-sm bg-base-100 rounded-box z-30 mt-2 w-60 p-2 shadow-xl",
          "border border-base-300/40 backdrop-blur-sm",
          // Hover animation
          "opacity-0 scale-95 -translate-y-1",
          "transition-all duration-200 ease-out",
          "group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0"
        )}
      >
        {items.map((item, index) => {
          const IconComp = item.icon ? iconMap[item.icon] : null;

          const isActive =
            item.exact === false
              ? pathname.startsWith(item.href) &&
                (item.href === "/" || pathname !== "/")
              : pathname === item.href;

          return (
            <li key={index}>
              <Link
                href={item.href}
                className={clsx(
                  "flex items-center gap-2.5 py-2.5 px-3 rounded-md transition-all duration-200",
                  isActive
                    ? "bg-primary/10 text-primary font-medium"
                    : "hover:bg-base-200/70 text-base-content/90"
                )}
              >
                {IconComp && <IconComp className="h-4 w-4 opacity-80" />}
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
