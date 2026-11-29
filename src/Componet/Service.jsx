
const services = [
  {
    icon: "⌘",
    title: "Frontend Development",
    description:
      "Building responsive, modern and user-friendly interfaces using React, JavaScript, HTML and CSS.",
    features: [
      "Responsive website design",
      "React component development",
      "Modern UI & UX implementation",
    ],
  },
 
  {
    icon: "◇",
    title: "Full Stack Web Applications",
    description:
      "Creating complete full-stack web applications by connecting frontend interfaces with backend services and databases.",
    features: [
      "MERN stack application development",
      "Frontend & backend integration",
      "Deployment & optimization",
    ],
  },
];

const Services = () => {
  return (
    <section className="services-section" id="services">
      <div className="services-container">

        <div className="services-heading">
          <span className="services-subtitle">Services</span>
          <h2>What I can build <span>for you</span></h2>
          <p>
            Full stack web development services for modern,
            responsive and scalable web applications.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p className="service-description">
                {service.description}
              </p>

              <ul>
                {service.features.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
