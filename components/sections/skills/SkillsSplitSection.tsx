import { SectionHeader } from "@/components/ui";
import { skillColumns } from "@/data/portfolio";
import SkillColumn from "./SkillColumn";

export default function SkillsSplitSection() {
  return (
    <section id="skills" className="editorial-section">
      <div className="site-container">
        <SectionHeader
          index="02"
          label="القدرات والخبرة التقنية"
          title="تقسيم التخصص التقني"
          lead="تنظيم واضح ومنفصل للمهارات التقنية لتمكين العملاء والفرق البرمجية من تقييم مجالات العمل بثقة ودقة."
        />

        <div className="stack-split-grid">
          {skillColumns.map((column) => (
            <SkillColumn key={column.id} column={column} />
          ))}
        </div>
      </div>
    </section>
  );
}
