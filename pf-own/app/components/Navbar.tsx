"use client";

import Link from "next/link";
import { HiMenuAlt3 } from "react-icons/hi";
import {
  FiGithub,
  FiLinkedin,
  FiLogIn,
  FiLogOut,
  FiUser,
} from "react-icons/fi";
import { useSession, signOut } from "@/app/lib/auth-client";

export default function Navbar() {
  const { data: session, isPending } = useSession();
  const user = session?.user;

  // Configure role as a Better Auth additional user field so it is included in the session.
  const isAdmin =
    (user as (typeof user & { role?: string }) | undefined)?.role === "admin";

  const handleLogOut = async () => {
    await signOut();
  };

  return (
    <header className="sticky top-0 z-50 bg-transparent px-0 py-4 backdrop-blur-md">
      <nav aria-label="Main navigation" className="navbar w-full">
        {/* Left side - Brand + Mobile Menu */}
        <div className="navbar-start">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              aria-label="Open navigation menu"
              className="btn btn-ghost btn-circle text-base-content hover:bg-white/10 lg:hidden"
            >
              <HiMenuAlt3 size={24} />
            </div>

            <ul
              tabIndex={-1}
              className="menu menu-sm dropdown-content z-10 mt-3 w-52 rounded-box border border-white/10 bg-[#111] p-3 shadow-xl"
            >
              <li>
                <Link href="/" className="py-2.5">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="py-2.5">
                  About
                </Link>
              </li>
              <li>
                <Link href="/projects" className="py-2.5">
                  Projects
                </Link>
              </li>
              {isAdmin && (
                <li>
                  <Link href="/add-project" className="py-2.5">
                    Add Project
                  </Link>
                </li>
              )}
              <li>
                <Link href="/contact" className="py-2.5">
                  Contact
                </Link>
              </li>
              {!isPending && (
                <li className="mt-1 border-t border-white/10 pt-1">
                  {user ? (
                    <button
                      onClick={handleLogOut}
                      className="py-2.5 text-red-400 hover:text-red-300"
                    >
                      <FiLogOut size={16} />
                      Sign Out ({user.name?.split(" ")[0] || "User"})
                    </button>
                  ) : (
                    <Link
                      href="/login"
                      className="py-2.5 text-amber-400 hover:text-amber-300"
                    >
                      <FiLogIn size={16} />
                      Login
                    </Link>
                  )}
                </li>
              )}
            </ul>
          </div>

          <Link
            href="/"
            aria-label="Abir home"
            className="btn btn-ghost text-xl font-semibold tracking-tight hover:bg-transparent"
          >
            Abir<span className="text-primary">.</span>
          </Link>
        </div>

        {/* Center - Desktop Menu */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-1 px-1">
            <li>
              <Link href="/" className="rounded-lg hover:bg-white/10">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="rounded-lg hover:bg-white/10">
                About
              </Link>
            </li>
            <li>
              <Link href="/projects" className="rounded-lg hover:bg-white/10">
                Projects
              </Link>
            </li>
            {isAdmin && (
              <li>
                <Link
                  href="/add-project"
                  className="rounded-lg hover:bg-white/10"
                >
                  Add Project
                </Link>
              </li>
            )}
            <li>
              <Link href="/contact" className="rounded-lg hover:bg-white/10">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Right side */}
        <div className="navbar-end gap-2">
          <a
            href="https://github.com/Abir1373"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost btn-circle hover:bg-white/10"
            aria-label="GitHub profile"
          >
            <FiGithub size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/dewan-abir-mahmud-3721722a5/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost btn-circle hover:bg-white/10"
            aria-label="LinkedIn profile"
          >
            <FiLinkedin size={20} />
          </a>

          {user ? (
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-sm gap-2 rounded-full border border-amber-400/30 bg-amber-400/5 px-3 text-amber-400 hover:bg-amber-400/15"
              >
                <FiUser size={15} />
                <span className="max-w-[90px] truncate">
                  {user.name?.split(" ")[0] || "User"}
                </span>
              </div>

              <ul
                tabIndex={0}
                className="dropdown-content menu z-50 mt-2 w-44 rounded-xl border border-white/10 bg-[#141414] p-2 text-sm shadow-2xl"
              >
                <li className="truncate border-b border-white/10 px-3 py-1.5 text-xs text-neutral-400">
                  {user.email}
                </li>
                <li>
                  <button
                    onClick={handleLogOut}
                    className="mt-1 flex items-center gap-2 rounded-lg text-red-400 hover:bg-red-500/10 hover:text-red-300"
                  >
                    <FiLogOut size={14} />
                    Sign Out
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            !isPending && (
              <Link
                href="/login"
                className="btn btn-sm gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/5 px-4 font-medium text-amber-400 transition-all hover:border-amber-400 hover:bg-amber-400 hover:text-neutral-950"
              >
                <FiLogIn size={15} />
                <span>Login</span>
              </Link>
            )
          )}

          <Link
            href="/contact"
            className="btn btn-sm hidden rounded-full border-none bg-yellow-800 px-5 text-white hover:bg-yellow-700 sm:flex"
          >
            Contact Me
          </Link>
        </div>
      </nav>
    </header>
  );
}
