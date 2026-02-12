import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';
import './App.css';

function App() {
  const projects = [
    {
      title: "Virtual Reality Engineering Lab",
      tech: "Unity 3D, C#, Oculus, XR Interaction Toolkit",
      description: "Built a VR simulation of a university-level engineering lab to support remote student training and low budget departments. Recreated environmental lab experiments in 3D to improve learning accessibility.",
      github: "https://github.com/EDT457/portfolio", // Update with actual link
      demo: null, // Add demo link if available
      date: "Jan 2025 - Present"
    },
    {
      title: "To Do List with Time Estimator",
      tech: "Python, FastAPI, FAISS, SentenceTransformers",
      description: "Developed a task management app that suggests estimated completion times. Included features for task creation, deletion, and similarity comparison. Combined a simple front-end interface with smart time estimation logic.",
      github: "https://github.com/EDT457/todo-time-estimator", // Update with actual link
      demo: null, // Add demo link if available
      date: "July 2024"
    },
    {
      title: "Homework Helper",
      tech: "JavaScript, HTML/CSS, React",
      description: "Created a student-focused Q&A web app with real-time commenting and upvoting. Integrated secure login through Google accounts. Designed for peer-to-peer academic support in a collaborative online space.",
      github: "https://github.com/EDT457/homework-helper", // Update with actual link
      demo: null, // Add demo link if available
      date: "Mar 2024 - June 2024"
    }
  ];

  const experience = [
    {
      title: "Associate System Administrator – Procurement Operations",
      company: "Northwestern Mutual",
      location: "Milwaukee, WI",
      date: "Dec 2024 – April 2025",
      bullets: [
        "Supported and maintained procurement software used across the company",
        "Resolved system issues to ensure smooth day-to-day operations",
        "Improved the software's performance and user experience through system updates"
      ]
    },
    {
      title: "MarTech Intern - Adobe Experience Manager",
      company: "Farmers Insurance",
      location: "Remote",
      date: "June 2023 – Aug 2023",
      bullets: [
        "Created an accessible website that followed ADA guidelines",
        "Contributed to the design and layout using standard styling tools",
        "Helped set up systems to track website visitors and test design changes"
      ]
    },
    {
      title: "Career Development Intern",
      company: "Driving Forward",
      location: "Remote",
      date: "Jan 2023 – Aug 2023",
      bullets: [
        "Worked with a diverse team of students from different schools and majors",
        "Participated in career panels, team workshops, and a case study competition",
        "Presented a group proposal to improve McDonald's international vegetarian/vegan offerings"
      ]
    }
  ];

  const skills = {
    "Languages": ["Java", "Python", "C/C++", "JavaScript", "SQL/MySQL", "HTML/CSS", "R"],
    "Frameworks & Tools": ["React", "Node.js", "Express", "FastAPI", "MongoDB", "JUnit", "Bootstrap", "Docker", "Git", "Linux"],
    "Cloud & Platforms": ["AWS", "Adobe Experience Manager", "Unity3D", "Oculus XR"],
    "Data & AI": ["pandas", "NumPy", "Matplotlib", "FAISS", "SentenceTransformers", "ETL/Data Processing"]
  };

  return (
    <div className="App">
      {/* Hero Section */}
      <header className="hero">
        <div className="hero-content">
          <h1>Ethan Tan</h1>
          <p className="tagline">Computer Science Graduate | Full-Stack Developer | AI Enthusiast</p>
          <div className="contact-links">
            <a href="tel:847-999-8329" aria-label="Phone"><FaPhone /> 847-999-8329</a>
            <a href="mailto:tan.ethan.d@gmail.com" aria-label="Email"><FaEnvelope /> Email</a>
            <a href="https://linkedin.com/in/tan-ethan/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /> LinkedIn</a>
            <a href="https://github.com/EDT457" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /> GitHub</a>
          </div>
        </div>
      </header>

      {/* About Section */}
      <section className="about">
        <div className="container">
          <h2>About Me</h2>
          <p>
            Computer Science graduate from California Polytechnic State University with hands-on experience in 
            full-stack development, AI/ML systems, and enterprise software administration. Passionate about building 
            practical solutions that solve real-world problems, from VR educational tools to intelligent task management systems.
          </p>
          <p>
            Currently exploring opportunities in software engineering, AI development, and system administration where 
            I can leverage my technical skills and collaborative mindset to deliver impactful results.
          </p>
        </div>
      </section>

      {/* Projects Section */}
      <section className="projects">
        <div className="container">
          <h2>Projects</h2>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div key={index} className="project-card">
                <h3>{project.title}</h3>
                <p className="project-tech">{project.tech}</p>
                <p className="project-date">{project.date}</p>
                <p className="project-description">{project.description}</p>
                <div className="project-links">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn">
                      <FaGithub /> View Code
                    </a>
                  )}
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="skills">
        <div className="container">
          <h2>Technical Skills</h2>
          <div className="skills-grid">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="skill-category">
                <h3>{category}</h3>
                <div className="skill-tags">
                  {items.map((skill, index) => (
                    <span key={index} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="experience">
        <div className="container">
          <h2>Experience</h2>
          <div className="experience-list">
            {experience.map((job, index) => (
              <div key={index} className="experience-item">
                <div className="experience-header">
                  <div>
                    <h3>{job.title}</h3>
                    <p className="company">{job.company} • {job.location}</p>
                  </div>
                  <p className="date">{job.date}</p>
                </div>
                <ul className="experience-bullets">
                  {job.bullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <p>&copy; 2025 Ethan Tan. Built with React.</p>
          <div className="footer-links">
            <a href="https://github.com/EDT457" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
            <a href="https://linkedin.com/in/tan-ethan/" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
            <a href="mailto:tan.ethan.d@gmail.com"><FaEnvelope /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;