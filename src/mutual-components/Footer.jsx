"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  FaApple,
  FaFacebookF,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
} from "react-icons/fa";
import { getHomeContent, getLocaleFromPathname, getLocalizedHomePath, isSupportedLocale } from "@/lib/homeContent";
import { scrollToSection } from "@/lib/scrollToSection";

const pendingSectionKey = "coinora-pending-section";

const socials = [
  { name: "LinkedIn", icon: FaLinkedin, href: "#" },
  { name: "Facebook", icon: FaFacebookF, href: "#" },
  { name: "Instagram", icon: FaInstagram, href: "#" },
  { name: "YouTube", icon: FaYoutube, href: "#" },
];

export default function Footer() {
  const pathname = usePathname();
  const router = useRouter();
  const locale = getLocaleFromPathname(pathname);
  const content = getHomeContent(locale);
  const homePath = getLocalizedHomePath(pathname);
  const segment = pathname.split("/").filter(Boolean)[0];
  const isHomeRoute = pathname === "/" || isSupportedLocale(segment);
  const links = [
    { name: content.shell.footer.privacy, href: "/privacy" },
    { name: content.shell.footer.terms, href: "/terms" },
    { name: content.shell.footer.contact, href: homePath, sectionId: "contact" },
  ];

  function handleLogoClick(event) {
    event.preventDefault();

    if (isHomeRoute) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    window.sessionStorage.setItem(pendingSectionKey, "home");
    router.push(homePath);
  }

  function handleLinkClick(event, link) {
    if (!link.sectionId) return;

    event.preventDefault();
    if (isHomeRoute) {
      scrollToSection(link.sectionId);
      return;
    }

    window.sessionStorage.setItem(pendingSectionKey, link.sectionId);
    router.push(homePath);
  }

  return (
    <footer className="relative overflow-hidden bg-[#222222] pt-6 md:pt-8">
      <div className="pointer-events-none absolute bottom-0 top-[30%] left-1/2 w-[140%] -translate-x-1/2 rounded-t-[50%_100px] md:rounded-t-[50%_180px] lg:rounded-t-[50%_250px] bg-[#161616] shadow-[0_-15px_40px_rgba(244,196,48,0.30)]" />

      <div className="mycontainer relative">
        <div className="mx-auto max-w-[900px] rounded-[35px] border border-[#FFFFFF33] bg-[#333333] px-6 py-8 text-center">
          <h2 className="text-2xl font-bold text-white md:text-[28px]">
            {content.shell.footer.title}
          </h2>
          <p className="mx-auto mt-4 max-w-[700px] text-sm text-white md:text-base">
            {content.shell.footer.description}
          </p>

          <a
            href={content.appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#E5B22E] px-4 py-2 text-[16px] font-semibold text-black"
          >
            <FaApple />
            {content.shell.nav.getApp}
          </a>
        </div>
        <div className="mt-10 flex flex-col items-center">
          <Link
            href={homePath}
            onClick={handleLogoClick}
            aria-label="Go to homepage"
            className="flex flex-col items-center"
          >
            <Image
              src="/coinora-logo.png"
              alt={content.shell.nav.logoAlt}
              width={64}
              height={64}
              sizes="64px"
              className="rounded-xl"
            />
            <h3 className="mt-3 text-2xl font-bold text-[#F4C430]">
              AI Coin Identifier
            </h3>
          </Link>
        </div>
        <ul className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-3 text-[16px] md:text-[18px] font-semibold text-white">
          {links.map((link) => (
            <li key={link.name}>
              <Link
                href={link.href}
                onClick={(event) => handleLinkClick(event, link)}
                className="hover:text-[#F4C430]"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-6 max-w-[400px] text-center text-[14px] leading-relaxed text-white mb-5">
          {content.shell.footer.copyright}
        </p>

        {/* Social icons */}
        {/* <ul className="mt-5 flex justify-center gap-5 pb-8 text-white">
          {socials.map(({ name, icon: Icon, href }) => (
            <li key={name}>
              <a href={href} aria-label={name} className="hover:text-[#F4C430]">
                <Icon />
              </a>
            </li>
          ))}
        </ul> */}
      </div>
    </footer>
  );
}
