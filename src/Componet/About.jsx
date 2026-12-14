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
              Hello! I'm <span>{portfolio.name}</span>
            </h3>

            <p>
              I'm a MERN full stack developer building modern,
              responsive and user-friendly web applications. I
              enjoy turning ideas into digital experiences using
              MongoDB, Express.js, React and Node.js.
            </p>

            <p>
              I work across frontend and backend development,
              building complete web applications with the MERN
              stack. I'm continuously improving my skills through
              hands-on projects.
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