import { Reveal } from "../components";
import {
  donTommasino,
  sicilyJourney,
  sicilyPeople,
} from "../sicilyData";

export default function Sicily() {
  return (
    <section className="sicily-page page-section">
      <div className="sicily-journey">
        <Reveal className="sicily-heading">
          <p>MICHAEL'S EXILE · SICILY</p>
          <h2>A world away from the family war.</h2>
          <span>
            Before he could return to New York, Michael had to build a life
            among the villages and family roots of Sicily.
          </span>
        </Reveal>

        <Reveal className="sicily-guide">
          <div className="sicily-guide-image">
            {donTommasino.image ? (
              <img src={donTommasino.image} alt={donTommasino.imageAlt} loading="lazy" />
            ) : (
              <div className="sicily-image-placeholder">
                Add Don Tommasino's image path in sicilyData.ts
              </div>
            )}
          </div>
          <div className="sicily-guide-copy">
            <span>{donTommasino.role}</span>
            <h3>{donTommasino.name}</h3>
            <small>Portrayed by {donTommasino.actor}</small>
            <p>{donTommasino.description}</p>
          </div>
        </Reveal>

        <div className="sicily-stops">
          {sicilyJourney.map((stop) => (
            <Reveal className="sicily-stop" key={stop.number}>
              <span>{stop.number} · {stop.place}</span>
              <h3>{stop.title}</h3>
              <p>{stop.description}</p>
            </Reveal>
          ))}
        </div>

        <div className="sicily-people">
          <Reveal className="sicily-people-heading">
            <p>THE PEOPLE OF MICHAEL'S EXILE</p>
            <h3>Allies, family, and a betrayal.</h3>
          </Reveal>
          <div className="sicily-people-list">
            {sicilyPeople.map((person, index) => (
              <Reveal className="sicily-person" key={person.name}>
                <div className="sicily-person-image">
                  {person.image ? (
                    <img src={person.image} alt={person.imageAlt} loading="lazy" />
                  ) : (
                    <span>Add {person.imageAlt} image path in sicilyData.ts</span>
                  )}
                </div>
                <div className="sicily-person-copy">
                  <span>{String(index + 1).padStart(2, "0")} · {person.role}</span>
                  <h4>{person.name}</h4>
                  <small>Portrayed by {person.actor}</small>
                  <p>{person.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
