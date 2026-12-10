export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  as: Tag = "h2",
}) {
  return (
    <div className={`section-head ${align === "center" ? "section-head--center" : ""}`}>
      <p className="eyebrow">
        {index && <span className="eyebrow-index">{index}</span>}
        {index && <span className="eyebrow-rule" aria-hidden="true" />}
        <span>{eyebrow}</span>
      </p>
      <Tag className="section-title">{title}</Tag>
      {description && <p className="section-lede">{description}</p>}
    </div>
  );
}
