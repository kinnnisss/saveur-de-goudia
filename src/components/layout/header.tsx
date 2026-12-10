"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import {
  CalendarDays,
  Home,
  Menu,
  ShoppingBag,
  UserRound,
  Utensils,
} from "lucide-react";
import { navigation } from "@/lib/site";
import { useDemo } from "@/features/cart/demo-provider";

export function Header() {
  const pathname = usePathname();
  const inMenu = pathname.startsWith("/menu");
  const { count, panel, openPanel } = useDemo();
  const bottomNavRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = bottomNavRef.current;
    if (!nav) return;
    const root = document.documentElement;
    // Reserve the actual height when labels wrap or safe-area insets change.
    // The measured token never sizes the bar itself, avoiding resize loops.
    const observer = new ResizeObserver(([entry]) => {
      const height = entry.borderBoxSize?.[0]?.blockSize ?? nav.getBoundingClientRect().height;
      root.style.setProperty("--bottom-nav-occupied-height", `${Math.ceil(height)}px`);
    });
    observer.observe(nav);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--bottom-nav-occupied-height");
    };
  }, []);
  const openAccount = () =>
    openPanel({
      title: "Un espace pour vous, bientôt",
      description:
        "Le compte client sera disponible dans une prochaine phase. Pour cette visite, découvrez le menu et essayez le panier de démonstration sans créer de compte.",
    });
  const cartLabel = `Ouvrir le panier démo, ${count} article${count > 1 ? "s" : ""}`;
  return (
    <>
      <div className="announcement">
        <div className="container announcement-inner">
          <p className="announcement-location">Une cuisine de famille · Dakar, Sénégal</p>
          <p>Sur place <span>·</span> À emporter <span>·</span> Livraison à Dakar</p>
        </div>
      </div>
      <header className={`site-header${pathname !== "/" ? " site-header--inner" : ""}`}>
        <div className="container header-inner">
          <button
            type="button"
            className="icon-button mobile-menu-button"
            aria-label="Ouvrir la navigation"
            aria-expanded={panel === "menu"}
            aria-controls="mobile-navigation"
            aria-haspopup="dialog"
            onClick={() => openPanel("menu")}
          >
            <Menu size={24} />
          </button>
          <Link
            href="/"
            className="brand"
            aria-label="Les Saveurs de Goudia — accueil"
          >
            <Image
              src="/brand/logo-goudia.png"
              width={76}
              height={76}
              alt="Les Saveurs de Goudia"
              loading="eager"
              sizes="(min-width: 1024px) 76px, 62px"
            />
            <span className="brand-caption">
              Cuisine de famille
              <br />
              <span>Dakar, Sénégal</span>
            </span>
          </Link>
          <nav className="desktop-nav" aria-label="Navigation principale">
            {navigation.map((link) => (
              <Link key={link.href} href={link.href} aria-current={link.href === "/menu" && inMenu ? "location" : link.href === "/" && pathname === "/" ? "page" : undefined}>
                {link.label}
              </Link>
            ))}
            <Link href="/#contact">Contact</Link>
          </nav>
          <div className="header-actions">
            <button
              type="button"
              className="icon-button account-button"
              aria-label="Compte client — prochainement"
              aria-haspopup="dialog"
              onClick={openAccount}
            >
              <UserRound size={22} />
            </button>
            <button
              type="button"
              className="cart-trigger"
              aria-label={cartLabel}
              aria-haspopup="dialog"
              onClick={() => openPanel("cart")}
            >
              <ShoppingBag size={21} />
              <span className="cart-label">Panier</span>
              <span className="cart-count">{count}</span>
            </button>
          </div>
        </div>
      </header>
      <nav ref={bottomNavRef} className="bottom-nav" aria-label="Navigation rapide">
        <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>
          <Home size={20} />
          <span>Accueil</span>
        </Link>
        <Link href="/menu" aria-current={inMenu ? "location" : undefined}>
          <Utensils size={20} />
          <span>Menu</span>
        </Link>
        <Link href="/#formules">
          <CalendarDays size={20} />
          <span>Formules</span>
        </Link>
        <Link
          href="/panier"
          aria-label={cartLabel}
          aria-current={pathname === "/panier" ? "page" : pathname.startsWith("/commande/") ? "location" : undefined}
        >
          <span className="bottom-cart">
            <ShoppingBag size={20} />
            {count > 0 && <span className="bottom-count">{count}</span>}
          </span>
          <span>Panier</span>
        </Link>
        <button
          type="button"
          aria-label="Compte client — prochainement"
          aria-haspopup="dialog"
          onClick={openAccount}
        >
          <UserRound size={20} />
          <span>Compte</span>
        </button>
      </nav>
    </>
  );
}
