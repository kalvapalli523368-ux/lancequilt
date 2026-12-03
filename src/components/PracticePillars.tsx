import { PRACTICE_SECTIONS } from '../data/lancequiltData';
import { PracticeIllustration } from './PracticeIllustrations';
import './PracticePillars.css';

export function PracticePillars() {
  return (
    <div id="practices">
      {PRACTICE_SECTIONS.map((section, idx) => {
        const isReversed = idx % 2 === 1;
        return (
          <section
            key={section.id}
            id={section.id}
            className={`practice-band ${isReversed ? 'practice-band--muted' : ''}`}
          >
            <div className="container">
              <div
                className={`practice-split ${isReversed ? 'practice-split--reverse' : ''}`}
              >
                <div className="practice-split__content">
                  <span className="mono-label mono-label--copper practice-split__eyebrow">
                    {section.index} // {section.label}
                  </span>
                  <h2 className="practice-split__title">{section.title}</h2>
                  <p className="practice-split__text">{section.description}</p>
                  <ul className="practice-split__points">
                    {section.keyPoints.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>

                <div className="practice-split__media">
                  <PracticeIllustration id={section.id} />
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
