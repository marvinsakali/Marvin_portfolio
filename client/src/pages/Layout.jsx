import { Link, Outlet, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Mail, MapPin, Menu, Moon, Sun, X } from "lucide-react";
import { siGithub } from "simple-icons";
import { profile, records } from "../lib/portfolio";
import BrandIcon from "../components/BrandIcon";

const pages = [
  ["/", "Home"], ["/projects", "Projects"], ["/work", "Atlas"],
  ["/writing", "Writing"], ["/about", "About"],
];

function Header({ path }) {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === "dark");
  const toggle = useRef(null);
  const current = /^\/(notes|guides)\//.test(path) ? "/writing" : "/" + path.split("/")[1];

  function switchTheme() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    setDark(!dark);
    try { localStorage.setItem("atlas-theme", theme); } catch { /* Storage is optional. */ }
  }

  return (
    <header className="masthead" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current.focus();
      }
    }} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <div className="wrap nav-bar">
        <Link to="/" aria-label="Marvin Sakali home" className="brand" onClick={() => setOpen(false)}>
          <img src={import.meta.env.BASE_URL + "monogram.svg"} alt="" width="45" height="30" />
          <span>Marvin <b>Sakali</b></span>
        </Link>
        <nav aria-label="Main" id="navigation" className={open ? "is-open" : ""}>
          {pages.map(([to, name]) => (
            <Link key={to} to={to} aria-current={current === to ? "page" : undefined}
              onClick={() => setOpen(false)}>{name}</Link>
          ))}
        </nav>
        <div className="actions">
          <a href="#contact" className="talk" onClick={() => setOpen(false)}>Let's talk <ArrowUpRight size={17} /></a>
          <button className="icon-button" onClick={switchTheme} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}>
            {dark ? <Sun size={20} /> : <Moon size={19} />}
          </button>
          <button ref={toggle} className="icon-button menu" aria-controls="navigation" aria-expanded={open}
            aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer id="contact" tabIndex={-1}>
      <div className="wrap">
        <div className="contact-grid">
          <div>
            <h2>Let’s talk.</h2>
            <p>Tell me what your data looks like and what you need it to answer.</p>
          </div>
          <div className="contact-links">
            <a href={"mailto:" + profile.email}><Mail />{profile.email}<ArrowUpRight /></a>
            <a href={profile.github}><BrandIcon icon={siGithub} /> GitHub <ArrowUpRight /></a>
            {profile.linkedin && <a href={profile.linkedin}>LinkedIn <ArrowUpRight /></a>}
          </div>
        </div>
        <div className="colophon">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span><MapPin size={15} /> {profile.location}</span>
          <a href="#top">Back to top <ArrowUp size={16} /></a>
        </div>
      </div>
    </footer>
  );
}

export default function Layout() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const name = records.find((item) => pathname.endsWith("/" + item.slug))?.title
      ?? pages.find(([url]) => url === pathname)?.[1] ?? "Portfolio";
    document.title = pathname === "/" ? "Marvin Sakali | Geospatial Software Engineer" : name + " | Marvin Sakali";
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div id="top">
      <a className="skip" href="#main">Skip to content</a>
      <Header path={pathname} />
      <main id="main" tabIndex={-1}><Outlet /></main>
      <Footer />
    </div>
  );
}
