// components/NavLink.jsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

// Import all icons you plan to use here
import {
  Home,
  Info,
  Briefcase,
  Code,
  LayoutDashboard,
  Settings,
  User,
  ChevronDown,
} from "lucide-react";

const iconMap = {
  Home,
  Info,
  Briefcase,
  Code,
  LayoutDashboard,
  Settings,
  User,
  ChevronDown,
  // add more as needed
};

export default function NavLink({
  href,
  children,
  icon, // now just a string key like "Home"
  iconPosition = "left",
  className = "",
  activeClassName = "",
  usePill = false,
  exact = true,
}) {
  const pathname = usePathname();
  const isActive = exact
    ? pathname === href
    : pathname.startsWith(href) && (href === "/" || pathname !== "/");

  // Resolve icon component from string key
  const IconComponent = icon ? iconMap[icon] : null;

  return (
    <Link
      href={href}
      data-current={isActive}
      className={clsx(
        "group relative flex items-center gap-2.5 transition-all duration-300",
        "px-2 tracking-wide rounded",
        "hover:text-primary hover:bg-base-200",
        !isActive && "text-base-content/70",
        isActive &&
          !usePill &&
          "nav-active font-semibold text-primary bg-base-200/70",
        isActive && usePill && "nav-active-pill font-semibold",
        className,
        isActive && activeClassName
      )}
    >
      {IconComponent && iconPosition === "left" && (
        <IconComponent
          className={clsx(
            "h-4 w-4 shrink-0 transition-transform duration-300",
            isActive ? "scale-110" : "group-hover:scale-110"
          )}
        />
      )}

      <span>{children}</span>

      {IconComponent && iconPosition === "right" && (
        <IconComponent
          className={clsx(
            "h-4 w-4 shrink-0 transition-transform duration-300",
            isActive ? "scale-110" : "group-hover:scale-110"
          )}
        />
      )}
    </Link>
  );
}
