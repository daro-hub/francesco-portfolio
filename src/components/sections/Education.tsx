import { content } from "@/resources/content";
import { dictionary } from "@/i18n";
import { formatMonth } from "@/lib/formatDate";
import { SectionHeading } from "@/components/layout/SectionHeading";

export function Education() {
  return (
    <section id="education" className="h-sec h-paper">
      <div className="h-wrap">
        <SectionHeading text={dictionary.education.heading} />

        <ol className="tl">
          {content.education.map((edu) => (
            <li key={`${edu.institution}-${edu.startDate}`} className="tl-item">
              <p className="tl-when">
                {formatMonth(edu.startDate)} —{" "}
                {edu.endDate === "present" ? dictionary.experience.present : formatMonth(edu.endDate)}
              </p>
              <div className="tl-body">
                <h3>{edu.degree}</h3>
                <p className="tl-where">
                  {edu.institution}
                  {edu.location ? ` · ${edu.location}` : ""}
                </p>
                {edu.details && edu.details.length > 0 && (
                  <ul>
                    {edu.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="edu-extra">
          {content.languages.length > 0 && (
            <div>
              <h3 className="h-sign">{dictionary.education.languagesTitle}</h3>
              <dl className="langs">
                {content.languages.map((lang) => (
                  <div key={lang.language}>
                    <dt>{lang.language}</dt>
                    <dd>{lang.level}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {content.volunteer.length > 0 && (
            <div>
              <h3 className="h-sign">{dictionary.education.volunteerTitle}</h3>
              {content.volunteer.map((entry) => (
                <div key={entry.organization} className="volunteer">
                  <p className="volunteer-role">
                    {entry.role} <span>· {entry.organization}</span>
                  </p>
                  {entry.period && <p className="volunteer-when">{entry.period}</p>}
                  {entry.description && <p className="volunteer-desc">{entry.description}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
