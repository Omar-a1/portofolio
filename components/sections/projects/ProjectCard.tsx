import Image from "next/image";
import { ArrowUpLeft } from "lucide-react";
import { toArabicNumerals } from "@/components/ui/carousel";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const displayIndex = toArabicNumerals(index + 1).padStart(2, "٠");

  return (
    <article className="project-card">
      {/* Visual Media Frame */}
      <div className="project-card-media">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 639px) 88vw, (max-width: 1023px) 62vw, 46vw"
        />
        <div className="project-card-media-overlay" aria-hidden="true" />
        <div className="project-card-badges">
          <span className="project-card-num-badge">
            <span className="project-card-num-dot" aria-hidden="true" />
            <span>{displayIndex}</span>
          </span>
          <span className="project-card-category-pill">{project.category}</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="project-card-body">
        <div className="project-card-content">
          <h3 className="project-card-title">{project.title}</h3>
          <p className="project-card-desc">{project.problemSolved}</p>
        </div>

        <ul className="project-card-tags" aria-label="التقنيات المستخدمة">
          {project.tags.map((tag, i) => (
            <li key={i} className="project-card-tag">
              {tag}
            </li>
          ))}
        </ul>

        {project.demoNote && (
          <p className="project-card-demo-note">{project.demoNote}</p>
        )}

        <div className="project-card-footer">
          <div className="project-card-actions">
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card-cta"
            >
              <span>{project.demoLabel ?? "معاينة مباشرة"}</span>
              <ArrowUpLeft size={16} strokeWidth={2.3} aria-hidden="true" />
            </a>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card-github-link"
            >
              <span>الكود</span>
              <ArrowUpLeft size={15} strokeWidth={2.1} aria-hidden="true" />
            </a>
          </div>

          <span className="project-card-code-num" aria-hidden="true">
            #{project.num}
          </span>
        </div>
      </div>
    </article>
  );
}
