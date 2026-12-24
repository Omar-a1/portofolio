"use client";

import {
  SectionHeader,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  CarouselIndicators,
} from "@/components/ui";
import { projectsList, githubProfile } from "@/data/portfolio";
import ProjectCard from "./ProjectCard";
import GithubCard from "./GithubCard";

export default function ProjectsSection() {
  return (
    <section id="projects" className="editorial-section projects-section-horizontal">
      <div className="site-container">
        <Carousel
          dir="rtl"
          className="projects-carousel-wrapper"
          opts={{
            align: "start",
            direction: "rtl",
            dragFree: false,
            containScroll: "trimSnaps",
          }}
        >
          <div className="projects-section-topbar">
            <div className="projects-section-header-group">
              <SectionHeader
                index="03"
                label="أعمال مختارة"
                title="المشاريع المنفذة"
                lead="أمثلة واقعية على تطبيقات وأنظمة قمت بتطويرها لحل مشكلات فعلية وتقديم قيمة حقيقية للمستخدمين."
              />
            </div>

            <div className="projects-carousel-controls-top">
              <CarouselPrevious />
              <CarouselNext />
            </div>
          </div>

          <CarouselContent className="projects-carousel-track">
            {projectsList.map((project, index) => (
              <CarouselItem
                key={project.id}
                className="projects-carousel-slide"
              >
                <ProjectCard project={project} index={index} />
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="projects-carousel-footer">
            <CarouselIndicators useArabicNumbers />
            <div className="projects-carousel-controls-mobile">
              <CarouselPrevious />
              <CarouselNext />
            </div>
          </div>
        </Carousel>

        <GithubCard profile={githubProfile} />
      </div>
    </section>
  );
}
