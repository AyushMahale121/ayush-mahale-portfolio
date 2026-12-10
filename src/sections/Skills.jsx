import {
  ChartNoAxesCombined,
  ClipboardCheck,
  Compass,
  Wrench,
} from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import {
  levelLabels,
  levelLegend,
  skillGroups,
} from "../data/skills";

const icons = {
  compass: Compass,
  chart: ChartNoAxesCombined,
  test: ClipboardCheck,
  tool: Wrench,
};

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="Capabilities"
            title="Skills, with the learning made visible."
            description="A realistic picture rather than a wall of logos. Levels describe how each skill has been used so far — there are no invented percentages and no expert claims for work still being studied."
          />
        </Reveal>

        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = icons[group.icon];
            return (
              <Reveal
                as="article"
                key={group.id}
                className="skill-card"
                delay={index * 70}
              >
                <div className="skill-head">
                  <span className="skill-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <div>
                    <h3>{group.title}</h3>
                    <p className="skill-note">{group.note}</p>
                  </div>
                </div>

                <ul className="skill-list">
                  {group.items.map((item) => (
                    <li key={item.name} className="skill-item">
                      <span className="skill-name">
                        {item.name}
                        {item.detail && (
                          <small className="skill-detail">{item.detail}</small>
                        )}
                      </span>
                      <span className={`level level--${item.level}`}>
                        {levelLabels[item.level]}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="skills-legend" delay={120}>
          <p className="skills-legend-title">How to read the levels</p>
          <ul>
            {levelLegend.map((item) => (
              <li key={item.level}>
                <span className={`level level--${item.level}`}>
                  {levelLabels[item.level]}
                </span>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
