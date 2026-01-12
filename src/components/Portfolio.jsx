import "./Portfolio.css";

// Projects Data
const projects = [
  {
    name: "Cookzilla",
    description: "Full-stack food app with AI assistant integrated for queries.",
    tech: "React, Node.js, MongoDB, OpenAI API",
    image: "/img/gallery/img2.jpg",
  },
  {
    name: "Skill Hub",
    description: "Learning app showcasing multiple screens like Home, Categories, Profile.",
    tech: "Flutter, Firebase",
    image: "/img/skill.jpg",
  },
  {
    name: "College Events",
    description: "Frontend website for managing and showcasing college events.",
    tech: "HTML, CSS, JavaScript",
    image: "/img/clg.jpg",
  },
];

const Portfolio = () => {
  return (
    <div className="portfolio-container">

      {/* Header / Info Section */}
      <header className="portfolio-header">
        <div className="header-left">
          <h1>Simran Jamwal</h1>
          <p className="title">BCA Student | Web Developer | Flutter Enthusiast</p>
          <div className="contact-info">
            <p>📞 7807021784</p>
            <p>✉️ simranjamwal2003@gmail.com</p>
            <p>📍 VPO Tiara Teh., Distt Kangra, HP 176214</p>
            <p>🎓 BCA from Dronacharya PG College of Education</p>
            <p>🏫 Schooling: Modern Hi-Tech Model School</p>
          </div>
        </div>
        <div className="header-right">
          <div className="profile-wrapper">
            <img src="/img/simran.jpg" alt="Simran Jamwal" className="profile-img" />
          </div>
        </div>
      </header>

    
      <section className="about-me">
        <h2>About Me</h2>
        <p>
          I am a BCA fresher with a strong foundation in programming and web development.
          Passionate about learning new technologies and building responsive, user-friendly applications.
          I enjoy solving real-world problems with code and continuously upgrading my skills.
        </p>
      </section>

      {/* Skills */}
      <section className="skills">
        <h2>Skills</h2>
        <div className="skills-columns">
          <ul className="skills-list">
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
            <li>React</li>
            <li>Node.js</li>
          </ul>
          <ul className="skills-list">
            <li>Flutter</li>
            <li>Firebase</li>
            <li>MongoDB</li>
            <li>Problem Solving</li>
            <li>Quick Learner</li>
          </ul>
        </div>
      </section>

      {/* Projects */}
      <section className="projects">
        <h2>Projects</h2>
        <div className="project-row">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-img-wrapper">
                <img src={project.image} alt={project.name} />
                <div className="project-overlay">
                  <h3>{project.name}</h3>
                  <p>{project.tech}</p>
                </div>
              </div>
              <p>{project.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section className="achievements">
        <h2>Achievements & Certifications</h2>
        <ul>
          <li>IIT Bombay Certification</li>
          <li>1-Month Internship at Development Logics, Dharamshala</li>
        </ul>
      </section>

      {/* Extras / Hobbies */}
      <section className="extra">
        <h2>Hobbies & Interests</h2>
        <p>
          Reading, Cooking, Exploring new technologies, Traveling, Listening to music, Blogging.
        </p>
      </section>

    </div>
  );
};

export default Portfolio;
