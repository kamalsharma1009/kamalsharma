import { PERSONAL } from '../../data/personal';
import { EDUCATION } from '../../data/experience';
import dossierImg from '../../assets/images/kamal-dossier.webp';
import './About.css';

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container about__grid">
        <div data-reveal>
          <div className="about__eyebrow">
            <span>01 // THE STORY</span>
          </div>

          <h2 className="about__heading">
            {PERSONAL.about.headingLine1}
            <span className="about__heading-red">{PERSONAL.about.headingLine2}</span>
          </h2>

          <div className="about__paragraphs">
            {PERSONAL.about.paragraphs.map((text, idx) => (
              <p key={idx} className="about__paragraph">
                {text}
              </p>
            ))}
          </div>

          <div className="about__edu-grid">
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="about__edu-item">
                <div className="about__edu-period">{edu.period}</div>
                <div className="about__edu-degree">{edu.degree}</div>
                <div className="about__edu-inst">{edu.institution}</div>
                <div className="about__edu-score">{edu.score}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="about__visual" data-reveal>
          <div className="about__frame">
            <img
              src={dossierImg}
              alt="Kamal Sharma in formal suit"
              className="about__img"
              loading="lazy"
            />
            <span className="about__stamp">SUBJECT // KAMAL SHARMA</span>
          </div>
        </div>
      </div>
    </section>
  );
}
