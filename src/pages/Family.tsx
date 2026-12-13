import { Link } from "react-router-dom";
import { Reveal } from "../components";
import { castImages, tmdbBackdrop, tmdbPoster } from "../data";

export default function Family() {
  return (
    <section className="family page-section">
      <div className="family-stage">
        <Reveal className="section-heading light">
          <p>02 · The Family</p>
          <h2>The Corleone legacy.</h2>
        </Reveal>

        <div className="family-layout">
          <Reveal className="portrait">
            <img src={castImages.vito} alt="The Godfather original film poster" />
            <div className="portrait-name">
              <span>Head of the Family</span>
              <strong>VITO CORLEONE</strong>
            </div>
          </Reveal>

          <Reveal className="family-quote">
            <p>
              A family is more than a name. It is a legacy passed down and
              a mystery guarded by the powerful.
            </p>
            <div className="signature">Corleone</div>
            <p className="vito-intro">
              Vito Andolini arrived from Sicily as a frightened child. He
              became Don Corleone by choosing restraint over noise, friendship
              over spectacle, and calculation over impulse.
            </p>
            <Link className="inline-link light-link" to="/legacy">
              Discover the legacy <span>→</span>
            </Link>
          </Reveal>
        </div>

        <div className="vito-chapters">
          <Reveal className="vito-chapter">
            <div className="vito-chapter-image">
              <img src={tmdbPoster} alt="The Godfather poster" />
            </div>
            <div className="vito-chapter-copy">
              <span>1945 · The wedding hour</span>
              <h3>Every favor has a witness.</h3>
              <p>
                On Connie's wedding day, Vito sits apart from the music and
                guests. The long room, the dark suit and the line of visitors
                turn an ordinary family celebration into a lesson about power.
              </p>
              <blockquote>
                “I'm gonna make him an offer he can't refuse.”
              </blockquote>
              <small>Don Vito Corleone</small>
            </div>
          </Reveal>

          <Reveal className="vito-chapter reverse">
            <div className="vito-chapter-image">
              <img src={tmdbBackdrop} alt="The Godfather film backdrop" />
            </div>
            <div className="vito-chapter-copy">
              <span>The study · The Corleone code</span>
              <h3>A favor is never forgotten.</h3>
              <p>
                The opening conversation between Vito and Amerigo Bonasera
                establishes the Don's authority and his understanding of
                loyalty, respect and obligation.
              </p>
              <div className="vito-values">
                <div><strong>Respect</strong><span>Never demanded twice</span></div>
                <div><strong>Family</strong><span>Above every alliance</span></div>
                <div><strong>Reason</strong><span>Measured before revenge</span></div>
              </div>
            </div>
          </Reveal>

          <Reveal className="vito-chapter">
            <div className="vito-chapter-copy">
              <span>The Bonasera conversation</span>
              <h3>A conversation that defines the Don.</h3>
              <blockquote>
                “I believe in America.”
              </blockquote>
              <small>Amerigo Bonasera</small>
              <p>
                Bonasera comes to Vito seeking justice. Vito reminds him that
                friendship and respect should have brought him to the Don
                long before he needed a favor.
              </p>
              <blockquote>
                “You don't even think to call me Godfather.”
              </blockquote>
              <small>Don Vito Corleone</small>
            </div>
          </Reveal>
        </div>

        <div className="family-cards character-cards">
          <Reveal className="character-card michael-card">
            <img src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNZIyMhWv3c9ojmYaDi63BRgBruPyQQzWLz1nBhzZIIQ&s=10"} alt="Al Pacino as Michael Corleone" />
            <div className="character-overlay">
              <span>01 · Michael Corleone</span>
              <blockquote>
                “It's not personal, Sonny. It's strictly business.”
              </blockquote>
              <p>
                The youngest son who transforms from a war hero outside the
                family business into the next Don.
              </p>
            </div>
          </Reveal>

          <Reveal className="character-card">
            <img src={castImages.fredo} alt="John Cazale as Fredo Corleone" />
            <div className="character-overlay">
              <span>02 · Fredo Corleone</span>
              <blockquote>
                “I know it was you, Fredo. You broke my heart.”
                <small>— Michael Corleone · The Godfather Part II</small>
              </blockquote>
              <p>
                The middle son who struggles to find his place and earn
                recognition within the family.
              </p>
            </div>
          </Reveal>

          <Reveal className="character-card">
            <img src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREMt4kZ_uyE8IjnQuMrNk1hVbxGGnUHSoSNqsTzAVidA&s=10"} alt="James Caan as Sonny Corleone" />
            <div className="character-overlay">
              <span>03 · Sonny Corleone</span>
              <blockquote>
                “Never tell anybody outside the family what you're thinking.”
                <small>— Don Vito Corleone · The Godfather</small>
              </blockquote>
              <p>
                The eldest son, whose loyalty and temper shape the family's
                response to its enemies.
              </p>
            </div>
          </Reveal>
        </div>

        <section className="family-dynamics">
          <Reveal className="wide-heading">
            <p>BEHIND THE NAME</p>
            <h2>A family held together by more than blood.</h2>
          </Reveal>
          <div className="family-dynamics-grid">
            <Reveal className="family-dynamic">
              <span>01 · The bloodline</span>
              <h3>Inheritance</h3>
              <p>
                Sonny, Fredo, Michael and Connie each inherit a different
                relationship to Vito's power. Michael's rise changes what
                being a Corleone asks of them all.
              </p>
            </Reveal>
            <Reveal className="family-dynamic">
              <span>02 · The confidant</span>
              <h3>Chosen family</h3>
              <p>
                Adopted into the household, Tom Hagen becomes its consigliere.
                His place shows that loyalty and trust can matter as much as
                the family name.
              </p>
            </Reveal>
            <Reveal className="family-dynamic">
              <span>03 · The cost</span>
              <h3>Protection and control</h3>
              <p>
                The Corleones protect their own, but that protection carries
                obligations. As Michael takes command, the boundary between
                care and control grows harder to see.
              </p>
            </Reveal>
          </div>
        </section>
      </div>
    </section>
  );
}
