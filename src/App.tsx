import { useEffect, useState } from "react";
import { Link, NavLink, Navigate, Route, Routes, useLocation } from "react-router-dom";

const Poster = "/Neon%20Noir%20Mafia%20Poster.png";
const Portrait = "/Neon%20Noir%20Godfather%20Portrait.png";
const Scene = "/Neon%20Godfather%20Noir%20Scene.png";
const tmdbPoster = "https://image.tmdb.org/t/p/w780/3bhkrj58Vtu7enYsRolD1fZdja1.jpg";
const tmdbBackdrop = "https://image.tmdb.org/t/p/original/tmU7GeKVybMWFButWEGl2M4GeiP.jpg";
const castImages = {
  michael: "https://thecinemaholic.com/wp-content/uploads/2017/01/Godfather.jpg",
  vito: "https://c8.alamy.com/comp/3B5WMKE/the-godfather-1972-marlon-brando-as-don-vito-corleone-james-caan-as-sonny-corleone-salvatore-corsitto-as-bonasera-filmstill-editorial-use-only-see-special-instructions-captfs-image-supplied-by-capital-pictures-3B5WMKE.jpg",
  fredo: "https://m.media-amazon.com/images/M/MV5BNGEwYjgwOGQtYjg5ZS00Njc1LTk2ZGEtM2QwZWQ2NjdhZTE5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
  sollozzo: "https://static0.cbrimages.com/wordpress/wp-content/uploads/2025/08/the-godfather-1972-sollozzo.jpg?q=70&fit=crop&w=825&dpr=1",
  moe: "https://static1.colliderimages.com/wordpress/wp-content/uploads/2024/07/alex-rocco_moe-greene_the-godfather-1972.jpg",
  sonny: "https://c8.alamy.com/comp/3B5WNKN/the-godfather-1972-james-caan-as-sonny-corleone-gianni-russo-as-carlo-rizzi-filmstill-editorial-use-only-see-special-instructions-captfs-image-supplied-by-capital-pictures-3B5WNKN.jpg",
  tom: "https://c8.alamy.com/comp/3E2B0T0/the-godfather-1972-marlon-brando-as-don-vito-corleone-robert-duvall-as-tom-hagen-filmstill-editorial-use-only-see-special-instructions-captfs-image-supplied-by-capital-pictures-3E2B0T0.jpg",
  clemenza: "https://static1.cbrimages.com/wordpress/wp-content/uploads/2024/06/clemenza.jpg",
  tessio: "https://nofilmschool.com/media-library/salvatore-tessio-the-godfather-1972.jpg?id=63518546&width=980",
  luca: "https://static1.colliderimages.com/wordpress/wp-content/uploads/2024/05/a-close-up-image-of-lenny-montana-as-luca-brasi-in-the-godfather.jpg",
  carlo: "https://c8.alamy.com/comp/3B5WNKN/the-godfather-1972-james-caan-as-sonny-corleone-gianni-russo-as-carlo-rizzi-filmstill-editorial-use-only-see-special-instructions-captfs-image-supplied-by-capital-pictures-3B5WNKN.jpg",
  barzini: "https://static0.colliderimages.com/wordpress/wp-content/uploads/2025/09/richard-conte_emilio-barzini_the-godfather-1972-1.jpg?q=70&fit=crop&w=825&dpr=1",
  cuneo: "https://static.wikia.nocookie.net/godfather/images/9/90/Vlcsnap-2010-07-08-19h25m35s88.png/revision/latest?cb=20170805123250",
  bruno: "https://static.wikia.nocookie.net/godfather/images/5/5c/Vlcsnap-2010-06-30-21h27m36s97.png/revision/latest?cb=20170805124735",
  woltz: "https://c8.alamy.com/comp/3B5WP6R/the-godfather-1972-francis-ford-coppola-director-john-marley-as-jack-woltz-filmstill-editorial-use-only-see-special-instructions-captfs-image-supplied-by-capital-pictures-3B5WP6R.jpg",
  neri: "https://static0.cbrimages.com/wordpress/wp-content/uploads/2025/02/al-neri-in-the-godfather.png?q=70&fit=crop&w=825&dpr=1",
  kay: "https://c8.alamy.com/comp/3B5WMJB/the-godfather-1972-al-pacino-as-michael-corleone-diane-keaton-as-kay-adams-filmstill-editorial-use-only-see-special-instructions-captfs-image-supplied-by-capital-pictures-3B5WMJB.jpg",
  connie: "https://c8.alamy.com/comp/3B5WN4N/the-godfather-1972-talia-shire-as-connie-corleone-rizzi-al-martino-as-johnny-fontane-filmstill-editorial-use-only-see-special-instructions-captfs-image-supplied-by-capital-pictures-3B5WN4N.jpg",
  johnny: "https://static.wikia.nocookie.net/godfather/images/d/dd/Vlcsnap-2010-02-24-19h01m42s28.png/revision/latest/scale-to-width-down/1200?cb=20170805132202",
};

