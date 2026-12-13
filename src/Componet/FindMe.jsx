const profiles = [
  {
    name: "GitHub",
    description: "Source code & repositories",
    href: "",
    external: true,
  },
  {
    name: "LinkedIn",
    description: "Professional network",
    href: "https://linkedin.com/",
    external: true,
  },
  {
    name: "WhatsApp",
    description: "+880 1893 563499",
    href: "https://wa.me/8801893563499",
    external: true,
  },
  {
    name: "Email",
    description: "sujoykarmaker19@email.com",
    href: "mailto:sujoykarmaker19@email.com",
  },
   {
    name: "Facebook",
    description: "Sujoy Karmaker Santo",
    href: "https://www.facebook.com/su.ja.ya.785847",
   
  },
    {
    name: "Instagram",
    description: "Sujoy Karmaker Santo",
    href: "https://www.facebook.com/su.ja.ya.785847",
   
  },
];

const FindMe = () => (
  <section className="find-me-section" id="find-me">
    <div className="find-me-container">
      <div className="find-me-heading">
        <p className="find-me-eyebrow">Find Me Online</p>
        <h2 className="find-me-title">
          Links &amp; <span>profiles</span>
        </h2>
        <p className="find-me-description">
          Connect with me, explore my work, or get in touch.
        </p>
      </div>

      <div className="find-me-grid">
        {profiles.map((profile) => (
          <a
            className="find-me-card"
            href={profile.href}
            key={profile.name}
            target={profile.external ? "_blank" : undefined}
            rel={profile.external ? "noreferrer" : undefined}
          >
            <span>
              <strong>{profile.name}</strong>
              <small>{profile.description}</small>
            </span>
            <span className="find-me-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        ))}
      </div>
    </div>
  </section>
);

export default FindMe;
