import "./NavBar.css";

import { useRef, useEffect } from "react";
import { gsap, useGSAP, ScrollSmoother } from "../../lib/gsap";

import { useUI } from "../../context/UIContent";

export default function NavBar() {
    const mobileMenuRef = useRef<HTMLUListElement>(null);
    const tl = useRef<GSAPTimeline | null>(null);

    const {
        isMenuOpen,
        setIsMenuOpen,
        isModalOpen,
    } = useUI();

    const scrollToSection = (id: string) => {
        const section = document.getElementById(id);

        if (!section) return;

        ScrollSmoother.get()?.scrollTo(section, true, "top 120px");

        setIsMenuOpen(false);
    };

    useGSAP(() => {
        if (!mobileMenuRef.current) return;

        gsap.set(mobileMenuRef.current, {
            autoAlpha: 0,
            y: -20,
        });

        tl.current = gsap.timeline({ paused: true });

        tl.current
            .to(mobileMenuRef.current, {
                autoAlpha: 1,
                y: 0,
                duration: 0.3,
                ease: "power2.out",
            })
            .from(
                ".mobile-nav li",
                {
                    x: -20,
                    opacity: 0,
                    stagger: 0.08,
                    duration: 0.25,
                    ease: "power2.out",
                },
                "-=0.15"
            );
    }, []);

    useEffect(() => {
        if (!tl.current) return;

        if (window.innerWidth > 1000) return;

        if (isMenuOpen) {
            tl.current.play();
        } else {
            tl.current.reverse();
        }
    }, [isMenuOpen]);

    return (
        <nav className="nav-bar">

            {/* Desktop */}
            <div className="desktop-nav">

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

                <ul>
                    <li>
                        <a
                            href="#journey"
                            onClick={(e) => {
                                e.preventDefault();
                                scrollToSection("journey");
                            }}
                        >
                            JOURNEY
                        </a>
                    </li>
                    <li>
                        <a href="#skills"
                            onClick={(e) => {
                                e.preventDefault();
                                scrollToSection("skills");
                            }}>
                            SKILLS
                        </a>
                    </li>
                    <li>
                        <a href="#projects"
                            onClick={(e) => {
                                e.preventDefault();
                                scrollToSection("projects");
                            }}>
                            PROJECTS
                        </a>
                    </li>
                    <li>
                        <a href="#other"
                            onClick={(e) => {
                                e.preventDefault();
                                scrollToSection("other");
                            }}>
                            OTHER
                        </a>
                    </li>

                    <li>
                        <a href="#contact"
                            onClick={(e) => {
                                e.preventDefault();
                                scrollToSection("contact");
                            }}>
                            GET IN TOUCH
                        </a>
                    </li>
                </ul>
            </div>

            {/* Mobile */}

            <button
                disabled={isModalOpen}
                className={`burger ${isMenuOpen ? "open" : ""}`}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
                <span />
                <span />
                <span />
            </button>

            <ul
                ref={mobileMenuRef}
                className="mobile-nav"
            >
                <li>
                    <a
                        href="#journey"
                        onClick={(e) => {
                            e.preventDefault();
                            scrollToSection("journey");
                        }}
                    >
                        Journey
                    </a>
                </li>
                <li>
                    <a
                        href="#skills"
                        onClick={(e) => {
                            e.preventDefault();
                            scrollToSection("skills");
                        }}
                    >
                        Skills
                    </a>
                </li>
                <li>
                    <a
                        href="#projects"
                        onClick={(e) => {
                            e.preventDefault();
                            scrollToSection("projects");
                        }}
                    >
                        Projects
                    </a>
                </li>
                <li>
                    <a
                        href="#contact"
                        onClick={(e) => {
                            e.preventDefault();
                            scrollToSection("contact");
                        }}
                    >
                        Contact
                    </a>
                </li>
            </ul>
        </nav>
    );
}