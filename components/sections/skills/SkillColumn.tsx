import type { SkillColumnData } from "@/data/portfolio";

interface SkillColumnProps {
  column: SkillColumnData;
}

export default function SkillColumn({ column }: SkillColumnProps) {
  return (
    <div className="stack-column">
      <div className="stack-col-header">
        <span className="stack-col-tag">{column.tag}</span>
        <h3 className="stack-col-title">{column.title}</h3>
        <p className="stack-col-desc">{column.description}</p>
      </div>

      <ul className="stack-items-list">
        {column.items.map((item, idx) => (
          <li key={idx} className="stack-item-row">
            <span className="stack-tech-name">
              <span className="tech-dot-indicator" />
              <span>{item.name}</span>
            </span>
            <span className="stack-tech-role">{item.role}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
