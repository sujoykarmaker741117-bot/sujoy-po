const Hero = ({ portfolio }) => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">

        <p className="hero-intro">Hii, I am</p>

        <h1 className="hero-title">
          {portfolio.name}
        </h1>

        <p className="hero-description">
          {portfolio.description}
        </p>

        <div className="hero-actions">
          <a href="#contact" className="contact-btn">
            Get In Touch <span>↗</span>
          </a>

         
        </div>
      </div>

      <div className="hero-image-container">
        <div className="hero-image-bg"></div>

        <img
          src={portfolio.image}
          alt={portfolio.name}
          className="hero-image"
        />
      </div>

      <a href="#about" className="scroll-down">
        <span className="mouse-icon">⌖</span>
        Scroll Down
      </a>
    </section>
  );
};

export default Hero;