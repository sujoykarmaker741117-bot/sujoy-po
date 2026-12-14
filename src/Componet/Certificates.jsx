import bracCertificate from "../img/WhatsApp Image 2026-11-22 at 6.21.48 PM.jpeg";

const certifications = [

  {
    title: "AI Skills Training Programme",
    issuer: "BRAC Education Programme",
    year: "2026",
    description: "Successful completion of the AI Skills Training programme.",
    image: bracCertificate,
    skills: ["Artificial Intelligence", "AI Skills", "Training"],
    verification: "#",
  },
  {
    title: "MERN Stack Development",
    issuer: "People N Tech",
    status: "In Progress",
    expectedCompletion: "31 December 2026",
    description: "Currently completing MERN Stack development training covering MongoDB, Express.js, React and Node.js.",
    image: null,
    skills: ["MongoDB", "Express.js", "React", "Node.js"],
    verification: "#",
  },
];

const Certificates = () => {
  return (
    <section className="certificates-section" id="certificates">
      <div className="certificates-container">
        <div className="certificates-heading">
          <span className="education-subtitle">MY ACHIEVEMENTS</span>
          <h2>Certificates</h2>
          <p>Certificates and professional achievements.</p>
        </div>

        <div className="certification-grid">
          {certifications.map((certification) => (
            <article className="certification-card" key={certification.title}>
              <div className="certificate-image-wrap">
                {certification.image ? (
                  <img
                    src={certification.image}
                    alt={certification.title}
                    className="certificate-image"
                  />
                ) : (
                  <div
                    className="certificate-placeholder"
                    role="img"
                    aria-label={
                      certification.status
                        ? "Certificate pending until course completion"
                        : "Certificate image unavailable"
                    }
                  >
                    <span>
                      {certification.status
                        ? "Certificate pending"
                        : "Certificate image unavailable"}
                    </span>
                  </div>
                )}
              </div>
              <h3>{certification.title}</h3>
              <p className="cert-issuer">{certification.issuer}</p>
              <span className="cert-year">
                {certification.status
                  ? `${certification.status} · Expected completion: ${certification.expectedCompletion}`
                  : `Completed: ${certification.year}`}
              </span>
              <p className="cert-description">{certification.description}</p>
              <div className="certificate-skills">
                {certification.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
              <a
                className="certificate-verification"
                href={certification.verification}
                aria-label={`Verify ${certification.title}`}
              >
               
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
