import "./About.css";

function About() {
  return (
    <section id="about" className="about">

      {/* ========== TITLE ========== */}

      <h2 className="section-title">
        About Me
      </h2>

      {/* ========== MAIN CONTAINER ========== */}

      <div className="about-container">

        {/* ========== PROFILE IMAGE ========== */}

        <div className="about-image">

          <img
            src="/profile.jpg"
            alt="Dustin Elijah Mercado"
          />

        </div>

        {/* ========== CONTENT ========== */}

        <div className="about-content">

          <h3>Hello! 👋</h3>

          <h1>Dustin Elijah Mercado</h1>

          <p className="subtitle">
            First-Year BS Information Technology Student
          </p>

          <p className="quote">
            "SIX SEVEEEEN."
          </p>

          <p>
            Hi! I'm Dustin Elijah Mercado, a first-year Bachelor of Science
            in Information Technology student at National University.
          </p>

          <p>
            I'm passionate about creating websites, learning new technologies,
            and continuously improving my programming skills through projects.
            During my first year, I explored Java, HTML, CSS, JavaScript,
            React, Git, and PostgreSQL while building applications for school
            and personal practice.
          </p>

          <p>
            Outside programming, I enjoy playing guitar, piano,
            gaming, and learning anything related to technology.
            I enjoy challenging myself by creating projects that
            help me become a better software developer.
          </p>

          {/* ========== QUICK INFO ========== */}

          <div className="quick-info">

            <p>🎓 BSIT Student</p>

            <p>💻 Web Development</p>

            <p>🎸 Guitar & Piano</p>

            <p>🎮 Gaming</p>

          </div>

          {/* ========== EDUCATION ========== */}

          <div className="info-card">

            <h4>Education</h4>

            <p><strong>National University</strong></p>

            <p>Bachelor of Science in Information Technology</p>

            <p>First-Year Student</p>

          </div>

          {/* ========== SKILLS ========== */}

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