const About = ({ portfolio }) => {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        {/* Heading */}
        <div className="about-heading">
          <span className="section-tag">WHO I AM</span>

          <h2>
            About <span>Me</span>
          </h2>

          <p>
            A little introduction about myself and what I do.
          </p>
        </div>

        {/* Content */}
        <div className="about-grid">

          <div className="about-text">
            <h3>
              Hello! I'm <span>{portfolio.Dev}</span>
            </h3>

            <p>
              I'm a passionate frontend developer interested in
              building modern, responsive and user-friendly
              websites. I enjoy turning ideas into digital
              experiences using web technologies.
            </p>

            <p>
              I work with HTML, CSS, JavaScript and React.
              I'm continuously learning new technologies,
              improving my coding skills and building projects
              to gain practical experience.
            </p>

            <p>
              My goal is to create clean, accessible and
              responsive interfaces while growing as a
              developer.
            </p>
          </div>

          {/* Information Cards */}
          <div className="about-cards">

            <div className="about-card">
              <div className="about-card-icon">⌨</div>
              <h4>Frontend Development</h4>
              <p>
                Building responsive websites with modern
                frontend technologies.
              </p>
            </div>

            <div className="about-card">
              <div className="about-card-icon">✦</div>
              <h4>Creative Design</h4>
              <p>
                Creating clean, simple and user-friendly
                interfaces.
              </p>
            </div>

            <div className="about-card">
              <div className="about-card-icon">↗</div>
              <h4>Continuous Learning</h4>
              <p>
                Learning new technologies and improving
                development skills.
              </p>
            </div>

            <div className="about-card">
              <div className="about-card-icon">⌘</div>
              <h4>Problem Solving</h4>
              <p>
                Practicing coding and solving development
                challenges.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default About;