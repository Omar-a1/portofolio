import Image from "next/image";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-editorial-row">
      {/* Project Visual Preview */}
      <div className="project-preview-box">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 860px) 100vw, 290px"
        />
      </div>

      {/* Project Editorial Content */}
      <div className="project-info-area">
        <div>
          <div className="project-top-meta">
            <span className="project-num">PROJECT {project.num}</span>
            <span className="project-category-badge">{project.category}</span>
          </div>

          <h3 className="project-headline">{project.title}</h3>

          <p className="project-problem-text">{project.problemSolved}</p>

          <ul className="project-tags-row">
            {project.tags.map((tag, i) => (
              <li key={i} className="project-tag-item">
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div className="project-links-group">
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link-main"
          >
            <span>معاينة مباشرة</span>
            <span aria-hidden="true">↗</span>
          </a>

          {/* <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link-github"
          >
            <span>مستودع الكود</span>
            <span aria-hidden="true">↗</span>
          </a> */}
        </div>
      </div>
    </article>
  );
}
