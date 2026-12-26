import "./ProjectCard.css";
import type { Project } from "../../types/Project";

interface ProjectCardProps {
    readonly project: Project;
    readonly onOpen: (project: Project) => void;
}

export default function ProjectCard({
    project,
    onOpen,
}: ProjectCardProps) {
    return (
        <article className="project-card">
            <img
                src={project.image}
                alt=""
            />

            <div className="project-content">
                <div className="project-header">
                    <h3>{project.title}</h3>
                    <span>{project.year}</span>
                </div>
            
                <p>{project.shortDescription}</p>

                <p className="project-arrow">See Case Study ➜</p>

            </div>
            <button
                type="button"
                className="project-card-link"
                aria-label={`See case study: ${project.title}`}
                aria-haspopup="dialog"
                onClick={() => onOpen(project)}
            ></button>
        </article>
    );

}