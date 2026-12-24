
import "./App.css";

function App() {
  const skills = [
    "Python", "Java", "C", "SQL", "JavaScript",
    "React.js", "HTML", "CSS", "Node.js", "Express.js",
    "Flask", "MongoDB", "MySQL", "Git", "GitHub",
    "Machine Learning", "Tableau", "Power BI"
  ];

  const projects = [
    {
      title: "AI Resume Analyzer",
      tech: "React, Python, Flask, PyPDF2",
      description: [
        "Developed and deployed a web application that allows users to upload resumes and extract text from PDF files using a Flask backend.",
        "Integrated the frontend with backend APIs to process uploaded resume files."
      ],
      github: "https://github.com/dhathrika-2321/AI-Resume-Analyzer",
      demo: "https://ai-resume-analyzer-lemon-sigma.vercel.app/"
    },
    {
      title: "TaskFlow – Full-Stack Task Manager",
      tech: "React, Node.js, Express.js, MongoDB",
      description: [
        "Built and deployed a full-stack task-management application with task creation, editing, deletion, and status tracking.",
        "Developed a dashboard to organize tasks and monitor their completion status.",
        "Implemented REST APIs and MongoDB integration for task data management."
      ],
      github: "https://github.com/dhathrika-2321",
      demo: "https://taskflow-flame-eight.vercel.app/"
    },
    {
      title: "Fraud Detection in Online Banking",
      tech: "Python, Random Forest, XGBoost, SMOTE",
      description: [
        "Developed a machine-learning model to identify potentially fraudulent online banking transactions.",
        "Applied SMOTE to address class imbalance and improve model training.",
        "Engineered temporal and behavioral features to support transaction analysis.",
        "Explored Random Forest and XGBoost for fraud classification."
      ]
    },
    {
      title: "Heart Disease Prediction",
      tech: "XGBoost, Bayesian Neural Networks, SHAP, Streamlit",
      description: [
        "Built a machine-learning-based heart disease prediction prototype using XGBoost and Bayesian Neural Networks.",
        "Integrated SHAP to explain model predictions and highlight influential features.",
        "Developed a Streamlit dashboard to present prediction results and model explanations.",
        "Focused on making model outputs easier to understand through explainable AI."
      ]
    },
    {
      title: "Daikibo Telemetry Analysis",
      tech: "Tableau",
      description: [
        "Analyzed equipment telemetry data to examine machine performance and operational conditions.",
        "Identified unhealthy machine events through data analysis.",
        "Created Tableau visualizations to present equipment health insights.",
        "Used data visualization to support clearer interpretation of telemetry information."
      ]
    }
  ];

  const certifications = [
    "Ethical Hacking in Data Security – Level 1 (Nov 2024)",
    "AI & Deep Learning Workshop and Codeathon (Mar 2025)",
    "Scaler Python Skill Assessment – Certificate of Excellence (98.43%, May 2025)",
    "Wipro TalentNext – Java Full Stack Training (Jul–Oct 2026)",
    "Deloitte Data Analytics – Forage Simulation (2026)",
    "Tata Data Visualisation – Forage Simulation (2026)",
    "Quantium Data Analytics – Forage Simulation (2026)",
    "Deloitte Cyber and Technology – Forage Simulations (2026)"
  ];

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="container nav-content">
          <a href="#home" className="logo">
            Dhathrika.
          </a>

          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="hero">
        <div className="container hero-content">
          <p className="hero-greeting">Hello, I'm</p>

          <h1>Dhathrika Moluguram</h1>

          <h2>Computer Science & Data Science Student</h2>

          <p className="hero-description">
            I am a final-year B.Tech student interested in software
            development, data analytics, and artificial intelligence.
            I enjoy building practical applications and solving
            real-world problems through technology.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              View My Projects
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>

            <a
              href="/Dhathrika_Moluguram_Resume.pdf"
              className="secondary-btn"
              target="_blank"
              rel="noreferrer"
            >
              Download Resume ↓
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section">
        <div className="container">
          <h2 className="section-title">About Me</h2>

          <p className="about-text">
            I am pursuing a B.Tech in Computer Science and Engineering
            with a specialization in Data Science at Sreyas Institute
            of Engineering and Technology, Hyderabad. I have hands-on
            experience building full-stack applications and working
            on machine learning and data analytics projects. I am
            eager to learn new technologies and contribute to
            meaningful software solutions.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="section skills-section">
        <div className="container">
          <h2 className="section-title">Technical Skills</h2>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill-card" key={index}>
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <div className="container">
          <h2 className="section-title">Featured Projects</h2>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <div className="project-card" key={index}>
                <h3>{project.title}</h3>

                <p className="project-tech">{project.tech}</p>

                <ul>
                  {project.description.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>

                <div className="project-links">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      GitHub
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="section education-section">
        <div className="container">
          <h2 className="section-title">Education</h2>

          <div className="education-card">
            <h3>
              B.Tech – Computer Science and Engineering (Data Science)
            </h3>

            <p>
              Sreyas Institute of Engineering and Technology, Hyderabad
            </p>

            <p>2023 – 2027</p>

            <p>CGPA: 8.5/10 (through 3-2)</p>
          </div>
        </div>
      </section>

      {/* Internship and Certifications */}
      <section id="experience" className="section">
        <div className="container">
          <h2 className="section-title">
            Internship & Certifications
          </h2>

          <div className="experience-card">
            <h3>Data Science Intern</h3>
            <p className="project-tech">
              InspireLeap (in partnership with Maa Software)
            </p>
            <p>June 2026 – August 2026</p>
            <p>
              Gained exposure to data science concepts and practical
              technical workflows while strengthening analytical
              thinking and problem-solving skills.
            </p>
          </div>

          <div className="certifications-card">
            <h3>Certifications & Training</h3>

            <ul>
              {certifications.map((certification, index) => (
                <li key={index}>{certification}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section contact-section">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>

          <p>
            I am interested in entry-level opportunities in software
            development, data analytics, and related technical roles.
          </p>

          <div className="contact-links">
            <a href="mailto:dhathrikam@gmail.com">
              Email Me
            </a>

            <a
              href="https://www.linkedin.com/in/dhathrika-m-318257291/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/dhathrika-2321"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Dhathrika Moluguram.
          All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;