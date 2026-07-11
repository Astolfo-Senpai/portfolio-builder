import "./Contact.css";

import {
    FaGithub,
    FaFacebook,
} from "react-icons/fa";

import { SiRoblox } from "react-icons/si";

function Contact() {

    return (

        <section
            id="contact"
            className="contact"
        >

            {/* ========== WINDOW ========== */}

            <div className="contact-window">

                {/* ========== TITLE BAR ========== */}

                <div className="window-titlebar">

                    <span>📇 Contact Center</span>

                    <div className="window-buttons">

                        <span></span>
                        <span></span>
                        <span></span>

                    </div>

                </div>

                {/* ========== CONTENT ========== */}

                <div className="contact-content">

                    {/* ========== TITLE ========== */}

                    <h2>Let's Connect</h2>

                    {/* ========== DESCRIPTION ========== */}

                    <p className="contact-description">

                        Thanks for visiting my portfolio.

                        Whether you'd like to collaborate, discuss programming,
                        web development, technology, music, or simply say hello,
                        feel free to reach out through any of the platforms below.

                    </p>

                    {/* ========== SOCIAL GRID ========== */}

                    <div className="social-grid">

                        <a
                            href="https://github.com/Astolfo-Senpai"
                            target="_blank"
                            rel="noreferrer"
                            className="social-card"
                        >

                            <FaGithub />

                            <h4>GitHub</h4>

                            <span>Astolfo-Senpai</span>

                        </a>

                        <a
                            href="https://www.facebook.com/dustinelijah.mercado"
                            target="_blank"
                            rel="noreferrer"
                            className="social-card"
                        >

                            <FaFacebook />

                            <h4>Facebook</h4>

                            <span>Dustin Elijah Mercado</span>

                        </a>

                        <a
                            href="https://www.roblox.com/users/1314400004/profile"
                            target="_blank"
                            rel="noreferrer"
                            className="social-card"
                        >

                            <SiRoblox />

                            <h4>Roblox</h4>

                            <span>Monsun</span>

                        </a>

                    </div>

                </div>

            </div>

        </section>

    );

}

export default Contact