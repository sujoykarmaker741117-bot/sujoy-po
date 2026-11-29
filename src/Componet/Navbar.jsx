import { useEffect, useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", icon: "⌂", link: "#home" },
    { name: "About Me", icon: "ⓘ", link: "#about" },
    { name: "Services", icon: "✦", link: "#services" },
    {
      name: "Education and Studies",
      icon: "▤",
      children: [
        { name: "Education", link: "#education" },
        { name: "Certificates", link: "#certificates" },
      ],
    },
    { name: "Work", icon: "▱", link: "#work" },
    { name: "Currently Exploring", icon: "▤", link: "#exploring" },
    { name: "Contact Us", icon: "✉", link: "#contact" },
  ];

  useEffect(() => {
    const closeOnDesktop = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };

    window.addEventListener("resize", closeOnDesktop);
    return () => window.removeEventListener("resize", closeOnDesktop);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="nav-wrapper">
      <div className="navbar">
        <button
          className={`nav-toggle ${menuOpen ? "open" : ""}`}
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`nav-menu ${menuOpen ? "open" : ""}`}>
          {navItems.map((item, index) =>
            item.children ? (
              <details className="nav-dropdown" key={item.name}>
                <summary className="nav-item nav-dropdown-toggle">
                  <span className="nav-icon">{item.icon}</span>
                  {item.name}
                  <span className="nav-chevron">⌄</span>
                </summary>
                <div className="nav-submenu">
                  {item.children.map((child) => (
                    <a
                      href={child.link}
                      key={child.name}
                      onClick={(event) => {
                        const dropdown = event.currentTarget.closest("details");
                        if (dropdown) dropdown.open = false;
                        closeMenu();
                      }}
                    >
                      {child.name}
                    </a>
                  ))}
                </div>
              </details>
            ) : (
              <a
                href={item.link}
                key={item.name}
                className={`nav-item ${index === 0 ? "active" : ""}`}
                onClick={closeMenu}
              >
                <span className="nav-icon">{item.icon}</span>
                {item.name}
              </a>
            ),
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;