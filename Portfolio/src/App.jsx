import "./App.css";

function App() {
  return (
    <div className="portfolio">

      {/* Navbar */}
      <nav className="navbar">
        <h1 className="logo">Gaurav Agrawal</h1>

        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h3>Engineering Student</h3>

          <h1>
            Hello, I'm <span>Gaurav Agrawal</span>
          </h1>

          <p>
            Passionate engineering student focused on web development,
            software engineering, programming, and modern technologies.
            I love building attractive websites and solving real-world problems.
          </p>

          <button>Download Resume</button>
        </div>

        <div className="hero-image">
          <img
            src="/profile.jpg"
            alt="Gaurav Agrawal"
          />
        </div>
      </section>

      {/* About */}
      <section id="about" className="section">
        <h2>About Me</h2>

        <div className="card">
          <p>
            I am Gaurav Agrawal, a dedicated engineering student with strong
            interest in programming, software development, web technologies,
            and innovative projects. My goal is to become a skilled software
            engineer and contribute to impactful solutions.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="section">
        <h2>Technical Skills</h2>

        <div className="skills-container">
          <div className="skill">HTML</div>
          <div className="skill">CSS</div>
          <div className="skill">JavaScript</div>
          <div className="skill">React JS</div>
          <div className="skill">Python</div>
          <div className="skill">Java</div>
          <div className="skill">MongoDB</div>
          <div className="skill">C++</div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <h2>Projects</h2>

        <div className="projects-container">

          <div className="project-card">
            <h3>Portfolio Website</h3>

            <p>
              Created a modern responsive portfolio website using
              React JS and CSS.
            </p>
          </div>

          <div className="project-card">
            <h3>Student Management System</h3>

            <p>
              Developed a management system for storing and managing
              student data efficiently.
            </p>
          </div>

          <div className="project-card">
            <h3>AI Chat Application</h3>

            <p>
              Built an AI-based chat application with modern UI
              and interactive design.
            </p>
          </div>

        </div>
      </section>

      {/* Education */}
      <section id="education" className="section">
        <h2>Education</h2>

        <div className="card">
          <h3>Bachelor of Technology (B.Tech)</h3>

          <p>Computer Science Engineering</p>

          <p>
            Pursuing engineering with focus on software development,
            web technologies, and programming.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section">
        <h2>Contact</h2>

        <div className="card">
          <p>📧 agrawalgourav005@gmail.com</p>
          <p>📱 +91 7726080033</p>
          <p>📍 Rajasthan, India</p>
          <p>💻 github.com/gaurav</p>
          <p>💼 linkedin.com/in/gaurav</p>
        </div>
      </section>

    </div>
  );
}

export default App;