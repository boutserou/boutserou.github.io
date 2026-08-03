import "./Hero.css";
import JoImage from "../../assets/images/jo.jpg";

import { gsap, useGSAP, ScrollSmoother } from "../../lib/gsap";
import { Link } from "react-router-dom";


export default function Hero() {
    useGSAP(() => {
        gsap.from(".hero-section", {
        opacity: 0,
        y: -80,
        duration: 0.6,
        ease: "power1.in",
        });
        gsap.from(".about-section",{
            opacity: 0,
            y: 80,
            duration: 0.6,
            ease: "power1.out",
        })
    });
    const scrollToSection = (id: string) => {
        const section = document.getElementById(id);

        if (!section) return;

        ScrollSmoother.get()?.scrollTo(section, true);
    };


    return (
        <section className="about-section" id="hero">
            <div className="about-left">
                <img
                    src={JoImage}
                    alt="Joanna"
                />
            </div>
            <div className="right-about">
                <h1>Joanna Boutserou</h1>
                <p className="developer">Software Developer</p>
                <div className="about-right">
                    <h2>About me</h2>
                    <p>I am a graduate in Information Technology Applications with experience in Web development. Currently based in Athens, Greece. Passionate about development, I enjoy creating responsive, user-focused digital experiences while continuously expanding my skills through new frameworks, tools, and real-world projects.</p>
                </div>
                <div className="about-buttons">
                    <a href={`${import.meta.env.BASE_URL}Joanna_Boutserou_CV.pdf`} download="Joanna_Boutserou_CV.pdf">
                        Download CV
                    </a>
                    <a href="#contact"
                    onClick={(e) => {
                        e.preventDefault();
                        scrollToSection("contact");
                    }}>
                        Get In Touch
                    </a>
                </div>
            </div>
            
        </section>
    );
}