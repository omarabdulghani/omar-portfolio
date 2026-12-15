import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useTheme } from "@/contexts/ThemeContext";
import { useLiquidGlass } from "@/hooks/useLiquidGlass";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // Home page: true while the header still sits over the dark video hero.
  const [overHomeHero, setOverHomeHero] = useState(true);
  const [menuTop, setMenuTop] = useState(72);
  const [location] = useLocation();
  const { effectiveTheme, toggleTheme, switchable } = useTheme();
  const { language, setLanguage, messages } = useLanguage();
  const isAr = language === "ar";
  const navRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const desktopLetsTalkRef = useRef<HTMLButtonElement>(null);
  const mobileLetsTalkRef = useRef<HTMLButtonElement>(null);

  const { filter: liquidGlassFilter, isSupported: isDesktopNavSupported } = useLiquidGlass(navRef, { blur: 2, chromaticAberration: 2, strength: 50, depth: 6, brightness: 1.1, saturate: 1.5 });
  const { filter: mobileLiquidGlassFilter } = useLiquidGlass(mobileMenuRef, { blur: 2, chromaticAberration: 2, strength: 50, depth: 6, brightness: 1.1, saturate: 1.5 });
  const { filter: desktopLetsTalkLiquidGlassFilter, isSupported: isDesktopLetsTalkSupported } = useLiquidGlass(desktopLetsTalkRef, { blur: 2, chromaticAberration: 2, strength: 50, depth: 6, brightness: 1.1, saturate: 1.5 });
  const { filter: mobileLetsTalkLiquidGlassFilter, isSupported: isMobileLetsTalkSupported } = useLiquidGlass(mobileLetsTalkRef, { blur: 2, chromaticAberration: 2, strength: 50, depth: 6, brightness: 1.1, saturate: 1.5 });

  const desktopLanguageMenuRef = useRef<HTMLDivElement>(null);
  const mobileLanguageMenuRef = useRef<HTMLDivElement>(null);

  const languageOptions = [
    { code: "en" as const, label: "English" },
    { code: "nl" as const, label: "Nederlands" },
    { code: "ar" as const, label: "عربي" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const hero = document.getElementById("home-hero");
      const navBottom = navRef.current?.getBoundingClientRect().bottom ?? 80;
      setOverHomeHero(!!hero && hero.getBoundingClientRect().bottom > navBottom);
    };
    // Re-check after each page change too (the new page may start without scrolling).
    const frame = requestAnimationFrame(handleScroll);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [location]);

  useEffect(() => {
    const updateMenuTop = () => {
      if (navRef.current) {
        setMenuTop(navRef.current.getBoundingClientRect().height);
      }
    };

    updateMenuTop();
    window.addEventListener("resize", updateMenuTop);
    return () => window.removeEventListener("resize", updateMenuTop);
  }, [scrolled, isOpen]);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (
        isLanguageMenuOpen &&
        desktopLanguageMenuRef.current &&
        !desktopLanguageMenuRef.current.contains(event.target as Node) &&
        mobileLanguageMenuRef.current &&
        !mobileLanguageMenuRef.current.contains(event.target as Node)
      ) {
        setIsLanguageMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isLanguageMenuOpen]);

  useEffect(() => {
    setIsOpen(false);
    setIsLanguageMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: messages.nav.home, href: "/" },
    { name: messages.nav.about, href: "/about" },
    { name: messages.nav.portfolio, href: "/portfolio" },
    { name: messages.nav.skills, href: "/skills" },
    { name: messages.nav.contact, href: "/contact" },
  ];
  
  // On the home page the header sits on the dark video hero, so it always uses
  // its dark look there; on other pages it follows the light/dark choice.
  // Once the visitor scrolls past the hero, the header follows the theme again.
  const forceDarkHeader = location === "/" && overHomeHero;

  // `dark:` styles reach only elements inside a `.dark` area, so when the header is
  // forced dark its own surface uses the dark values directly. These are written out
  // in full so Tailwind generates them.
  const glassSurfaceClasses = isDesktopNavSupported
    ? forceDarkHeader
      ? "bg-slate-950/40 border-white/5"
      : "bg-white/90 dark:bg-slate-950/40 border-black/10 dark:border-white/5"
    : forceDarkHeader
      ? "bg-slate-950/80 backdrop-blur-xl border-white/5"
      : "bg-white/85 dark:bg-slate-950/80 backdrop-blur-xl border-black/10 dark:border-white/5";

  // The full-screen phone menu needs a near-solid panel so the page behind
  // never shows through the menu items (on every phone and browser).
  const mobileGlassSurfaceClasses = forceDarkHeader
    ? "bg-slate-950/95 backdrop-blur-2xl border-white/5"
    : "bg-white/95 dark:bg-slate-950/95 backdrop-blur-2xl border-black/10 dark:border-white/5";

  const desktopLetsTalkGlassClasses = isDesktopLetsTalkSupported ? "bg-primary/90 hover:bg-primary dark:bg-primary/50 dark:hover:bg-primary/60" : "bg-primary/90 hover:bg-primary dark:bg-primary/70 dark:hover:bg-primary/80 backdrop-blur-md";
  const mobileLetsTalkGlassClasses = isMobileLetsTalkSupported ? "bg-primary/90 hover:bg-primary dark:bg-primary/50 dark:hover:bg-primary/60" : "bg-primary/90 hover:bg-primary dark:bg-primary/70 dark:hover:bg-primary/80 backdrop-blur-md";

  const languageButtonLabel = language.toUpperCase();

  const handleLanguageSelect = (nextLanguage: "en" | "nl" | "ar") => {
    setLanguage(nextLanguage);
    setIsLanguageMenuOpen(false);
  };

  return (
    <>
      <nav
        ref={navRef}
        className={cn(
          forceDarkHeader && "dark",
          "fixed top-4 left-4 right-4 md:left-6 md:right-6 lg:left-1/2 lg:right-auto lg:-translate-x-1/2 lg:w-[90%] max-w-7xl z-50 transition-all duration-300 rounded-full border px-4 md:px-5 lg:px-6",
          scrolled ? `py-2 shadow-lg ${glassSurfaceClasses}` : `py-4 ${glassSurfaceClasses}`
        )}
        style={
          liquidGlassFilter
            ? { backdropFilter: liquidGlassFilter, WebkitBackdropFilter: liquidGlassFilter }
            : undefined
        }
      >
        <div className="flex items-center justify-between">
          <Link href="/">
            <a className="group relative flex items-center shrink-0">
              {/* <span className="text-2xl font-bold font-heading tracking-tight text-white hover:text-primary transition-colors">OMAR<span className="text-primary">.</span></span> */}
            <img 
              src="/logo/vectorised-760f92c0.svg" 
              alt="OMAR Logo" 
              className="h-5 md:h-6 w-auto shrink-0 invert dark:invert-0" 
            />
            <img 
              src="/logo/on%20hover.svg" 
              alt="OMAR Logo Hover" 
              className="absolute left-0 top-0 h-5 md:h-6 w-auto transition-opacity duration-300 opacity-0 group-hover:opacity-100 invert hue-rotate-180 dark:invert-0 dark:hue-rotate-0" 
            />
          </a>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-3 lg:gap-8">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href}>
                <a
                  className={cn(
                    "text-xs lg:text-sm font-medium transition-all duration-300 px-3 lg:px-4 py-1.5 lg:py-2 rounded-full",
                    location === link.href
                      ? "bg-black/5 text-slate-900 dark:bg-white/10 dark:text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                      : "text-slate-600 hover:text-slate-950 hover:bg-black/5 dark:text-white/70 dark:hover:text-white dark:hover:bg-white/5"
                  )}
                  onClick={() => trackEvent("nav_click", { location: "header_desktop", destination: link.href })}
                >
                  {link.name}
                </a>
              </Link>
            ))}
            <div ref={desktopLanguageMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setIsLanguageMenuOpen((open) => !open)}
                className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:text-slate-950 dark:text-white/80 dark:hover:text-white"
                aria-haspopup="menu"
                aria-expanded={isLanguageMenuOpen}
              >
                <span>{languageButtonLabel}</span>
                <ChevronDown
                  size={16}
                  className={cn("transition-transform duration-200", isLanguageMenuOpen && "rotate-180")}
                />
              </button>
              {isLanguageMenuOpen && (
                <div
                  className={cn(
                    "absolute top-[calc(100%+0.5rem)] z-50 min-w-[150px] rounded-2xl border border-transparent bg-white p-1.5 shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)] backdrop-blur-md space-y-1.5 dark:border-border/40 dark:bg-background",
                    isAr ? "left-0 right-auto" : "right-0"
                  )}
                >
                  {languageOptions.map((option) => (
                    <button
                      key={option.code}
                      type="button"
                      onClick={() => handleLanguageSelect(option.code)}
                      className={cn(
                        "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-colors",
                        language === option.code
                          ? "bg-primary/10 text-primary"
                          : "text-foreground hover:bg-secondary/70"
                      )}
                    >
                      <span>{option.label}</span>
                      <span className="text-xs font-semibold uppercase tracking-wide">{option.code}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

{switchable && (
              <button
                type="button"
                onClick={() => {
                  trackEvent("theme_toggle", { location: "header_desktop", theme: effectiveTheme === "dark" ? "light" : "dark" });
                  toggleTheme();
                }}
                className="rounded-full p-2 text-slate-700 transition-colors hover:bg-black/5 hover:text-slate-950 dark:text-white/80 dark:hover:bg-white/10 dark:hover:text-white"
                aria-label={effectiveTheme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              >
                {effectiveTheme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            )}

            <Link href="/contact">
              <Button
                ref={desktopLetsTalkRef}
                variant="ghost"
                size="sm"
                className={`rounded-full px-4 lg:px-6 text-sm lg:text-base text-primary-foreground shadow-[0_0_20px_-5px_rgba(75,120,216,0.3)] hover:shadow-[0_0_30px_-5px_rgba(75,120,216,0.5)] transition-all duration-300 ${desktopLetsTalkGlassClasses}`}
                style={isDesktopLetsTalkSupported ? { backdropFilter: desktopLetsTalkLiquidGlassFilter, WebkitBackdropFilter: desktopLetsTalkLiquidGlassFilter } : {}}
                onClick={() => trackEvent("cta_click", { location: "header_desktop", label: "lets_talk", destination: "/contact" })}
              >
                {messages.nav.letsTalk}
              </Button>
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="md:hidden flex items-center gap-1">
            <div ref={mobileLanguageMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setIsLanguageMenuOpen((open) => !open)}
                className="inline-flex items-center gap-1 rounded-full px-2 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:text-slate-950 hover:bg-black/5 dark:text-white/80 dark:hover:text-white dark:hover:bg-white/10"
                aria-haspopup="menu"
                aria-expanded={isLanguageMenuOpen}
              >
                <span>{languageButtonLabel}</span>
                <ChevronDown
                  size={16}
                  className={cn("transition-transform duration-200", isLanguageMenuOpen && "rotate-180")}
                />
              </button>
              {isLanguageMenuOpen && (
                <div
                  className={cn(
                    "absolute top-[calc(100%+0.5rem)] z-50 min-w-[150px] rounded-2xl border border-transparent bg-white p-1.5 shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)] backdrop-blur-md space-y-1.5 dark:border-border/40 dark:bg-background",
                    isAr ? "left-0 right-auto" : "right-0"
                  )}
                >
                  {languageOptions.map((option) => (
                    <button
                      key={option.code}
                      type="button"
                      onClick={() => handleLanguageSelect(option.code)}
                      className={cn(
                        "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-colors",
                        language === option.code
                          ? "bg-primary/10 text-primary"
                          : "text-foreground hover:bg-secondary/70"
                      )}
                    >
                      <span>{option.label}</span>
                      <span className="text-xs font-semibold uppercase tracking-wide">{option.code}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

{switchable && (
              <button
                type="button"
                onClick={() => {
                  trackEvent("theme_toggle", { location: "header_mobile", theme: effectiveTheme === "dark" ? "light" : "dark" });
                  toggleTheme();
                }}
                className="rounded-full p-2 text-slate-700 transition-colors hover:bg-black/5 hover:text-slate-950 dark:text-white/80 dark:hover:bg-white/10 dark:hover:text-white"
                aria-label={effectiveTheme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              >
                {effectiveTheme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            )}

            <button
              className="text-slate-900 dark:text-white p-2 transition-colors hover:text-primary"
              onClick={() => {
                if (!isOpen) {
                  trackEvent("mobile_menu_open", { location });
                }
                setIsLanguageMenuOpen(false);
                setIsOpen(!isOpen);
              }}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>
      {isOpen && typeof document !== "undefined" &&
        createPortal(
          <div
            ref={mobileMenuRef}
            className={`fixed inset-x-0 bottom-0 z-40 md:hidden text-foreground ${forceDarkHeader ? "dark" : ""} ${mobileGlassSurfaceClasses}`}
            style={{
              top: "0px",
              ...(mobileLiquidGlassFilter
                ? { backdropFilter: mobileLiquidGlassFilter, WebkitBackdropFilter: mobileLiquidGlassFilter }
                : {}),
            }}
            onWheel={() => setIsOpen(false)}
            onTouchMove={() => setIsOpen(false)}
          >
            <div className="h-full overflow-y-auto">
              <div
                className="container min-h-full flex flex-col items-center justify-center gap-8"
                style={{ paddingTop: "2rem", paddingBottom: "2rem" }}
              >
                {navLinks.map((link) => (
                  <Link key={link.name} href={link.href}>
                    <a
                      className={cn(
                        "text-2xl font-heading font-bold transition-colors hover:text-primary",
                        location === link.href ? "text-primary" : "text-foreground"
                      )}
                      onClick={() => {
                        trackEvent("nav_click", { location: "header_mobile", destination: link.href });
                        setIsOpen(false);
                      }}
                    >
                      {link.name}
                    </a>
                  </Link>
                ))}
                <Link href="/contact">
                  <Button
                    ref={mobileLetsTalkRef}
                    variant="ghost"
                    size="lg"
                    className={`mt-4 rounded-full px-8 text-lg text-primary-foreground shadow-[0_0_20px_-5px_rgba(75,120,216,0.3)] hover:shadow-[0_0_30px_-5px_rgba(75,120,216,0.5)] transition-all duration-300 ${mobileLetsTalkGlassClasses}`}
                    style={isMobileLetsTalkSupported ? { backdropFilter: mobileLetsTalkLiquidGlassFilter, WebkitBackdropFilter: mobileLetsTalkLiquidGlassFilter } : {}}
                    onClick={() => {
                      trackEvent("cta_click", { location: "header_mobile", label: "lets_talk", destination: "/contact" });
                      setIsOpen(false);
                    }}
                  >
                    {messages.nav.letsTalk}
                  </Button>
                </Link>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
