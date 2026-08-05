"use client";

import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { MAIN_NAV, SERVICES_NAV } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[60] bg-white lg:hidden"
        >
          <div className="container-page flex h-full flex-col overflow-y-auto py-6">
            <div className="flex items-center justify-between">
              <Image src="/logo/logo-horizontal.png" alt="GenieApps" width={140} height={40} className="h-9 w-auto" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="flex size-11 items-center justify-center rounded-full bg-slate-heading/5 text-slate-heading"
              >
                <X className="size-5" />
              </button>
            </div>

            <nav className="mt-10 flex flex-col gap-1">
              <Link href="/" onClick={onClose} className="py-3 font-display text-2xl font-bold text-slate-heading">
                Home
              </Link>

              <div className="mt-2 border-t border-slate-heading/10 pt-4">
                <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-teal-600">Services</p>
                <div className="mt-3 flex flex-col gap-1">
                  {SERVICES_NAV.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      onClick={onClose}
                      className="py-2.5 font-display text-xl font-semibold text-slate-heading/90"
                    >
                      {service.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-4 border-t border-slate-heading/10 pt-4">
                {MAIN_NAV.slice(1).map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className="block py-3 font-display text-2xl font-bold text-slate-heading"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </nav>

            <div className="mt-auto pt-10">
              <Button href="/contact" size="lg" className="w-full">
                Book a call
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
