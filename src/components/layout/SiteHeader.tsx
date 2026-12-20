"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { Wordmark } from "@/components/brand/Wordmark";
import { mainNav, site } from "@/content/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const { count } = useCart();
  const [scrolled, setScrolled] = useState(false);
  // Menu is "open for" a specific path, so navigating closes it without an effect.
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === pathname;
  const setOpen = (next: boolean | ((o: boolean) => boolean)) =>
    setOpenFor((cur) => {
      const was = cur === pathname;
      const value = typeof next === "function" ? next(was) : next;
      return value ? pathname : null;
    });

  const overHero = pathname === "/";
  // Transparent + light text only while over the dark homepage hero.
  const transparent = overHero && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenFor(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,color,border-color] duration-500 ease-[var(--ease-arch)]",
          "border-b",
          transparent
            ? "border-transparent bg-transparent text-ivory"
            : open
              ? "border-ivory/15 bg-charcoal text-ivory"
              : "border-charcoal/10 bg-ivory/95 text-charcoal backdrop-blur-sm",
        )}
        style={{ height: "var(--header-h)" }}
      >
        <div className="container-arch flex h-full items-center justify-between">
          <Wordmark />

          <nav aria-label="Primary" className="hidden items-center gap-10 lg:flex">
            {mainNav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn("label py-2 link-draw", active ? "[background-size:100%_1px]" : "[background-size:0%_1px]")}
                  style={{ backgroundPosition: "0 100%" }}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/get-a-quote"
              className={cn(
                "label border px-5 py-3 transition-colors duration-300",
                transparent
                  ? "border-ivory/50 hover:bg-ivory hover:text-charcoal"
                  : "border-charcoal/40 hover:bg-charcoal hover:text-ivory",
              )}
            >
              Get a Quote
            </Link>
            {count > 0 && (
              <Link href="/cart" aria-label={`Cart, ${count} item${count > 1 ? "s" : ""}`} className="relative p-2">
                <ShoppingBag className="size-5" strokeWidth={1.4} />
                <span className="tabular absolute -right-0.5 -top-0.5 grid size-4 place-items-center rounded-full bg-forest text-[0.6rem] font-semibold text-white">{count}</span>
              </Link>
            )}
          </nav>

          {count > 0 && (
            <Link href="/cart" aria-label={`Cart, ${count} item${count > 1 ? "s" : ""}`} className="relative ml-auto mr-2 p-2 lg:hidden">
              <ShoppingBag className="size-5" strokeWidth={1.4} />
              <span className="tabular absolute -right-0.5 -top-0.5 grid size-4 place-items-center rounded-full bg-forest text-[0.6rem] font-semibold text-white">{count}</span>
            </Link>
          )}
          <button
            type="button"
            className="-mr-2 p-2 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-6" strokeWidth={1.25} /> : <Menu className="size-6" strokeWidth={1.25} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="on-dark fixed inset-0 z-40 flex flex-col bg-charcoal pt-[var(--header-h)] text-ivory lg:hidden"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <nav aria-label="Mobile" className="container-arch flex flex-1 flex-col justify-center gap-1 pb-10">
              {[{ label: "Home", href: "/" }, ...mainNav, { label: "Resources", href: "/resources" }, { label: "Get a Quote", href: "/get-a-quote" }, { label: "Contact", href: "/contact" }].map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-ivory/10"
                >
                  <Link href={item.href} className="display block py-2.5 text-[2.1rem]">
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="container-arch pb-8">
              <p className="label text-stone">{site.descriptor}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
