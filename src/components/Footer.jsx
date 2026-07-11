import "./Footer.css";

function Footer() {

    return (

        <footer className="footer">

            {/* ========== WINDOW ========== */}

            <div className="footer-window">

                {/* ========== TOP GLOW ========== */}

                <div className="footer-glow"></div>

                {/* ========== CONTENT ========== */}

                <h2>

                    Thank You!

                </h2>

                <p>

                    Thanks for taking the time to explore my portfolio.

                    I hope you enjoyed learning more about me and my journey.

                </p>

                <div className="footer-divider"></div>

                <div className="footer-info">

                    <p>

                        Built with React + Vite

                    </p>

                    <p>

                        © 2026 Dustin Elijah Mercado

                    </p>

                </div>

            </div>

        </footer>

    );

}

export default Footer;