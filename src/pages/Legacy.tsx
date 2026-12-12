import { Link } from "react-router-dom";
import { Reveal } from "../components";
import { PartTwoPoster, Scene } from "../data";

export default function Legacy() {
  return (
    <section className="legacy page-section">
      <div className="legacy-grid">
        <Reveal className="legacy-copy">
          <p className="eyebrow">03 · The Legacy</p>
          <h2>When the shadow speaks, <em>an empire listens.</em></h2>
          <p>
            A visual world inspired by cold whispers, dark streets, and the
            classic atmosphere of old cinema. Timeless filmmaking meets
            the enduring world of the Corleones.
          </p>
          <div className="award-row">
            <span>3 Academy Awards</span>
            <span>11 Oscar nominations</span>
          </div>
          <Link className="outline-button" to="/">
            Back home <span>↑</span>
          </Link>
        </Reveal>

        <Reveal className="legacy-image">
          <img src={Scene} alt="Godfather-inspired noir artwork" />
          <div className="glow" />
        </Reveal>
      </div>

      <div className="production-strip">
        <Reveal><span>Picture</span><strong>The Godfather</strong></Reveal>
        <Reveal><span>Music</span><strong>Nino Rota</strong></Reveal>
        <Reveal><span>Director</span><strong>Francis Ford Coppola</strong></Reveal>
        <Reveal><span>Release</span><strong>1972</strong></Reveal>
      </div>

      <section className="legacy-continuation vito-chapter reverse">
        <div className="vito-chapter-image">
          <img src={PartTwoPoster} alt="The Godfather Part II poster" loading="lazy" />
        </div>
        <Reveal className="vito-chapter-copy">
          <span>1974 · The story continues</span>
          <h3>A legacy carried into the next generation.</h3>
          <p>
            The Godfather Part II follows the Corleone family across two
            generations, setting Vito's beginnings against Michael's growing
            isolation as head of the family.
          </p>
          <Link className="inline-link light-link" to="/family">
            Return to the family <span>→</span>
          </Link>
        </Reveal>
      </section>
    </section>
  );
}