function Layout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  return (
    <>
      <div className="noise" aria-hidden="true" />
      <header className={`nav ${scrolled ? "fixed" : ""}`}>
        <Link className="brand" to="/" aria-label="The Godfather home">
          <span>THE</span>
          <strong>GODFATHER</strong>
        </Link>
        <nav className={menuOpen ? "open" : ""} aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/story">Story</NavLink>
          <NavLink to="/family">Family</NavLink>
          <NavLink to="/legacy">Legacy</NavLink>
        </nav>
        <button
          className="menu-button"
          type="button"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>
      </header>
      <main>{children}</main>
    </>
  );
}

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    setVisible(true);
  }, []);
  return <div className={`reveal ${visible ? "visible" : ""} ${className}`}>{children}</div>;
}

function Home() {
  const [trailerOpen, setTrailerOpen] = useState(false);

  useEffect(() => {
    if (!trailerOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setTrailerOpen(false);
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
          <p className="hero-text">A world built on loyalty, where destinies are decided in silence. Enter an unforgettable underworld.</p>
          <div className="hero-actions">
            <Link className="primary-button" to="/story">Explore the story <span>→</span></Link>
            <button className="play-button" type="button" onClick={() => setTrailerOpen(true)}>
              <span className="play-icon" />Official trailer
            </button>
          </div>
        </Reveal>
        <Reveal className="hero-mark"><span className="mark-the">THE</span><strong>GODFATHER</strong><small>PART I</small></Reveal>
        <Reveal className="hero-index"><span>01</span><i /><small>04</small></Reveal>
      </div>
      <div className="hero-meta">
        <div><span>Directed by</span><strong>Francis Ford Coppola</strong></div>
        <div><span>Release</span><strong>March 24, 1972</strong></div>
        <div><span>Runtime</span><strong>2h 55m</strong></div>
      </div>
      <Link className="scroll-cue" to="/story"><span>Scroll</span><i /></Link>

      {trailerOpen && (
        <div className="trailer-modal open" role="dialog" aria-modal="true" aria-label="Official trailer" onClick={() => setTrailerOpen(false)}>
          <button className="modal-close" type="button" aria-label="Close" onClick={() => setTrailerOpen(false)}>×</button>
          <div className="trailer-frame" onClick={(event) => event.stopPropagation()}>
            <div className="trailer-art"><span>THE GODFATHER</span><strong>1972</strong></div>
          </div>
        </div>
      )}
    </section>
    <section className="home-circle">
      <Reveal className="circle-heading">
        <p>THE INNER CIRCLE · A WORLD OF ALLIANCES</p>
        <h2>The family is bigger than blood.</h2>
      </Reveal>
      <Reveal className="circle-intro">
        <p>Some men carry a surname. Others carry a favor. The Corleone orbit is built by soldiers, lovers, politicians, rivals and outsiders who all learn the same lesson: every alliance becomes a debt.</p>
        <span>12 figures / one empire</span>
      </Reveal>
    </section>

    <section className="portrait-chapter chapter-copper">
      <Reveal className="chapter-visual"><img src={castImages.fredo} alt="John Cazale as Fredo Corleone" /></Reveal>
      <Reveal className="chapter-copy">
        <span>01 · The neglected son</span>
        <h3>Fredo Corleone</h3>
        <blockquote>“I'm smart. And I want respect.”</blockquote>
        <p>Fredo is gentle, impulsive and painfully visible. He wants the authority of Michael and the confidence of Sonny, but no one teaches him how to hold either. His weakness becomes a wound in the family's hierarchy.</p>
        <small>Family loyalty · Loyalty to recognition · The last mistake</small>
      </Reveal>
    </section>

    <section className="portrait-chapter chapter-dark reverse-chapter">
      <Reveal className="chapter-visual"><img src={castImages.sollozzo} alt="Al Lettieri as Virgil Sollozzo" /></Reveal>
      <Reveal className="chapter-copy">
        <span>02 · The Turk</span>
        <h3>Virgil Sollozzo</h3>
        <blockquote>“I don't like violence, Tom. I'm a businessman.”</blockquote>
        <p>Sollozzo arrives with narcotics, Tattaglia backing and a precise plan. He studies Vito as a problem to solve, not a man to bargain with. His proposal is the beginning of the war that transforms Michael.</p>
        <small>Drug empire · Tataglia alliance · Hotel restaurant ambush</small>
      </Reveal>
    </section>

    <section className="portrait-chapter chapter-cream">
      <Reveal className="chapter-visual"><img src={castImages.moe} alt="Alex Rocco as Moe Greene" /></Reveal>
      <Reveal className="chapter-copy">
        <span>03 · Las Vegas</span>
        <h3>Moe Greene</h3>
        <blockquote>“Do you think I'm skimming off the top, Mike?”</blockquote>
        <p>Moe Greene built Las Vegas with Barzini's money and refused to be intimidated. Michael arrives to buy his share and Moe answers with pride. The room becomes a lesson in status: one insult against Fredo is enough to change the deal.</p>
        <small>Casino ownership · Barzini ties · The infamous slap</small>
      </Reveal>
    </section>

    <section className="wide-biography">
      <Reveal className="wide-heading"><p>THE CAPTAINS OF WAR</p><h2>Those who carried the Corleone name.</h2></Reveal>
      <div className="biography-grid">
        <Reveal className="bio-block">
          <img src={castImages.sonny} alt="James Caan as Sonny Corleone" />
          <span>04 · Sonny</span><h3>Santino “Sonny” Corleone</h3>
          <p>Hot-blooded, physical and fiercely protective. Sonny's rage is the family shield and his greatest weakness. He loves recklessly, speaks before he calculates and dies at the toll booth because revenge moves faster than strategy.</p>
          <blockquote>“If a bolt of lightning hit a friend of mine in the street, I'd ask for the weather report.”</blockquote>
        </Reveal>
        <Reveal className="bio-block">
          <img src={castImages.clemenza} alt="Richard Castellano as Peter Clemenza" />
          <span>05 · Clemenza</span><h3>Peter Clemenza</h3>
          <p>Patient, practical and completely at home in violence. Clemenza teaches the family its real vocabulary: loyalty, procedure and the careful disposal of evidence. His warmth is never distance from danger.</p>
          <blockquote>“Leave the gun. Take the cannoli.”</blockquote>
        </Reveal>
        <Reveal className="bio-block">
          <img src={castImages.tessio} alt="Abe Vigoda as Salvatore Tessio" />
          <span>06 · Tessio</span><h3>Salvatore Tessio</h3>
          <p>Quiet in a room full of loud men, Tessio understands that institutions survive longer than anger. His betrayal is not a fit of passion. It is a business judgment, and the family finally teaches him that judgment costs everything.</p>
          <blockquote>“Tell Mike it was only business.”</blockquote>
        </Reveal>
        <Reveal className="bio-block">
          <img src={castImages.luca} alt="Lenny Montana as Luca Brasi" />
          <span>07 · Luca Brasi</span><h3>Luca Brasi</h3>
          <p>Luca is fear made personal. Vito's most loyal enforcer approaches the Don's wedding with a voice already shaking, because respect can terrify a man more than death. He enters the Tattaglia meeting and disappears from the world.</p>
          <blockquote>“Don Corleone, I am honored and grateful.”</blockquote>
        </Reveal>
        <Reveal className="bio-block">
          <img src={castImages.tom} alt="Robert Duvall as Tom Hagen" />
          <span>08 · Tom Hagen</span><h3>Thomas Hagen</h3>
          <p>Adopted son and consiglieri, Tom speaks the language of law, negotiation and restraint. He is never fully inside or outside the bloodline. That position makes him useful—and, when violence rises, temporarily expendable.</p>
          <blockquote>“This is business, not personal.”</blockquote>
        </Reveal>
        <Reveal className="bio-block">
          <img src={castImages.carlo} alt="Gianni Russo as Carlo Rizzi" />
          <span>09 · Carlo Rizzi</span><h3>Connie's Husband</h3>
          <p>Charming in public and brutal in private, Carlo turns Connie's marriage into a trap. His abuse exposes the difference between family affection and family power.</p>
          <blockquote>“It's a Sicilian message. It means Luca Brasi sleeps with the fishes.”</blockquote>
        </Reveal>
        <Reveal className="bio-block">
          <img src={castImages.neri} alt="Al Neri in The Godfather" />
          <span>10 · Al Neri</span><h3>Michael's Enforcer</h3>
          <p>A former police officer turned Corleone killer. Al Neri becomes one of Michael's most trusted weapons, precise, silent and loyal without applause.</p>
          <blockquote>The man who watches while others make the last mistake.</blockquote>
        </Reveal>
        <Reveal className="bio-block">
          <img src={castImages.kay} alt="Diane Keaton as Kay Adams" />
          <span>11 · Kay Adams</span><h3>The Outsider Within</h3>
          <p>Kay enters the family as Michael's love and becomes trapped by the darkness she could never fully understand. Her final knowledge of Michael is a kind of exile.</p>
          <blockquote>“Michael, is it true?”</blockquote>
        </Reveal>
        <Reveal className="bio-block">
          <img src={castImages.connie} alt="Talia Shire as Connie Corleone" />
          <span>12 · Connie</span><h3>Connie Corleone Rizzi</h3>
          <p>The wedding, the abuse and the revenge all reshape Connie's place in the family. She begins as a daughter at the celebration and becomes a witness to its cost.</p>
          <blockquote>The name Corleone follows every woman into the room.</blockquote>
        </Reveal>
        <Reveal className="bio-block">
          <img src={castImages.johnny} alt="Al Martino as Johnny Fontane" />
          <span>13 · Johnny Fontane</span><h3>The Voice of Hollywood</h3>
          <p>A singer and godson whose career brings the Corleone family into Los Angeles. His crisis at the opening of the film reveals Vito's reach beyond New York.</p>
          <blockquote>For a favor to the Don, every door becomes a door he already owns.</blockquote>
        </Reveal>
      </div>
    </section>

    <section className="enemies-section">
      <Reveal className="enemies-heading"><p>THE OTHER TABLES</p><h2>Every empire creates its opposition.</h2></Reveal>
      <div className="enemy-list">
        <Reveal><img src={castImages.barzini} alt="Richard Conte as Emilio Barzini" /><span>01</span><h3>Emilio Barzini</h3><p>The architect behind the street war. Patient, institutional and too distant to show his hand.</p></Reveal>
        <Reveal><img src={castImages.bruno} alt="Victor Rendina as Philip Tattaglia" /><span>02</span><h3>Philip Tattaglia</h3><p>Publicly theatrical, privately dependent on Sollozzo. He sees opportunity where Vito sees disorder.</p></Reveal>
        <Reveal><img src={castImages.bruno} alt="Victor Rendina in the Tattaglia family" /><span>03</span><h3>Bruno Tattaglia</h3><p>Raised in the Tattaglia structure, Bruno becomes a target in the response that follows Luca Brasi's disappearance.</p></Reveal>
        <Reveal><img src={castImages.cuneo} alt="Rudy Bond as Carmine Cuneo" /><span>04</span><h3>Carmine Cuneo</h3><p>The New York boss whose territory and alliances connect the Five Families to the larger war.</p></Reveal>
        <Reveal><img src={castImages.carlo} alt="Gianni Russo as Carlo Rizzi" /><span>05</span><h3>Carlo Rizzi</h3><p>Sonny's brother-in-law and Connie's husband. Carlo turns intimacy into leverage and betrayal into violence.</p></Reveal>
        <Reveal><img src={castImages.woltz} alt="John Marley as Jack Woltz" /><span>06</span><h3>Jack Woltz</h3><p>A Hollywood producer who mistakes money for power—until the famous morning at Woltz International Pictures.</p></Reveal>
      </div>
    </section>
    </>
  );
}

function Story() {
  return (
    <section className="story page-section">
      <Reveal className="section-heading"><p>01 · The Story</p><h2>An offer you cannot refuse.</h2></Reveal>
      <div className="story-grid">
        <Reveal className="story-card"><img src={tmdbPoster} alt="The Godfather original movie poster" /><div className="card-shade" /><span className="card-number">1972 · NEW YORK</span></Reveal>
        <Reveal className="story-copy">
          <span className="quote-mark">“</span>
          <blockquote>I dreamed of building a different kind of family.</blockquote>
          <p>From a loud wedding to silent rooms in shadow, the Corleone family moves from loyal secrets to the edge of betrayal. Every decision has a price, and every revenge leaves a mark.</p>
          <div className="stats"><div><strong>175</strong><span>minutes</span></div><div><strong>R</strong><span>rating</span></div><div><strong>9.2</strong><span>IMDb</span></div></div>
          <Link className="inline-link" to="/family">Meet the family <span>→</span></Link>
        </Reveal>
      </div>
      <div className="story-timeline">
        <Reveal>
          <span>1945</span>
          <h3>The Wedding</h3>
          <p>At Connie's wedding, Don Vito grants favors and begins a request that will reshape his empire.</p>
        </Reveal>
        <Reveal>
          <span>1950</span>
          <h3>The War</h3>
          <p>Michael steps from the margins and becomes the family's most controlled and dangerous instrument.</p>
        </Reveal>
        <Reveal>
          <span>1955</span>
          <h3>The Coronation</h3>
          <p>Michael emerges as the new Don while the cost of loyalty closes around him.</p>
        </Reveal>
      </div>
      <div className="quote-band">
        <Reveal>
          <span className="quote-kicker">Words that became legend</span>
          <blockquote>“I'm gonna make him an offer he can't refuse.”</blockquote>
          <cite>— Vito Corleone</cite>
        </Reveal>
      </div>
    </section>
  );
}

function Family() {
  return (
    <section className="family page-section">
      <div className="family-stage">
        <Reveal className="section-heading light"><p>02 · The Family</p><h2>Family is loyalty.</h2></Reveal>
        <div className="family-layout">
          <Reveal className="portrait"><img src={castImages.vito} alt="Marlon Brando as Vito Corleone in the film" /><div className="portrait-name"><span>Head of the Family</span><strong>VITO CORLEONE</strong></div></Reveal>
          <Reveal className="family-quote">
            <p>A family is more than a name. It is a legacy passed down and a mystery guarded by the powerful.</p>
            <div className="signature">Corleone</div>
            <p className="vito-intro">Vito Andolini arrived from Sicily as a frightened child. He became Don Corleone by choosing restraint over noise, friendship over spectacle, and calculation over impulse. His authority was never only in what he said, but in the silence that followed.</p>
            <Link className="inline-link light-link" to="/legacy">Discover the legacy <span>→</span></Link>
          </Reveal>
        </div>
        <div className="vito-chapters">
          <Reveal className="vito-chapter">
            <div className="vito-chapter-image"><img src={tmdbPoster} alt="The Godfather film poster" /></div>
            <div className="vito-chapter-copy">
              <span>1945 · The wedding hour</span>
              <h3>Every favor has a witness.</h3>
              <p>On Connie's wedding day, Vito sits apart from the music and guests. The long room, the dark suit and the line of visitors turn an ordinary family celebration into the first great lesson of the film: power does not need to enter the room loudly.</p>
              <blockquote>“I'm gonna make him an offer he can't refuse.”</blockquote>
              <small>So begins a legend built on respect rather than mercy.</small>
            </div>
          </Reveal>
          <Reveal className="vito-chapter reverse">
            <div className="vito-chapter-image"><img src={tmdbBackdrop} alt="The Godfather cinematic scene" /></div>
            <div className="vito-chapter-copy">
              <span>The council room · The Corleone code</span>
              <h3>Control is the true inheritance.</h3>
              <p>Vito understands friendship, territory and debt. He refuses narcotics not because he lacks ambition, but because he refuses to underestimate the danger of the future. “I'm a superstitious man,” he says with a smile that contains more warning than anger.</p>
              <div className="vito-values">
                <div><strong>Respect</strong><span>Never demanded twice</span></div>
                <div><strong>Family</strong><span>Above every alliance</span></div>
                <div><strong>Reason</strong><span>Measured before revenge</span></div>
              </div>
            </div>
          </Reveal>
        </div>
        <div className="family-cards character-cards">
          <Reveal className="character-card michael-card">
            <img src={castImages.michael} alt="Al Pacino as Michael Corleone in the film" />
            <div className="character-overlay">
              <span>01 · Michael Corleone</span>
              <blockquote>“Fredo, you're my older brother, and I love you. But don't ever take sides with anyone against the family again. Ever.”</blockquote>
              <p>The war hero returns to the Corleones as an outsider, then becomes the one who carries the family's future in silence.</p>
            </div>
          </Reveal>
          <Reveal className="character-card">
            <img src={castImages.fredo} alt="John Cazale as Fredo Corleone" />
            <div className="character-overlay">
              <span>02 · Fredo Corleone</span>
              <blockquote>“I'm smart. And I want respect!”</blockquote>
              <p>Fredo wants a place at the table, but his need for recognition leaves him exposed to the people he trusts the most.</p>
            </div>
          </Reveal>
          <Reveal className="character-card">
            <img src={castImages.sollozzo} alt="Al Lettieri as Virgil Sollozzo" />
            <div className="character-overlay">
              <span>03 · Virgil Sollozzo</span>
              <blockquote>“It was only business.”</blockquote>
              <p>Known as The Turk, Sollozzo brings the Corleone family into a new and dangerous narcotics war.</p>
            </div>
          </Reveal>
        </div>
        <Reveal className="moe-section">
          <div className="moe-image"><img src={castImages.moe} alt="Alex Rocco as Moe Greene" /></div>
          <div className="moe-copy">
            <span>04 · Moe Greene</span>
            <blockquote>“You don't talk to a man like Moe Greene like that.”</blockquote>
            <p>Michael confronts Moe over his treatment of Fredo. The insult is personal, the reply is controlled, and the Las Vegas deal has already changed forever.</p>
            <small>So you're slapping my brother around.</small>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Legacy() {
  return (
    <section className="legacy page-section">
      <div className="legacy-grid">
        <Reveal className="legacy-copy"><p className="eyebrow">03 · The Legacy</p><h2>When the shadow speaks, <em>an empire listens.</em></h2><p>A visual world inspired by cold whispers, dark streets, and the classic scent of roses and old leather. Timeless cinema meets neon noir.</p><div className="award-row"><span>3 Academy Awards</span><span>11 Oscar nominations</span></div><Link className="outline-button" to="/">Back home <span>↑</span></Link></Reveal>
        <Reveal className="legacy-image"><img src={tmdbBackdrop} alt="The Godfather cinematic backdrop" /><div className="glow" /></Reveal>
      </div>
      <div className="production-strip">
        <Reveal><span>Picture</span><strong>The Godfather</strong></Reveal>
        <Reveal><span>Music</span><strong>Nino Rota</strong></Reveal>
        <Reveal><span>Director</span><strong>Francis Ford Coppola</strong></Reveal>
        <Reveal><span>Release</span><strong>1972</strong></Reveal>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/story" element={<Story />} />
        <Route path="/family" element={<Family />} />
        <Route path="/legacy" element={<Legacy />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
