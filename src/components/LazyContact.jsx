"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";

const Contact = dynamic(() => import("./Contact"), {
  loading: () => <ContactPlaceholder />,
});

function ContactPlaceholder() {
  return (
    <section
      aria-label="Loading contact form"
      aria-busy="true"
      className="bg-[#222222] pb-8 pt-12 md:pt-16"
    >
      <div className="mycontainer animate-pulse">
        <div className="mx-auto h-8 w-64 rounded bg-white/10" />
        <div className="mx-auto mt-4 h-4 w-full max-w-xl rounded bg-white/10" />
        <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-12">
          <div className="mx-auto aspect-square w-full max-w-[480px] rounded-3xl bg-white/10" />
          <div className="h-[520px] rounded-[30px] bg-white/10" />
        </div>
      </div>
    </section>
  );
}

export default function LazyContact({ content }) {
  const [shouldLoad, setShouldLoad] = useState(false);
  const [contactLoaded, setContactLoaded] = useState(false);
  const triggerRef = useRef(null);
  const markContactLoaded = useCallback(() => setContactLoaded(true), []);

  useEffect(() => {
    function loadForNavigation() {
      setShouldLoad(true);
    }

    window.addEventListener("coinora:load-contact", loadForNavigation);
    return () =>
      window.removeEventListener("coinora:load-contact", loadForNavigation);
  }, []);

  useEffect(() => {
    if (!triggerRef.current || shouldLoad) return undefined;

    if (!("IntersectionObserver" in window)) {
      const fallbackTimer = window.setTimeout(() => setShouldLoad(true), 0);
      return () => window.clearTimeout(fallbackTimer);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );

    observer.observe(triggerRef.current);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div ref={triggerRef} data-contact-loaded={contactLoaded}>
      {shouldLoad ? (
        <Contact content={content} onReady={markContactLoaded} />
      ) : (
        <ContactPlaceholder />
      )}
    </div>
  );
}
