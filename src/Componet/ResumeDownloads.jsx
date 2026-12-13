import cvFile from "../cv/final.pdf";

const downloads = [
  {
    name: "Resume",
    description: "Printable PDF format",
    href: "/resume.pdf",
    downloadName: "Sujoy-Karmaker-Santo-Resume.pdf",
  },
  {
    name: "CV",
    description: "Curriculum vitae in PDF format",
    href: cvFile,
    downloadName: "Sujoy-Karmaker-CV.pdf",
  },
];

const ResumeDownloads = () => (
  <section className="resume-downloads-section" id="resume-downloads">
    <div className="resume-downloads-container">
      <div className="resume-downloads-heading">
        <p className="resume-downloads-eyebrow">Downloads</p>
        <h2 className="resume-downloads-title">
          Resume &amp; <span>documents</span>
        </h2>
      </div>
      <div className="resume-downloads-grid">
        {downloads.map((file) => (
          <a
            className="resume-download-card"
            href={file.href}
            download={file.downloadName}
            key={file.name}
          >
            <span className="resume-download-copy">
              <strong>{file.name}</strong>
              <small>{file.description}</small>
            </span>
            <span className="resume-download-icon" aria-hidden="true">
              ▤
            </span>
          </a>
        ))}
      </div>
    </div>
  </section>
);

export default ResumeDownloads;
