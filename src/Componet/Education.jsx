
const educationData = [

  {
    degree: " Diploma in Engineering ",
    institution: "Barisal Polytechnic Institute (BPI) ",
    year: "2022 - 2026",
    department: "Computer science and technology",
   
    cgpa:"3.28 (out of 4.00)",
    description:
      "Completed my Diploma in Engineering education with a focus on academic learning and computer technology.",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Barishal Government Technical School and College",
    year: "2020 - 2022",
    department: "General Glectronics",
    gpa: "4.64 (out of 5.00)",
    description:
      "Completed my secondary education and developed a strong foundation in academic subjects.",
  },
];

const Education = () => {
  return (
    <section className="education-section" id="education">
      <div className="education-container">

        <div className="education-heading">
          <span className="education-subtitle">MY JOURNEY</span>
          <h2>Education <span>& Qualification</span></h2>
          <p>
            My academic journey and educational background.
          </p>
        </div>

        <div className="education-timeline">
          {educationData.map((item, index) => (
            <div className="education-card" key={index}>
              <div className="education-dot"></div>

              <div className="education-card-content">
                <span className="education-year">{item.year}</span>
                <h3>{item.degree}</h3>
                <h4>{item.institution}</h4>
                <p className="education-details">
                  Department: {item.department}
                </p>
                 <p className="education-details">
                  {item.cgpa ? `CGPA: ${item.cgpa}` : `GPA: ${item.gpa}`}
                </p>
                <p>{item.description}</p>
               
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
    
  );
};

export default Education;

