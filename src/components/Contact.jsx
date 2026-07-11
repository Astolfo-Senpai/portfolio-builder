import "./Contact.css";
import {
  FaGithub,
  FaFacebook,
  FaEnvelope,
  FaDiscord,
} from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="contact">
      <h2>Let's Connect</h2>

      <p className="contact-text">
        Feel free to reach out if you'd like to connect, collaborate,
        or simply chat about programming, technology, or music!
      </p>

      <div className="contact-icons">
        <a
          href="https://github.com/Astolfo-Senpai"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.facebook.com/dustinelijah.mercado"
          target="_blank"
          rel="noreferrer"
        >
          <FaFacebook />
        </a>

        <a href="mailto:dustinelijah.mercado@gmail.com">
          <FaEnvelope />
        </a>
      </div>

            <div className="contact-cards">

        <div className="discord-card">

            <img
            src="/discord.jpg"
            alt="Dustin Elijah Mercado"
            className="discord-profile"
            />

            <div className="discord-info">
            <h3>Dustin Elijah Mercado</h3>

            <p>@32sabers</p>
            </div>

        </div>

        <div className="learning-card">

            <h3>📚 Currently Learning</h3>

            <ul>
            <li>⚛ React</li>
            <li>☕ Java</li>
            <li>🐘 PostgreSQL</li>
            <li>🌐 Responsive Web Design</li>
            </ul>

        </div>

        </div>
    </section>
  );
}

export default Contact;