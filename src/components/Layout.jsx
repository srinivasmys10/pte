import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, ArrowUpRight, CalendarDays, Menu, X } from "lucide-react";
import {
  daysUntil,
  formatShortDate,
  sprintDayFor,
  useExamDate,
  useScrollProgress,
} from "../lib/hooks.js";

const NAV_ITEMS = [
  { to: "/", label: "Overview", end: true },
  { to: "/plan", label: "10-day plan" },
  { to: "/speaking", label: "Speaking" },
  { to: "/writing", label: "Writing" },
  { to: "/reading", label: "Reading" },
  { to: "/listening", label: "Listening" },
  { to: "/mocks", label: "Mock lab" },
  { to: "/english", label: "English" },
];

export function themeForPath(pathname) {
  if (pathname.startsWith("/english")) return "english";
  if (pathname.startsWith("/mocks") || pathname.startsWith("/drills")) return "exam";
  if (pathname.startsWith("/speaking")) return "speaking";
  if (pathname.startsWith("/writing")) return "writing";
  if (pathname.startsWith("/reading")) return "reading";
  if (pathname.startsWith("/listening")) return "listening";
  if (pathname.startsWith("/plan")) return "plan";
  if (pathname.startsWith("/sources")) return "sources";
  return "home";
}

export function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [examDate] = useExamDate();
  const location = useLocation();
  const theme = themeForPath(location.pathname);
  const isEnglish = theme === "english";
  const progress = useScrollProgress();
  const day = sprintDayFor(examDate);
  const countdown = daysUntil(examDate);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const planLabel =
    day !== null
      ? `Day ${day} of 10`
      : countdown > 10
        ? `${countdown} days out`
        : countdown >= 0
          ? "Exam window"
          : "Plan a retake";

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="site-header__inner">
          <Link to="/" className="brand" aria-label="Superior Sprint — home">
            <BrandMark />
            <span className="brand__text">
              <strong>Superior Sprint</strong>
              <small>
                {isEnglish
                  ? "Everyday English · speaking + writing"
                  : "PTE Academic · 10 days"}
              </small>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `desktop-nav__link${isActive ? " is-active" : ""}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            {!isEnglish && (
              <Link to="/plan" className="day-chip" title="Open the 10-day planner">
                <CalendarDays size={14} strokeWidth={1.9} />
                <span>{planLabel}</span>
                <em>{formatShortDate(examDate)}</em>
              </Link>
            )}
            {isEnglish ? (
              <Link to="/" className="btn btn--small btn--ink header-cta">
                PTE sprint <ArrowUpRight size={15} />
              </Link>
            ) : theme === "plan" || theme === "sources" ? (
              <Link to="/" className="btn btn--small btn--ink header-cta">
                Overview <ArrowUpRight size={15} />
              </Link>
            ) : (
              <Link to="/plan" className="btn btn--small btn--ink header-cta">
                Start plan <ArrowUpRight size={15} />
              </Link>
            )}
            <button
              type="button"
              className="menu-toggle"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu ${open ? "is-open" : ""}`}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile" className="mobile-menu__nav">
          {NAV_ITEMS.map((item, idx) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              tabIndex={open ? 0 : -1}
              className={({ isActive }) =>
                `mobile-menu__link${isActive ? " is-active" : ""}`
              }
            >
              <span className="mono">0{idx}</span>
              {item.label}
              <ArrowUpRight size={22} />
            </NavLink>
          ))}
        </nav>
        <div className="mobile-menu__foot">
          {isEnglish ? (
            <>
              <p>Everyday English · 8-week speaking + writing plan</p>
              <p>General English practice · not a PTE module</p>
            </>
          ) : (
            <>
              <p>
                {planLabel} · Exam {formatShortDate(examDate)}
              </p>
              <p>PTE Academic · Superior English targets 88 / 85 / 70 / 69</p>
            </>
          )}
        </div>
      </div>
    </>
  );
}

