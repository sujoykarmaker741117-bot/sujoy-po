import profileImage from "../img/me.jpeg";

const Footer = () => (
  <footer className="site-footer">
    <a className="footer-to-top" href="#home" aria-label="Back to top">
      ↑
    </a>
    <div className="footer-content">
      <div className="footer-top">
        <section className="footer-profile" aria-label="About me">
          <div className="footer-identity">
            <img src={profileImage} alt="Sujoy Karmaker Santo" />
            <a className="footer-brand" href="#home">
              Sujoy Karmaker Santo
            </a>
          </div>
          <p className="footer-meta">Full Stack developer · Bangladesh</p>
          <p className="footer-description">
             build reliable web applications, clean backend architectures, and practical AI tools. Focused on writing maintainable code, sound database design, and shipping software that works.
          </p>
        </section>

        <nav className="footer-column" aria-label="Footer sections">
          <h2 className="footer-heading">Sections</h2>
          <a href="#about">About Me</a>
          <a href="#work">Projects</a>
          <a href="#certificates">Certificates</a>
          <a href="#education">Education</a>
          <a href="#exploring">Currently Exploring</a>
        </nav>

        <div className="footer-column" id="media-links">
          <h2 className="footer-heading">Connect</h2>
          <a href="mailto:sujoykarmaker19@email.com">
            sujoykarmaker19@email.com <span aria-hidden="true">↗</span>
          </a>
          <a href="tel:+8801893563499">
            +8801893563499 <span aria-hidden="true">↗</span>
          </a>
          <a href="#contact">Contact Us</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copyright">
          &copy; {new Date().getFullYear()} Sujoy Karmaker Santo. All rights reserved.
        </p>
        <nav className="footer-bottom-nav" aria-label="Quick links">
          <a href="#about">About</a>
          <span aria-hidden="true">·</span>
          <a href="#work">Projects</a>
          <span aria-hidden="true">·</span>
          <a href="#certificates">Certificates</a>
          <span aria-hidden="true">·</span>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </div>
  </footer>
);

export default Footer;
