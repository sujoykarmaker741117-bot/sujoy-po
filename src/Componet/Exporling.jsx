



const exploringData = [
  {
    icon: "</>",
    title: "React Development",
    description:
      "Exploring React components, hooks, state management and building interactive user interfaces.",
    topics: ["React Hooks", "Reusable Components", "UI Development"],
  },
  {
    icon: "⌘",
    title: "MERN Stack",
    description:
      "Learning full-stack app development with MongoDB, Express.js, React and Node.js, including APIs, authentication and deployment.",
    topics: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React",
      "React Hooks",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "REST APIs",
      "CRUD",
      "Authentication",
      "Git & GitHub",
      "npm",
      "Responsive Design",
      "Deployment",
    ],
  },
  {
    icon: "✦",
    title: "Modern Web Design",
    description:
      "Exploring modern web design, responsive layouts, animations and user-friendly experiences.",
    topics: ["Responsive Design", "CSS", "UI/UX"],
  },
];

const Exploring = () => {
  return (
    <section className="exploring-section" id="exploring">
      <div className="exploring-container">

        <div className="exploring-heading">
          <span className="exploring-subtitle">
            MY LEARNING JOURNEY
          </span>

          <h2>
            Currently <span>Exploring</span>
          </h2>

          <p>
            Technologies and skills I'm currently learning
            as a MERN Full Stack Developer.
          </p>
        </div>

        <div className="exploring-grid">
          {exploringData.map((item, index) => (
            <div className="exploring-card" key={index}>
              <div className="exploring-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p className="exploring-description">
                {item.description}
              </p>

              <div className="exploring-tags">
                {item.topics.map((topic, index) => (
                  <span key={topic} style={{ "--tag-index": index }}>
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Exploring;