function Footer() {
  const location = useLocation();
  const isEnglish = themeForPath(location.pathname) === "english";

  if (isEnglish) {
    return (
      <footer className="site-footer site-footer--english">
        <div className="container">
          <div className="site-footer__top">
            <div className="site-footer__pitch">
              <p className="eyebrow eyebrow--light">Everyday English</p>
              <h2>
                Small loop.
                <br />
                <em>Real words.</em>
              </h2>
              <Link to="/english?go=start" className="btn btn--lime btn--large">
                Start today <ArrowRight size={18} />
              </Link>
            </div>
            <div className="site-footer__cols">
              <div>
                <p className="site-footer__label">Practice</p>
                <Link to="/english?go=loop">The daily loop</Link>
                <Link to="/english?go=daily">Daily routine</Link>
                <Link to="/english?go=upgrade">Good / nice decoder</Link>
                <Link to="/english?go=sentences">Everyday sentences</Link>
                <Link to="/english?go=feedback">Feedback prompts</Link>
              </div>
              <div>
                <p className="site-footer__label">Plan</p>
                <Link to="/english?go=phrase-bank">Phrase bank</Link>
                <Link to="/english?go=roadmap">8-week arc</Link>
                <Link to="/english?go=scorecard">Scorecard</Link>
                <Link to="/english?go=start">Start today</Link>
              </div>
              <div>
                <p className="site-footer__label">PTE Academic</p>
                <Link to="/">Overview</Link>
                <Link to="/plan">10-day plan</Link>
                <Link to="/mocks">Mock Exam Lab</Link>
                <Link to="/sources">Sources &amp; method</Link>
              </div>
            </div>
          </div>
          <div className="site-footer__bottom">
            <p>
              © {new Date().getFullYear()} Superior Sprint. Everyday English is
              an independent practice guide — not a course, assessment, or
              official English level. Progress depends on regular output and
              feedback.
            </p>
            <p className="mono">Speak · Write · Notice · Reuse</p>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__pitch">
            <p className="eyebrow eyebrow--light">The finish line</p>
            <h2>
              Ten days.
              <br />
              <em>Make them count.</em>
            </h2>
            <Link to="/plan" className="btn btn--lime btn--large">
              Open the 10-day plan <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="site-footer__cols">
            <div>
              <p className="site-footer__label">Playbooks</p>
              <Link to="/speaking">Speaking · 88</Link>
              <Link to="/writing">Writing · 85</Link>
              <Link to="/reading">Reading · 70</Link>
              <Link to="/listening">Listening · 69</Link>
            </div>
            <div>
              <p className="site-footer__label">Sprint</p>
              <Link to="/">Overview</Link>
              <Link to="/plan">10-day plan</Link>
              <Link to="/english">Everyday English</Link>
              <Link to="/mocks">Mock Exam Lab</Link>
              <Link to="/mocks?go=drills">26 category drills</Link>
              <Link to="/plan?day=10">Exam-day playbook</Link>
              <Link to="/sources">Sources &amp; method</Link>
            </div>
            <div>
              <p className="site-footer__label">Official sources</p>
              <a
                href="https://pearsonpte.com/pte-academic/test-format/"
                target="_blank"
                rel="noreferrer"
              >
                Pearson test format <ArrowUpRight size={13} />
              </a>
              <a
                href="https://www.pearsonpte.com/content/dam/ELL/pte/pearsonpte/pdfs/pte-academic-pdfs/PTE-Academic-Test-Taker-Score-Guide.pdf"
                target="_blank"
                rel="noreferrer"
              >
                PTE Score Guide 2026 <ArrowUpRight size={13} />
              </a>
              <a
                href="https://immi.homeaffairs.gov.au/help-support/meeting-our-requirements/english-language/superior-english"
                target="_blank"
                rel="noreferrer"
              >
                Home Affairs: Superior English <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </div>
        <div className="site-footer__bottom">
          <p>
            © {new Date().getFullYear()} Superior Sprint. Independent study
            guide — not affiliated with Pearson or the Australian Government.
            Requirements can change; confirm with Home Affairs and your
            migration agent.
          </p>
          <p className="mono">
            L 69 · R 70 · W 85 · S 88 — tests on/after 7 Aug 2025
          </p>
        </div>
      </div>
    </footer>
  );
}

export { Header, Footer };
