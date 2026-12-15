import { Link } from "wouter";
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { useCookieConsent } from "@/contexts/CookieConsentContext";
import { trackEvent } from "@/lib/analytics";
import { useLanguage } from "@/lib/i18n";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { openSettings } = useCookieConsent();
  const { messages } = useLanguage();

  return (
    <footer className="bg-transparent dark:bg-card border-t border-border/40 pt-16 pb-8">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <Link href="/">
              <a className="group relative flex items-center shrink-0 mb-4 w-max">
                <img 
                  src="/logo/vectorised-760f92c0.svg" 
                  alt="OMAR Logo" 
                  className="h-6 md:h-7 w-auto shrink-0 invert dark:invert-0" 
                />
                <img 
                  src="/logo/on%20hover.svg" 
                  alt="OMAR Logo Hover" 
                  className="absolute left-0 top-0 h-6 md:h-7 w-auto transition-opacity duration-300 opacity-0 group-hover:opacity-100 invert hue-rotate-180 dark:invert-0 dark:hue-rotate-0" 
                />
              </a>
            </Link>
            <p className="text-muted-foreground max-w-md mb-6">
              {messages.footer.description}
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.linkedin.com/in/omar-abdelgani/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                onClick={() => trackEvent("social_click", { location: "footer", network: "linkedin" })}
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://github.com/omarabdulghani/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                onClick={() => trackEvent("social_click", { location: "footer", network: "github" })}
              >
                <Github size={20} />
              </a>
              <a
                href="mailto:omarabdulgh@gmail.com"
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                onClick={() => trackEvent("contact_link_click", { location: "footer", method: "email" })}
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-heading font-bold text-lg mb-6">{messages.footer.quickLinks}</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/">
                  <a className="text-muted-foreground hover:text-primary transition-colors" onClick={() => trackEvent("nav_click", { location: "footer", destination: "/" })}>{messages.footer.home}</a>
                </Link>
              </li>
              <li>
                <Link href="/about">
                  <a className="text-muted-foreground hover:text-primary transition-colors" onClick={() => trackEvent("nav_click", { location: "footer", destination: "/about" })}>{messages.footer.aboutMe}</a>
                </Link>
              </li>
              <li>
                <Link href="/portfolio">
                  <a className="text-muted-foreground hover:text-primary transition-colors" onClick={() => trackEvent("nav_click", { location: "footer", destination: "/portfolio" })}>{messages.footer.portfolio}</a>
                </Link>
              </li>
              <li>
                <Link href="/skills">
                  <a className="text-muted-foreground hover:text-primary transition-colors" onClick={() => trackEvent("nav_click", { location: "footer", destination: "/skills" })}>{messages.footer.skillsExpertise}</a>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <a className="text-muted-foreground hover:text-primary transition-colors" onClick={() => trackEvent("nav_click", { location: "footer", destination: "/contact" })}>{messages.footer.contact}</a>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-bold text-lg mb-6">{messages.footer.contact}</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin size={20} className="text-primary shrink-0 mt-1" />
                {/* Desktop Map Location Link */}
                <a 
                  href="https://maps.app.goo.gl/rbMun3x4J7NGmnP17" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hidden md:inline hover:text-foreground transition-colors"
                  onClick={() => trackEvent("contact_link_click", { location: "footer", method: "map_location" })}
                >
                  {messages.footer.cityCountry}
                </a>
                {/* Mobile Map Location Link */}
                <a 
                  href="https://www.google.com/maps/place/Amstelveen/@52.2862169,4.85211,11z/data=!4m6!3m5!1s0x47c5e1d0cb4f622f:0x5c353213b0ca77a9!8m2!3d52.3114207!4d4.870087!16s%2Fg%2F11bc5h1s0g?g_ep=Eg1tbF8yMDI2MDcyOF8wIOC7DCoASAJQAg%3D%3D" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline md:hidden hover:text-foreground transition-colors"
                  onClick={() => trackEvent("contact_link_click", { location: "footer", method: "map_location" })}
                >
                  {messages.footer.cityCountry}
                </a>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Phone size={20} className="text-primary shrink-0" />
                <a href="tel:+31636495599" className="hover:text-foreground transition-colors" onClick={() => trackEvent("contact_link_click", { location: "footer", method: "phone" })}>
                  <span dir="ltr" className="inline-block">+31 6364 9 55 99</span>
                </a>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Mail size={20} className="text-primary shrink-0" />
                <a href="mailto:omarabdulgh@gmail.com" className="hover:text-foreground transition-colors" onClick={() => trackEvent("contact_link_click", { location: "footer", method: "email" })}>
                  omarabdulgh@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/40 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>&copy; {currentYear} Omar Abdulghani. {messages.footer.rightsReserved}</p>
          <div className="flex flex-col items-center gap-2 md:flex-row md:gap-5">
            <button
              type="button"
              className="hover:text-foreground transition-colors"
              onClick={openSettings}
            >
              {messages.footer.cookieSettings}
            </button>
            <p>{messages.footer.builtWith}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

