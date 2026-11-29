const Navbar = () => {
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

  return (
    <nav className="nav-wrapper">
      <div className="navbar">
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
            >
              <span className="nav-icon">{item.icon}</span>
              {item.name}
            </a>
          ),
        )}
      </div>
    </nav>
  );
};

export default Navbar;