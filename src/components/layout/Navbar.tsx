"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { MAIN_NAV, SERVICES_NAV } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setServicesOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  // White theme: the navbar is always light. It stays borderless/transparent
  // at the very top of the page (blending into the white hero) and picks up
  // a background + shadow once scrolled, purely for separation from content
  // passing underneath it — not for a dark/light logo swap anymore.
  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-400",
          scrolled ? "bg-white/90 shadow-[0_1px_0_rgba(11,32,36,0.08)] backdrop-blur-lg" : "bg-white/40 backdrop-blur-sm"
        )}
        style={{ height: "var(--header-height)" }}
      >
        <div className="container-page flex h-full items-center justify-between">
          <Link href="/" className="relative z-10 flex items-center" aria-label="GenieApps home">
            <Image
              src="/logo/logo-horizontal.png"
              alt="GenieApps Digital Solutions"
              width={190}
              height={54}
              priority
              className="h-11 w-auto sm:h-[52px]"
            />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            <Link
              href="/"
              className="rounded-full px-4 py-2 text-[14.5px] font-medium text-slate-heading/75 transition-colors hover:text-slate-heading"
            >
              Home
            </Link>

            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setServicesOpen((v) => !v)}
                onMouseEnter={() => setServicesOpen(true)}
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                className="flex items-center gap-1 rounded-full px-4 py-2 text-[14.5px] font-medium text-slate-heading/75 transition-colors hover:text-slate-heading"
              >
                Services
                <ChevronDown className={cn("size-3.5 transition-transform duration-300", servicesOpen && "rotate-180")} />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    onMouseLeave={() => setServicesOpen(false)}
                    className="absolute left-1/2 top-full mt-2 w-[340px] -translate-x-1/2 rounded-xl2 border border-slate-heading/8 bg-white p-2.5 shadow-card-hover"
                  >
                    {SERVICES_NAV.map((service) => (
                      <Link
                        key={service.href}
                        href={service.href}
                        className="block rounded-xl px-4 py-3 transition-colors hover:bg-teal-50"
                      >
                        <p className="text-[14.5px] font-semibold text-slate-heading">{service.label}</p>
                        <p className="mt-0.5 text-[13px] text-slate">{service.description}</p>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {MAIN_NAV.slice(1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-[14.5px] font-medium text-slate-heading/75 transition-colors hover:text-slate-heading"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button href="/contact" size="md">
              Book a call
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="flex size-11 items-center justify-center rounded-full text-slate-heading transition-colors lg:hidden"
          >
            <Menu className="size-6" />
          </button>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
