"use client";

import Link from "next/link";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { useEffect, useState } from "react";

export const Header = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 50) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <div
      className={`fixed z-50 pt-8 md:pt-14 top-0 left-0 w-full transition-transform duration-300 ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <header className="flex items-center justify-between container">
        <Link href="/" className="ml-4 md:ml-8">
          <Logo className="w-[220px] md:w-[280px]" />
        </Link>
        <nav className="flex max-lg:hidden absolute left-1/2 -translate-x-1/2 items-center justify-center gap-x-10">
          {["Our Story", "Team", "How We Operate", "Portfolio", "Contact"].map((item) => {
            const href =
              item === "Our Story" ? "/main-site/our-story" :
              item === "Team" ? "/main-site/team" :
              item === "How We Operate" ? "/main-site/how-we-operate" :
              item === "Portfolio" ? "/main-site/portfolio" :
              item === "Contact" ? "/main-site/contact" :
              `#${item.toLowerCase()}`;

            return (
              <Link
                className="uppercase inline-block font-mono text-foreground/60 hover:text-foreground/100 duration-150 transition-colors ease-out"
                href={href}
                key={item}
              >
                {item}
              </Link>
            );
          })}
        </nav>
        <MobileMenu />
      </header>
    </div>
  );
};
