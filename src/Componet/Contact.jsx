

const Contact = () => {
  const handlePointerMove = (event) => {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    const target = event.currentTarget;

    target.style.setProperty("--info-tilt-x", `${-y * 4}deg`);
    target.style.setProperty("--info-tilt-y", `${x * 4}deg`);
    target.style.setProperty("--info-shift-x", `${-x * 6}px`);
    target.style.setProperty("--info-shift-y", `${-y * 6}px`);
    target.style.setProperty("--form-tilt-x", `${-y * 4}deg`);
    target.style.setProperty("--form-tilt-y", `${x * 4}deg`);
    target.style.setProperty("--form-shift-x", `${x * 6}px`);
    target.style.setProperty("--form-shift-y", `${y * 6}px`);
  };

  const resetPointerMove = (event) => {
    const target = event.currentTarget;

    for (const property of [
      "--info-tilt-x",
      "--info-tilt-y",
      "--info-shift-x",
      "--info-shift-y",
      "--form-tilt-x",
      "--form-tilt-y",
      "--form-shift-x",
      "--form-shift-y",
    ]) {
      target.style.removeProperty(property);
    }
  };

  return (
    <section
      className="contact-section"
      id="contact"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointerMove}
    >
      <div className="contact-container">

        <div className="contact-heading">
          <span className="contact-subtitle">GET IN TOUCH</span>
          <h2>Let's Work <span>Together</span></h2>
          <p>
            Have a project in mind or want to work together?
            Feel free to contact me.
          </p>
        </div>

        <div className="contact-content">

          <div className="contact-info">
            <h3>Contact Information</h3>
            <p className="contact-text">
              I'm always open to discussing new projects,
              creative ideas or opportunities.
            </p>

            <div className="contact-item">
              <div className="contact-icon">✉</div>
              <div>
                <span>Email</span>
                <a href="mailto:sujoykarmaker19@email.com">sujoykarmaker19@email.com</a>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">📞</div>
              <div>
                <span>Number</span>
                <a href="tel:+8801893563499">+8801893563499</a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">⌖</div>
              <div>
                <span>Location</span>
                <p>Bangladesh</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">↗</div>
              <div>
                <span>Website</span>
                <a href="https://github.com/" target="_blank" rel="noreferrer">
                  GitHub Profile
                </a>
              </div>
            </div>

            <div className="contact-socials">
              <a href="https://github.com/" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                id="name"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Your Email</label>
              <input
                type="email"
                id="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                placeholder="Subject"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                rows="5"
                placeholder="Write your message..."
                required
              ></textarea>
            </div>

            <button type="submit" className="contact-btn">
              Send Message <span>↗</span>
            </button>
          </form>

        </div>
      </div>
    </section>
  );
};

export default Contact;
