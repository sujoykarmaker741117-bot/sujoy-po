
const projects = [
  {
    title: "E-Commerce Website",
    category: "Web Development",
    description: "A modern e-commerce website with responsive design and product browsing.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80",
    link: "#",
  },
  {
    title: "Portfolio Website",
    category: "Frontend Development",
    description: "A personal portfolio website showcasing projects and developer skills.",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=900&q=80",
    link: "#",
  },
  {
    title: "Dashboard UI",
    category: "UI Design",
    description: "A clean dashboard interface designed for a modern web application.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
    link: "#",
  },
];

function Work() {
  return (
    <section className="work-section" id="work">
      <div className="work-container">

        <div className="work-heading">
          <span className="work-subtitle">MY PORTFOLIO</span>
          <h2>Featured <span>Projects</span></h2>
          <p>
            Some of my recent projects that showcase my skills
            in web development and design.
          </p>
        </div>

        <div className="work-grid">
          {projects.map((project, index) => (
            <div className="work-card" key={index}>

              <div className="work-image">
                <img src={project.image} alt={project.title} />
                <a href={project.link} className="work-link">
                  ↗
                </a>
              </div>

              <div className="work-info">
                <span className="work-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Work;