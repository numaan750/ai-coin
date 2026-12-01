"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FaApple, FaBars, FaTimes } from "react-icons/fa";
import { getHomeContent, getLocaleFromPathname, getLocalizedHomePath, isSupportedLocale } from "@/lib/homeContent";
import { scrollToSection } from "@/lib/scrollToSection";

const pendingSectionKey = "coinora-pending-section";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const pathname = usePathname();
  const router = useRouter();
  const locale = getLocaleFromPathname(pathname);
  const content = getHomeContent(locale);
  const homePath = getLocalizedHomePath(pathname);
  const segment = pathname.split("/").filter(Boolean)[0];
  const isHomeRoute = pathname === "/" || isSupportedLocale(segment);
  const localizedNavLinks = [
    { name: content.shell.nav.home, href: homePath, sectionId: "home" },
    { name: content.shell.nav.apps, href: homePath, sectionId: "about-app" },
    { name: content.shell.nav.about, href: "/about" },
    { name: content.shell.nav.discover, href: homePath, sectionId: "discovery" },
    { name: content.shell.nav.blog, href: "/blog" },
    { name: content.shell.nav.contact, href: homePath, sectionId: "contact" },
  ];

  useEffect(() => {
    let previousScrollY = window.scrollY;

    function handleScroll() {
      const currentScrollY = window.scrollY;

      if (document.documentElement.dataset.sectionNavigation === "true") {
        setNavVisible(false);
        previousScrollY = currentScrollY;
        return;
      }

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
    window.addEventListener("coinora:section-navigation-start", hideNav);

    function hideNav() {
      setNavVisible(false);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("coinora:section-navigation-start", hideNav);
    };
  }, [open]);

  useEffect(() => {
    if (!isHomeRoute) return;

    const sectionId = window.sessionStorage.getItem(pendingSectionKey);
    if (!sectionId) return;

    window.sessionStorage.removeItem(pendingSectionKey);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => scrollToSection(sectionId));
    });
  }, [pathname, isHomeRoute]);

  function handleSectionNavigation(event, sectionId) {
    event.preventDefault();
    setOpen(false);

    if (isHomeRoute) {
      scrollToSection(sectionId);
      return;
    }

    window.sessionStorage.setItem(pendingSectionKey, sectionId);
    router.push(homePath);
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

    if (isHomeRoute) {
      scrollToSection("home");
      return;
    }

    window.sessionStorage.setItem(pendingSectionKey, "home");
    router.push(homePath);
  }

  return (
    <header
      className={`sticky top-0 z-50 pt-4 transition-transform duration-300 ease-in-out ${
        isHomeRoute ? "-mb-20" : ""
      } ${
        navVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <nav className="mycontainer relative flex items-center justify-between rounded-2xl border border-[#E5B22E]/40 bg-[#222] px-4 py-3">
        <div className="flex items-center gap-3 md:flex-1">
          <button
            onClick={() => setOpen(!open)}
            aria-label={content.shell.nav.toggle}
            aria-expanded={open}
            className="text-3xl text-white xl:hidden"
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>

          <Link
            href={homePath}
            onClick={handleLogoClick}
            aria-label={content.shell.nav.homepage}
            className="flex items-center gap-3"
          >
            <Image
              src="/coinora-logo.png"
              alt={content.shell.nav.logoAlt}
              width={40}
              height={40}
              sizes="40px"
              className="rounded-lg"
            />
            <span className="hidden text-lg font-bold text-[#E5B22E] sm:block">
              {content.hero.title.includes("Münze") ? "AI Coin Identifier" : "AI Coin Identifier"}
            </span>
          </Link>
        </div>

        <ul className="hidden items-center gap-8 text-[16px] font-semibold text-white xl:flex">
          {localizedNavLinks.map((link) => (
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
            href={content.appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-xl bg-[#E5B22E] px-4 py-2 text-[16px] font-semibold text-black"
          >
            <FaApple />
            {content.shell.nav.getApp}
          </a>
        </div>

        {open && (
          <ul className="absolute left-0 top-full mt-2 flex w-full flex-col gap-4 rounded-2xl bg-[#222] p-5 font-semibold text-white xl:hidden">
            {localizedNavLinks.map((link) => (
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
