import "./Blog.css";

function Blog() {
  return (
    <section id="blog" className="blog">

      <h2 className="section-title">My Journey</h2>

      <div className="timeline">

        <div className="timeline-item">

          <div className="timeline-dot"></div>

          <div className="timeline-card">

            <span className="timeline-date">
              August 2025
            </span>

            <h3>Started College</h3>

            <p>
              Began my Bachelor of Science in Information Technology at
              National University. Excited to start learning programming
              and software development.
            </p>

          </div>

        </div>

        <div className="timeline-item">

          <div className="timeline-dot"></div>

          <div className="timeline-card">

            <span className="timeline-date">
              First Semester
            </span>

            <h3>Learning Java</h3>

            <p>
              Learned Java fundamentals including variables, loops,
              arrays, object-oriented programming, inheritance,
              interfaces, and collections.
            </p>

          </div>

        </div>

        <div className="timeline-item">

          <div className="timeline-dot"></div>

          <div className="timeline-card">

            <span className="timeline-date">
              Second Semester
            </span>

            <h3>Exploring Web Development</h3>

            <p>
              Started learning HTML, CSS, JavaScript, React, Git,
              PostgreSQL, and responsive web design while building
              my own projects.
            </p>

          </div>

        </div>

        <div className="timeline-item">

          <div className="timeline-dot"></div>

          <div className="timeline-card">

            <span className="timeline-date">
              Today
            </span>

            <h3>Building My Portfolio</h3>

            <p>
              I'm continuing to improve my skills by creating projects
              like this portfolio while exploring modern web technologies
              and software development.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Blog;