import { SectionHeader } from "@/components/ui";
import { projectsList } from "@/data/portfolio";
import ProjectCard from "./ProjectCard";

export default function ProjectsSection() {
  return (
    <section id="projects" className="editorial-section">
      <div className="site-container">
        <SectionHeader
          index="03"
          label="أعمال مختارة"
          title="المشاريع المنفذة"
          lead="أمثلة واقعية على تطبيقات وأنظمة قمت بتطويرها لحل مشكلات فعلية وتقديم قيمة حقيقية للمستخدمين."
        />

        <div className="projects-editorial-list">
          {projectsList.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
