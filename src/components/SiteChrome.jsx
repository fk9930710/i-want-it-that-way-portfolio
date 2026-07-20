import { useEffect, useState } from "react";
import { localeLabels, localeNames } from "../i18n";

export function Header({ route, go, language, setLanguage }) {
  const [languageOpen, setLanguageOpen] = useState(false);

  useEffect(() => setLanguageOpen(false), [route.page, route.section, route.id]);
  useEffect(() => {
    const closeOnEscape = event => event.key === "Escape" && setLanguageOpen(false);
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return <header className="site-header">
    <button className="brand" onClick={() => go("/")}>I WANT IT THAT WAY</button>
    <nav aria-label="Primary navigation">
      <button className={["works", "project"].includes(route.page) ? "current" : ""} onClick={() => go("/works/best")}>WORKS</button>
      <button className={route.page === "about" ? "current" : ""} onClick={() => go("/about")}>ABOUT</button>
      <button className={route.page === "contact" ? "current" : ""} onClick={() => go("/contact")}>CONTACT</button>
      <div className="language-picker" data-i18n-skip>
        <button className="language" aria-label="Change language" aria-haspopup="menu" aria-expanded={languageOpen} onClick={() => setLanguageOpen(open => !open)}>{localeLabels[language]} <span>{languageOpen ? "⌃" : "⌄"}</span></button>
        {languageOpen && <div className="language-popover" role="menu" aria-label="Language">
          {Object.keys(localeNames).map(code => <button key={code} data-lang={code} className={language === code ? "active" : ""} role="menuitemradio" aria-checked={language === code} onClick={() => { setLanguage(code); setLanguageOpen(false); }}><span>{localeLabels[code]}</span><strong>{localeNames[code]}</strong><b>{language === code ? "●" : "○"}</b></button>)}
        </div>}
      </div>
    </nav>
  </header>;
}

export function Footer() {
  return <footer id="contact"><span>© 2026 I WANT IT THAT WAY</span><a className="footer-cta" href="mailto:tellmewhy1203@gmail.com">LET'S MAKE SOMETHING ↗</a><div className="social-links"><a href="https://www.instagram.com/i_need_gods_blessing/" target="_blank" rel="noreferrer">INSTAGRAM ↗</a><a href="https://github.com/fk9930710" target="_blank" rel="noreferrer">GITHUB ↗</a></div></footer>;
}
