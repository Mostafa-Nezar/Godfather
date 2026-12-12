import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Reveal } from "../components";
import { castImages, enemies, familyMembers } from "../data";

export default function Home() {
  const [trailerOpen, setTrailerOpen] = useState(false);

  useEffect(() => {
    if (!trailerOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setTrailerOpen(false);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [trailerOpen]);

  return (
    <>
      <section className="hero">
        <div className="hero-backdrop" aria-hidden="true" />
        <div className="hero-frame">
          <Reveal className="hero-copy">
            <p className="eyebrow">Neo-Noir · 1972</p>
            <h1><span>Power has</span><strong>a presence.</strong></h1>
            <p className="hero-text">
              A world built on loyalty, where destinies are decided in silence.
              Enter an unforgettable underworld.
            </p>
            <div className="hero-actions">
              <Link className="primary-button" to="/story">
                Explore the story <span>→</span>
              </Link>
              <button
                className="play-button"
                type="button"
                onClick={() => setTrailerOpen(true)}
              >
                <span className="play-icon" />Official trailer
              </button>
            </div>
          </Reveal>

          <Reveal className="hero-mark">
            <span className="mark-the">THE</span>
            <strong>GODFATHER</strong>
            <small>PART I</small>
          </Reveal>

          <Reveal className="hero-index">
            <span>01</span><i /><small>04</small>
          </Reveal>
        </div>

        <div className="hero-meta">
          <div><span>Directed by</span><strong>Francis Ford Coppola</strong></div>
          <div><span>Release</span><strong>March 24, 1972</strong></div>
          <div><span>Runtime</span><strong>2h 55m</strong></div>
        </div>

        <Link className="scroll-cue" to="/story">
          <span>Scroll</span><i />
        </Link>

        {trailerOpen && (
          <div
            className="trailer-modal open"
            role="dialog"
            aria-modal="true"
            aria-label="Official trailer"
            onClick={() => setTrailerOpen(false)}
          >
            <button
              className="modal-close"
              type="button"
              aria-label="Close"
              onClick={() => setTrailerOpen(false)}
            >×</button>
            <div
              className="trailer-frame"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="trailer-art">
                <span>THE GODFATHER</span><strong>1972</strong>
              </div>
            </div>
          </div>
        )}
      </section>

      <section className="home-circle">
        <Reveal className="circle-heading">
          <p>THE CORLEONE FAMILY · 1972</p>
          <h2>Family is the greatest power.</h2>
        </Reveal>
        <Reveal className="circle-intro">
          <p>
            At the center of an empire stands a family. Blood, loyalty,
            friendship and betrayal define the world of Don Vito Corleone.
          </p>
          <span>12 family figures · 8 opposing figures</span>
        </Reveal>
      </section>

      <section className="portrait-chapter chapter-copper">
        <Reveal className="chapter-visual">
          <img src={castImages.vito} alt="The Godfather theatrical poster" />
        </Reveal>
        <Reveal className="chapter-copy">
          <span>01 · The Patriarch</span>
          <h3>Don Vito Corleone</h3>
          <p>The man whose name commands respect.</p>
          <Link className="inline-link" to="/family">Discover the family →</Link>
        </Reveal>
      </section>

      <section className="portrait-chapter chapter-dark reverse-chapter">
        <Reveal className="chapter-visual">
          <img src={castImages.michael} alt="Michael Corleone" />
        </Reveal>
        <Reveal className="chapter-copy">
          <span>02 · The Successor</span>
          <h3>Michael Corleone</h3>
          <p>The reluctant son who becomes the new Don.</p>
          <Link className="inline-link light-link" to="/family">Explore his story →</Link>
        </Reveal>
      </section>

      <section className="home-family">
        <div className="home-section-heading">
          <Reveal>
            <p>THE CORLEONE HOUSE</p>
            <h2>One name.<br />Many loyalties.</h2>
          </Reveal>
          <Reveal className="home-section-intro">
            <p>
              Blood makes the family. Trust decides who stands closest to the
              Don, and who will inherit the decisions he leaves behind.
            </p>
            <Link className="inline-link" to="/family">
              Step inside the family <span>→</span>
            </Link>
          </Reveal>
        </div>

        <div className="family-house">
          {familyMembers.slice(0, 1).map((person) => (
            <Reveal className="family-don" key={person.name}>
              <img src={person.image} alt={person.imageAlt || person.name} loading="lazy" />
              <div>
                <span>Head of the family</span>
                <h3>{person.name}</h3>
                <small>{person.actor}</small>
              </div>
            </Reveal>
          ))}

          <div className="family-lineage">
            <Reveal className="family-lineage-heading">
              <span>01 — The bloodline</span>
              <h3>His children, four different legacies.</h3>
            </Reveal>
            <div className="family-children">
              {familyMembers.slice(1, 5).map((person, index) => (
                <Reveal className="family-child" key={person.name}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h4>{person.name}</h4>
                  <small>{person.role}</small>
                </Reveal>
              ))}
            </div>
            <div className="family-advisors">
              <span>02 — The inner circle</span>
              {familyMembers.slice(5, 8).map((person) => (
                <div className="family-advisor" key={person.name}>
                  <strong>{person.name}</strong>
                  <small>{person.role}</small>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="home-opposition">
        <div className="home-section-heading opposition-heading">
          <Reveal>
            <p>THE FIVE FAMILIES · THE OPPOSITION</p>
            <h2>Power never goes unchallenged.</h2>
          </Reveal>
          <Reveal className="home-section-intro">
            <p>
              Rivals, business partners and betrayers all test the Corleone
              code. One offer starts a war that reaches far beyond New York.
            </p>
          </Reveal>
        </div>

        {enemies.slice(0, 1).map((person) => (
          <Reveal className="opposition-feature" key={person.name}>
            <div className="opposition-feature-image">
              {person.image && (
                <img src={person.image} alt={person.imageAlt || person.name} loading="lazy" />
              )}
            </div>
            <div className="opposition-feature-copy">
              <span>01 · The catalyst</span>
              <h3>{person.name}</h3>
              <small>{person.actor} · {person.role}</small>
              <p>{person.description}</p>
              <blockquote>“I don't like violence, Tom. I'm a businessman.”</blockquote>
              <Link className="inline-link light-link" to="/story">
                Follow the conflict <span>→</span>
              </Link>
            </div>
          </Reveal>
        ))}

        <div className="opposition-roster">
          <div className="opposition-roster-heading">
            <span>THE RIVALRY MAP</span>
            <p>Every alliance has a price.</p>
          </div>
          {enemies.slice(1).map((person, index) => (
            <Reveal className="opposition-entry" key={person.name}>
              <span>{String(index + 2).padStart(2, "0")}</span>
              <div>
                <h3>{person.name}</h3>
                <small>{person.role}</small>
              </div>
              <p>{person.description}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
