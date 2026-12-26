import "./ProjectModal.css";
import type { Project } from "../../types/Project";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useUI } from "../../context/UIContent";

interface ProjectModalProps {
    readonly project: Project;
    readonly onClose: () => void;
}


export default function ProjectModal(
    
    {
        project,
        onClose,
    }: ProjectModalProps) 
    {

    const closeButtonRef = useRef<HTMLButtonElement>(null);
    const onCloseRef = useRef(onClose);

    const {
        setIsMenuOpen,
        setIsModalOpen,
    } = useUI();

    useEffect(() => {
        onCloseRef.current = onClose;
    }, [onClose]);

    // Keep keyboard and screen reader users inside the dialog while it is open,
    // then put them back on the card they came from.
    useEffect(() => {
        const opener = document.activeElement as HTMLElement | null;
        const page = document.getElementById("root");

        const closeOnEscape = (e: KeyboardEvent) => {
            if (e.key === "Escape") onCloseRef.current();
        };

        document.addEventListener("keydown", closeOnEscape);
        page?.setAttribute("inert", "");
        closeButtonRef.current?.focus();

        return () => {
            document.removeEventListener("keydown", closeOnEscape);
            page?.removeAttribute("inert");
            opener?.focus({ preventScroll: true });
        };
    }, []);

    useEffect(() => {
        setIsMenuOpen(false);
        setIsModalOpen(true);

        document.body.style.overflowY = "hidden";
        document.documentElement.style.overflowY = "hidden";
        return () => {
            setIsModalOpen(false);
            document.body.style.overflowY = "";
            document.documentElement.style.overflowY = "";
        };
    }, [setIsMenuOpen, setIsModalOpen]);

    return createPortal(
        <div className="project-modal-overlay" onClick={onClose}>
            <div
                className="project-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-modal-title"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    ref={closeButtonRef}
                    type="button"
                    className="close-button"
                    aria-label="Close case study"
                    onClick={onClose}
                >
                    ✕
                </button>

                <h2 id="project-modal-title">{project.title}</h2>

                <p>{project.longDescription}</p>

                <div className="modal-grid">
                    <div className="modal-list-l">
                        <h3>Development Process</h3>

                        <ul>
                            {project.developmentProcess.map((step) => (
                                <li key={step}>{step}</li>
                            ))}
                        </ul>
                    </div>

                    <div className="modal-list-r">
                        <h3>Technologies Used:</h3>

                        <ul>
                            {project.technologies.map((technology) => (
                                <li key={technology}>
                                    {technology}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <img
                    src={project.image}
                    alt={`Home page of the ${project.title} website`}
                />

                <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Visit Website
                    <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
            </div>
        </div>,
        document.body
    );
}