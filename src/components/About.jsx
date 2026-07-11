import "./About.css";

function About() {
  return (
    <section id="about" className="about">

      <h2 className="section-title">About Me</h2>

      <div className="about-container">

        <div className="about-image">
          <img
            src="/profile.jpg"
            alt="Dustin Elijah Mercado"
          />
        </div>

        <div className="about-content">

          <h3>Hello! 👋</h3>

          <h1>Dustin Elijah Mercado</h1>

          <p className="subtitle">
            First-Year BS Information Technology Student
          </p>

          <p className="quote">
            "Learning one project at a time."
          </p>

          <p>
            Hi! I'm Dustin Elijah Mercado, a first-year Bachelor of Science in
            Information Technology student at National University.
          </p>

          <p>
            I enjoy creating websites, exploring new technologies, and building
            projects that help me improve my skills as a future software
            developer.
          </p>

          <div className="quick-info">

            <p>📍 Philippines</p>

            <p>🎓 BSIT Student</p>

            <p>💻 Web Development</p>

            <p>🎸 Guitar & Piano</p>

            <p>🎮 Gaming</p>

          </div>

          <div className="info-card">

            <h4>Education</h4>

            <p><strong>National University</strong></p>

            <p>Bachelor of Science in Information Technology</p>

            <p>First-Year Student</p>

          </div>

          <div className="skills">

            <span>☕ Java</span>

            <span>🌐 HTML</span>

            <span>🎨 CSS</span>

            <span>⚡ JavaScript</span>

            <span>⚛ React</span>

            <span>🐙 Git</span>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;