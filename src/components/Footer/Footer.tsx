import "./Footer.css";

import { ScrollSmoother } from "../../lib/gsap";

import gmail from "../../assets/images/icons/gmail.png";
import linkedin from "../../assets/images/icons/linkedin.png";
import whatsapp from "../../assets/images/icons/whatsapp.png";
import location from "../../assets/images/icons/location.png";

export default function Footer() {

    const scrollToSection = (id: string) => {
        const section = document.getElementById(id);

        if (!section) return;

        ScrollSmoother.get()?.scrollTo(section, true);
    };

    return (
        <footer className="footer" id="contact">
            <h2 className="white-txt contact-title">Contact Me</h2>

            <p className="white-txt contact-description">
                I'm always open to new opportunities, creative collaborations,
                and meaningful projects. Whether you're looking for a frontend
                developer, have a project you'd like to discuss, or simply want
                to connect, feel free to reach out. I'd love to hear from you!
            </p>

            <div className="social-icons">
                <div className="social-icon">
                    <a href="mailto:boutserou@gmail.com">
                        <img src={gmail} alt="Gmail" />
                    </a>
                </div>

                <div className="social-icon">
                    <a href="tel:+306980599019">
                        <img src={whatsapp} alt="WhatsApp" />
                    </a>
                </div>

                <div className="social-icon">
                    <a
                        href="https://www.linkedin.com/in/boutserou/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <img src={linkedin} alt="LinkedIn" />
                    </a>
                </div>

                <div className="social-icon">
                    <a
                        href="https://www.google.com/maps/search/Athens,+Greece"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <img src={location} alt="Location" />
                    </a>
                </div>
            </div>

            <div className="footer-bottom">
                <a
                    href="#hero"
                    className="nav-logo"
                    onClick={(e) => {
                        e.preventDefault();
                        scrollToSection("hero");
                    }}
                >
                    JOANNA BOUTSEROU
                </a>

                <p className="white-txt">
                    This portfolio was built using Vite and React
                </p>

                <p className="white-txt credit">
                    © 2026 Joanna Boutserou. All rights reserved.
                </p>
            </div>
        </footer>
    );
}