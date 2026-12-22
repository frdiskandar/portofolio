import { useState } from "react";
import { motion as M } from "motion/react";
import { Globe } from "lucide-react";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { Link } from "react-scroll";
import { useLanguage } from "../context/language";
import { translations } from "../constants/translations";

function LanguageToggle() {
  const { lang, toggleLang } = useLanguage();
  const label = translations[lang].nav.switchLangLabel;

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={label}
      title={label}
      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-neutral-300 transition-colors hover:border-white/20 hover:bg-white/10 hover:text-white cursor-pointer"
    >
      <Globe className="size-3.5 text-aqua" />
      <span
        className={
          lang === "id" ? "font-semibold text-white" : "text-neutral-500"
        }
      >
        ID
      </span>
      <span className="text-neutral-600">/</span>
      <span
        className={
          lang === "en" ? "font-semibold text-white" : "text-neutral-500"
        }
      >
        EN
      </span>
    </button>
  );
}

function Navigation({ onNavigate }) {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const { lang } = useLanguage();
  const t = translations[lang].nav;

  const navItems = [
    { key: "home", label: t.home, target: "home" },
    { key: "about", label: t.about, target: "about" },
    { key: "portfolio", label: t.portfolio, to: "/portofolio" },
    { key: "contact", label: t.contact, target: "footer" },
  ];

  return (
    <ul className="nav-ul">
      {navItems.map(({ key, label, target, to }) => (
        <li key={key} className="nav-li">
          {to ? (
            <RouterLink className="nav-link" to={to} onClick={onNavigate}>
              {label}
            </RouterLink>
          ) : isHome ? (
            <Link
              className="nav-link"
              to={target}
              smooth={true}
              duration={500}
              onClick={onNavigate}
            >
              {label}
            </Link>
          ) : (
            <RouterLink
              className="nav-link"
              to="/"
              state={{ scrollTo: target }}
              onClick={onNavigate}
            >
              {label}
            </RouterLink>
          )}
        </li>
      ))}
    </ul>
  );
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <div className="fixed inset-x-0 top-0 z-20 w-full backdrop-blur-lg bg-primary/40">
      <div className="mx-auto c-space max-w-7xl">
        <div className="flex items-center justify-between py-2 sm:py-0">
          <RouterLink
            to="/"
            className="text-xl font-bold transition-colors text-neutral-400 hover:text-white"
            onClick={closeMenu}
          >
            Frdiskandar
          </RouterLink>

          <div className="flex items-center gap-3 sm:hidden">
            <LanguageToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex cursor-pointer text-neutral-400 hover:text-white focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              <img
                src={isOpen ? "/assets/close.svg" : "/assets/menu.svg"}
                className="w-6 h-6"
                alt="toggle"
              />
            </button>
          </div>

          <div className="hidden sm:flex sm:items-center sm:gap-6">
            <nav>
              <Navigation onNavigate={closeMenu} />
            </nav>
            <LanguageToggle />
          </div>
        </div>
      </div>

      {isOpen && (
        <M.div
          className="block overflow-hidden text-center sm:hidden"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ maxHeight: "100vh" }}
          transition={{ duration: 1 }}
        >
          <nav className="pb-5">
            <Navigation onNavigate={closeMenu} />
          </nav>
        </M.div>
      )}
    </div>
  );
};

export default Navbar;
