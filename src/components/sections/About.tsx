import { content } from "@/resources/content";
import { dictionary } from "@/i18n";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { LitText } from "@/components/home/LitText";
import { withBasePath } from "@/lib/basePath";

export function About() {
  const { photo, fullName } = content.personal;

  return (
    <section id="about" className="h-sec h-paper">
      <div className="h-wrap">
        <SectionHeading text={dictionary.about.heading} />

        <div className="about-layout">
          {photo && (
            <figure className="about-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={withBasePath(photo)} alt={fullName} loading="lazy" />
            </figure>
          )}

          <div className="about-body">
            <h3 className="sr-only">{dictionary.about.whoAmI}</h3>
            <LitText text={content.about.intro} className="about-lead" />

            <div className="about-cols">
              <div>
                <h3>{dictionary.about.whatIDo}</h3>
                <p>{content.about.whatIDo}</p>
              </div>
              <div>
                <h3>{dictionary.about.lookingFor}</h3>
                <p>{content.about.lookingFor}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="skills">
          <h3>{dictionary.about.skillsTitle}</h3>
          <dl>
            {content.skills.map((group) => (
              <div key={group.area} className="skills-row">
                <dt>{group.area}</dt>
                <dd>
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
