"use client";

import Container from "@/components/Container";
import ThemeToggle from "@/components/ThemeToggle";
import { BiLogInCircle } from "react-icons/bi";
import { LuUserPlus } from "react-icons/lu";
import Link from "next/link";
import NavLink from "./NavLink";
import NavDropdown from "./NavDropdown";
import { signOut, useSession } from "next-auth/react";
import Image from "next/image";

export default function Navbar() {
  const { data: session, status } = useSession();
  if (status === "loading") return null;

  return (
    <header className="">
      {/* Navbar background */}
      <div
        className="
          navbar-glass
        "
      >
        <Container className="navbar p-0">
          {/* LEFT */}
          <div className="navbar-start gap-2">
            {/* Mobile Menu */}
            <div className="dropdown">
              <label tabIndex={0} className="btn btn-ghost lg:hidden">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />
                </svg>
              </label>

              <ul
                tabIndex={0}
                className="
                  menu menu-sm dropdown-content mt-3 w-52
                 bg-base-100 rounded shadow-lg space-y-1
                  border border-gray-200 dark:border-white/10
                  p-2
                "
              >
                <li>
                  <NavLink href="/" icon="Home">
                    Home
                  </NavLink>
                </li>
                <li>
                  <NavLink href="/about" icon="Info">
                    About
                  </NavLink>
                </li>
                <li>
                  <NavLink href="/shop" icon="Briefcase">
                    Shop
                  </NavLink>
                </li>
                <li>
                  <NavLink href="/services" icon="Code">
                    Services
                  </NavLink>
                </li>
              </ul>
            </div>

            {/* Logo */}
            <Link
              href="/"
              className="
                text-xl font-extrabold tracking-tight
                bg-linear-to-r from-cyan-500 to-blue-600
                bg-clip-text text-transparent
              "
            >
              Job Task
            </Link>
          </div>

          {/* CENTER */}
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal gap-1 text-sm">
              <NavLink href="/" icon="Home">
                Home
              </NavLink>
              <NavLink href="/about" icon="Info">
                About
              </NavLink>
              <NavLink href="/shop" icon="Briefcase">
                Shop
              </NavLink>
              <li className="dropdown dropdown-hover">
                <NavDropdown
                  label="Services"
                  items={[
                    {
                      href: "/services/web",
                      label: "Web Development",
                      icon: "Code",
                    },
                    {
                      href: "/services/mobile",
                      label: "Mobile Apps",
                      icon: "Smartphone",
                    },
                    {
                      href: "/services/ui",
                      label: "UI/UX Design",
                      icon: "Brush",
                    },
                    {
                      href: "/services/marketing",
                      label: "Digital Marketing",
                      icon: "Megaphone",
                    },
                  ]}
                />
              </li>

              <NavLink href="/contact" icon="Briefcase">
                Contact
              </NavLink>

              {session?.user && (
                <NavLink href="/add-item" icon="Plus">
                  Add Item
                </NavLink>
              )}
            </ul>
          </div>

          {/* RIGHT */}
          <div className="navbar-end gap-2">
            <ThemeToggle />

            {session?.user ? (
              <div className="dropdown dropdown-end">
                <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                  <div className="w-9 rounded-full ring ring-cyan-500/30">
                    <Image
                      src={
                        session.user.image ||
                        "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                      }
                      alt={session.user.name || "User"}
                      width={36}
                      height={36}
                    />
                  </div>
                </label>

                <ul
                  tabIndex={0}
                  className="
                    menu menu-sm dropdown-content mt-3 w-52
                    bg-base-100 dark:bg-base-100
                    rounded-xl shadow-lg
                    border border-base-300 
                    p-2
                  "
                >
                  <li>
                    <Link href="/profile">Profile</Link>
                  </li>
                  <li>
                    <button onClick={() => signOut({ callbackUrl: "/" })}>
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className="btn btn-sm bg-cyan-600 hover:bg-cyan-700 text-white"
                >
                  <BiLogInCircle size={18} />
                  Login
                </Link>

                <Link
                  href="/register"
                  className="btn btn-sm btn-outline border-cyan-600 text-cyan-600 hover:bg-cyan-600 hover:text-white"
                >
                  <LuUserPlus size={18} />
                  Register
                </Link>
              </>
            )}
          </div>
        </Container>
      </div>
    </header>
  );
}
