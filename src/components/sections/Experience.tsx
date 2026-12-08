import { content } from "@/resources/content";
import { dictionary } from "@/i18n";
import { formatMonth } from "@/lib/formatDate";
import { SectionHeading } from "@/components/layout/SectionHeading";

function formatRange(start: string, end: string) {
  return `${formatMonth(start)} — ${end === "present" ? dictionary.experience.present : formatMonth(end)}`;
}

export function Experience() {
  return (
    <section id="experience" className="h-sec h-ink">
      <div className="h-wrap">
        <SectionHeading text={dictionary.experience.heading} />

        <ol className="tl">
          {content.experience.map((exp) => (
            <li key={`${exp.company}-${exp.startDate}`} className="tl-item">
              <p className="tl-when">{formatRange(exp.startDate, exp.endDate)}</p>
              <div className="tl-body">
                <h3>{exp.role}</h3>
                <p className="tl-where">
                  {exp.company}
                  {exp.location ? ` · ${exp.location}` : ""}
                </p>
                {exp.highlights.length > 0 && (
                  <ul>
                    {exp.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
