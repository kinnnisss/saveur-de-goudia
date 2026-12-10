"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import { BookOpen, CalendarDays, Home, MapPin, Utensils } from "lucide-react";
import { Dialog } from "@/components/ui/dialog";
import { navigation } from "@/lib/site";

const links = [...navigation, { href: "/#contact", label: "Contact" }];
const icons = { "/": Home, "/menu": Utensils, "/#formules": CalendarDays, "/#histoire": BookOpen, "/#contact": MapPin };

/** The drawer only needs to identify the visible section when it is opened. */
function currentSection() {
  const header = document.querySelector(".site-header");
  const threshold = (header?.getBoundingClientRect().bottom ?? 64) + 32;
  let active = "/";
  let closestTop = -Infinity;
  for (const link of links) {
    const top = document.getElementById(link.href.split("#")[1] ?? "accueil")?.getBoundingClientRect().top;
    if (top !== undefined && top <= threshold && top > closestTop) {
      active = link.href;
      closestTop = top;
    }
  }
  return active;
}

export function MobileNavigation({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const [activeHref, setActiveHref] = useState("/");

  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => setActiveHref(pathname.startsWith("/menu") ? "/menu" : pathname === "/" ? currentSection() : ""));
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => { if (desktop.matches) onClose(); };
    desktop.addEventListener("change", closeOnDesktop);
    closeOnDesktop();
    return () => {
      cancelAnimationFrame(frame);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open, onClose, pathname]);

  function navigate(event: MouseEvent<HTMLAnchorElement>, href: string) {
    // Preserve native fragment URLs, history and modified-click behaviour.
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const destination = pathname === "/" && href.includes("#") ? document.getElementById(href.split("#")[1]) : null;
    destination?.setAttribute("tabindex", "-1");
    onClose();
    requestAnimationFrame(() => destination?.focus({ preventScroll: true }));
  }

  return (
    <Dialog open={open} title="Menu de navigation" id="mobile-navigation" onClose={onClose} navigation
      heading={<div className="mobile-navigation-brand"><Image src="/brand/logo-goudia.png" alt="Les Saveurs de Goudia" width={76} height={76} sizes="76px" /><div>Cuisine de famille<span>Dakar, Sénégal</span></div></div>}>
      <div className="mobile-navigation-body">
        <div className="mobile-navigation-intro"><p>Bienvenue chez Goudia.</p><span>Le plaisir de se retrouver.</span></div>
        <nav aria-label="Navigation mobile">
          <ul className="mobile-navigation-links">{links.map((link) => {
            const Icon = icons[link.href as keyof typeof icons];
            const active = activeHref === link.href;
            return <li key={link.href}><Link href={link.href} onClick={(event) => navigate(event, link.href)} aria-current={active ? "location" : undefined}>
              <Icon size={21} strokeWidth={1.6} aria-hidden="true" /><span>{link.label}</span>
              {active && <span className="mobile-navigation-indicator" aria-hidden="true" />}
            </Link></li>;
          })}</ul>
        </nav>
        <div className="mobile-navigation-footer"><p>Un héritage, une passion,<br />des saveurs.</p><span>Version de démonstration<br />Aucune commande réelle</span></div>
      </div>
    </Dialog>
  );
}
