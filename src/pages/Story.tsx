import { Link } from "react-router-dom";
import { Reveal } from "../components";
import {
  characterQuotes,
  FredoMoment,
  familyMembers,
  MoeScene,
  Poster,
  SollozzoScene,
} from "../data";

function getDonVito() {
  const person = familyMembers.find(
    (member) => member.name === "Don Vito Corleone",
  );
  if (!person || !person.image) {
    throw new Error("Don Vito Corleone must have an image in familyMembers.");
  }
  return { ...person, image: person.image };
}

const donVito = getDonVito();

const donVitoQuotes = Object.values(characterQuotes).filter(
  (quote, index, quotes) =>
    quote.by === "Don Vito Corleone" &&
    quotes.findIndex(
      (candidate) =>
        candidate.by === quote.by && candidate.text === quote.text,
    ) === index,
);

export default function Story() {
  return (
    <section className="story page-section">
      <Reveal className="section-heading">
        <p>01 · The Story</p>
        <h2>An offer you cannot refuse.</h2>
      </Reveal>

      <div className="story-grid">
        <Reveal className="story-card">
          <img src={Poster} alt="The Godfather poster" />
          <div className="card-shade" />
          <span className="card-number">1972 · NEW YORK</span>
        </Reveal>

        <Reveal className="story-copy">
          <span className="quote-mark">“</span>
          <blockquote>
            Behind every great fortune, there is a family.
          </blockquote>
          <p>
            From a loud wedding to silent rooms in shadow, the Corleone family
            moves from loyal secrets to the edge of betrayal. Every decision
            has a price, and every revenge leaves a mark.
          </p>
          <div className="stats">
            <div><strong>175</strong><span>minutes</span></div>
            <div><strong>R</strong><span>rating</span></div>
            <div><strong>9.2</strong><span>IMDb</span></div>
          </div>
          <Link className="inline-link" to="/family">
            Meet the family <span>→</span>
          </Link>
        </Reveal>
      </div>

      <div className="story-timeline">
        <Reveal>
          <span>1945</span>
          <h3>The Wedding</h3>
          <p>
            At Connie's wedding, Don Vito grants favors and receives
            Amerigo Bonasera in his private study.
          </p>
        </Reveal>
        <Reveal>
          <span>1945</span>
          <h3>The War</h3>
          <p>
            An offer involving narcotics divides the families. Michael steps
            into the conflict and changes his destiny.
          </p>
        </Reveal>
        <Reveal>
          <span>1955</span>
          <h3>The New Don</h3>
          <p>
            Michael becomes the head of the family, while the cost of loyalty
            closes around him.
          </p>
        </Reveal>
      </div>

      <section className="story-scenes">
        <Reveal className="section-heading">
          <p>Three turning points</p>
          <h2>Every choice changes the family.</h2>
        </Reveal>

        <div className="story-scene-list">
          <Reveal className="story-scene">
            <div className="story-scene-image">
              <img src={SollozzoScene} alt="Michael faces Virgil Sollozzo" loading="lazy" />
              <span>01</span>
            </div>
            <div className="story-scene-copy">
              <span>The proposal · New York</span>
              <h3>A line the family will not cross.</h3>
              <p>
                Sollozzo's offer forces the Corleones to choose between a new
                business and the rules that have kept their power intact.
                Michael's decision pulls him into the family conflict.
              </p>
            </div>
          </Reveal>

          <Reveal className="story-scene">
            <div className="story-scene-image">
              <img src={MoeScene} alt="Michael Corleone confronts Moe Greene" loading="lazy" />
              <span>02</span>
            </div>
            <div className="story-scene-copy">
              <span>Las Vegas · A change of power</span>
              <h3>The next Don sets his terms.</h3>
              <p>
                Michael's meeting with Moe Greene makes clear that the family
                is moving west and that its future will be shaped by a colder,
                more deliberate kind of authority.
              </p>
            </div>
          </Reveal>

          <Reveal className="story-scene">
            <div className="story-scene-image">
              <img src={FredoMoment} alt="Michael confronts Fredo over his betrayal" loading="lazy" />
              <span>03</span>
            </div>
            <div className="story-scene-copy">
              <span>Part II · Betrayal at home</span>
              <h3>Blood cannot undo a broken trust.</h3>
              <p>
                Fredo's betrayal turns the family's greatest promise into its
                deepest wound. Michael's response reveals the personal cost
                of protecting the Corleone name.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="don-words">
        <Reveal className="don-words-heading">
          <p>THE DON'S WORDS</p>
          <h2>Respect is never asked twice.</h2>
          <span>
            From the opening request to the lines that became part of the
            Corleone code.
          </span>
        </Reveal>

        <Reveal className="bonasera-conversation">
          <div className="bonasera-portrait">
            <img
              src={donVito.image}
              alt={donVito.imageAlt || donVito.name}
              loading="lazy"
            />
            <span>Don Vito Corleone · The Godfather (1972)</span>
          </div>
          <div className="bonasera-copy">
            <div className="conversation-heading">
              <span>THE OPENING CONVERSATION</span>
              <h3>Bonasera asks for justice.</h3>
            </div>
            <blockquote className="bonasera-transcript">
              {donVito.description}
            </blockquote>
            <cite>— Don Vito Corleone</cite>
          </div>
        </Reveal>

        <section className="family-voices">
          <Reveal className="family-voices-heading">
            <p>THE CORLEONE CIRCLE</p>
            <h2>Every member has a story to tell.</h2>
          </Reveal>

          <div className="family-voice-list">
            {familyMembers.slice(1).map((person, index) => (
              <Reveal
                className={`family-voice ${index % 2 === 1 ? "reverse" : ""}`}
                key={person.name}
              >
                <div className="family-voice-image">
                  {person.image ? (
                    <img
                      src={person.image}
                      alt={person.imageAlt || person.name}
                      loading="lazy"
                    />
                  ) : (
                    <div className="family-voice-placeholder" role="img" aria-label={`${person.name} portrait unavailable`}>
                      {person.name}
                    </div>
                  )}
                </div>
                <div className="family-voice-copy">
                  <span>{person.role}</span>
                  <h3>{person.name}</h3>
                  <small>Portrayed by {person.actor}</small>
                  <p>{person.description}</p>
                  {person.imageNote && (
                    <small className="family-voice-note">{person.imageNote}</small>
                  )}
                  {person.quote && !person.description.includes(person.quote) && (
                    <blockquote>
                      “{person.quote}”
                      {person.quoteBy && <cite>— {person.quoteBy}</cite>}
                    </blockquote>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <div className="don-quote-grid">
          {donVitoQuotes.map((quote, index) => (
            <Reveal className="don-quote" key={quote.text}>
              <span>{String(index + 1).padStart(2, "0")} · {quote.tone}</span>
              <blockquote>“{quote.text}”</blockquote>
              <cite>
                — {quote.by}
                <small>{quote.film}</small>
              </cite>
            </Reveal>
          ))}
        </div>
      </section>
    </section>
  );
}
