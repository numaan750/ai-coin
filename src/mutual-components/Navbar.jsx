"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FaApple, FaBars, FaTimes } from "react-icons/fa";

const pendingSectionKey = "coinora-pending-section";

const navLinks = [
  { name: "Home", href: "/", sectionId: "home" },
  // { name: "Features", href: "/", sectionId: "features" },
  // { name: "How It Works", href: "/", sectionId: "how-it-works" },
  { name: "Apps", href: "/", sectionId: "about-app" },
  { name: "About Us", href: "/about" },
  { name: "Discover", href: "/", sectionId: "discovery" },
  { name: "Blog", href: "/blog" },
  { name: "Contact Us", href: "/", sectionId: "contact" },
];

function scrollToSection(sectionId) {
  if (sectionId === "home") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  document
    .getElementById(sectionId)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    let previousScrollY = window.scrollY;

    function handleScroll() {
      const currentScrollY = window.scrollY;

      if (open) {
        setNavVisible(true);
        previousScrollY = currentScrollY;
        return;
      }

      if (currentScrollY < 80) {
        setNavVisible(true);
        previousScrollY = currentScrollY;
        return;
      }

      if (currentScrollY - previousScrollY > 5) {
        setNavVisible(false);
        previousScrollY = currentScrollY;
      } else if (previousScrollY - currentScrollY > 5) {
        setNavVisible(true);
        previousScrollY = currentScrollY;
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [open]);

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionId = window.sessionStorage.getItem(pendingSectionKey);
    if (!sectionId) return;

    window.sessionStorage.removeItem(pendingSectionKey);
    window.requestAnimationFrame(() => scrollToSection(sectionId));
  }, [pathname]);

  function handleSectionNavigation(event, sectionId) {
    event.preventDefault();
    setOpen(false);

    if (pathname === "/") {
      scrollToSection(sectionId);
      return;
    }

    window.sessionStorage.setItem(pendingSectionKey, sectionId);
    router.push("/");
  }

  function handleNavClick(event, link) {
    if (link.sectionId) {
      handleSectionNavigation(event, link.sectionId);
    } else {
      setOpen(false);
    }
  }

  function handleLogoClick(event) {
    event.preventDefault();
    setOpen(false);

    if (pathname === "/") {
      scrollToSection("home");
      return;
    }

    window.sessionStorage.setItem(pendingSectionKey, "home");
    router.push("/");
  }

  return (
    <header
      className={`sticky top-0 z-50 pt-4 transition-transform duration-300 ease-in-out ${
        pathname === "/" ? "-mb-20" : ""
      } ${
        navVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <nav className="mycontainer relative flex items-center justify-between rounded-2xl border border-[#E5B22E]/40 bg-[#222] px-4 py-3">
        <div className="flex items-center gap-3 md:flex-1">
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="text-3xl text-white xl:hidden"
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>

          <Link
            href="/"
            onClick={handleLogoClick}
            aria-label="Go to homepage"
            className="flex items-center gap-3"
          >
            <Image
              src="/coinora-logo.png"
              alt="AI Coin Identifier"
              width={40}
              height={40}
              sizes="40px"
              className="rounded-lg"
            />
            <span className="hidden text-lg font-bold text-[#E5B22E] sm:block">
              AI Coin Identifier
            </span>
          </Link>
        </div>

        <ul className="hidden items-center gap-8 text-[16px] font-semibold text-white xl:flex">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                href={link.href}
                onClick={(event) => handleNavClick(event, link)}
                className="whitespace-nowrap hover:text-[#E5B22E]"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex md:flex-1 md:justify-end">
          <a
            href="https://apps.apple.com/pk/app/coin-identifier-coinora/id6755302284"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-xl bg-[#E5B22E] px-4 py-2 text-[16px] font-semibold text-black"
          >
            <FaApple />
            Get The App
          </a>
        </div>

        {open && (
          <ul className="absolute left-0 top-full mt-2 flex w-full flex-col gap-4 rounded-2xl bg-[#222] p-5 font-semibold text-white xl:hidden">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  onClick={(event) => handleNavClick(event, link)}
                  className="block hover:text-[#E5B22E]"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}
