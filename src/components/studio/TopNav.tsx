import { useEffect, useState } from "react";
import { RollText } from "./RollText";

const links = [
  { href: "#about", label: "About" },
  { href: "#record", label: "Experience" },
  { href: "#works", label: "Works" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Connect" },
];

// Transparent over the hero; once you scroll, it becomes a frosted paper bar
// so it never sits on top of the content. It tucks away while scrolling down
// and comes back as soon as you scroll up.
export function TopNav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 40);
        if (Math.abs(y - lastY) > 6) {
          setHidden(y > lastY && y > window.innerHeight * 0.6);
          lastY = y;
        }
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = links.map((l) => document.getElementById(l.href.slice(1))).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  return (
    <header className={`topnav ${scrolled ? "is-scrolled" : ""} ${hidden ? "is-hidden" : ""}`} onFocus={() => setHidden(false)}>
      <a href="#top" className="wordmark" aria-label="Phaneendra Yeminedi, back to top">
        Phaneendra
        <br />
        Yeminedi
      </a>
      <nav aria-label="Sections">
        {links.map((l) => (
          <a key={l.href} href={l.href} className={active === l.href ? "is-active" : ""} aria-current={active === l.href ? "true" : undefined}>
            <RollText>{l.label}</RollText>
          </a>
        ))}
      </nav>
    </header>
  );
}
