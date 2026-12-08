interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  lead?: string;
}

export default function SectionHeader({
  index,
  label,
  title,
  lead,
}: SectionHeaderProps) {
  return (
    <>
      <div className="section-label-bar">
        <span className="section-index-num">
          {index} {"//"}
        </span>
        <span className="section-label-text">{label}</span>
      </div>

      <h2 className="section-heading-main">{title}</h2>
      {lead && <p className="section-lead-text">{lead}</p>}
    </>
  );
}
