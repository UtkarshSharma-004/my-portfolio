import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["projects", "Projects"],
  ["web-development", "Web Engineering"],
  ["intelligence", "Intelligence Lab"],
  ["experience", "Experience"],
  ["about", "About"],
  ["contact", "Contact"],
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("top");

  useEffect(() => {
    const sections = ["top", ...links.map(([id]) => id)]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0.05, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const goTo = (event, id) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <nav className="newspaper-nav" aria-label="Main navigation">
      <div className="newspaper-shell newspaper-nav-inner">
        <a className="nav-brand" href="#top" onClick={(event) => goTo(event, "top")}>
          The Utkarsh Times
        </a>
        <ul className="nav-links">
          {links.map(([id, label]) => (
            <li key={id}>
              <a
                className={active === id ? "active" : ""}
                href={`#${id}`}
                onClick={(event) => goTo(event, id)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <button
          className="nav-mobile-button"
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>
        <ul className={`nav-mobile${open ? " open" : ""}`}>
          {links.map(([id, label]) => (
            <li key={id}>
              <a
                className={active === id ? "active" : ""}
                href={`#${id}`}
                onClick={(event) => goTo(event, id)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
