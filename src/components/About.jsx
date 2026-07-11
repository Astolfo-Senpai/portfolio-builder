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

            <p className="quote">
             "Six seeeeven."
          </p> 

          <h1>Dustin Elijah Mercado</h1>

          <p>
            I'm passionate about creating websites and learning new technologies.
            During my first year, I've explored Java, web development, and React,
            and I enjoy turning ideas into projects that help me improve as a developer.
          </p>

          <p>
            Outside of programming, I enjoy playing guitar, piano, gaming,
            and exploring new technology.
          </p>

          <div className="info-card">

            <h4>🎓 Education</h4>
            <p>Bachelor of Science in Information Technology</p>
            <p>National University</p>
            <p>Second-Year Student</p>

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