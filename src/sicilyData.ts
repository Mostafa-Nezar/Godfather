export type SicilyPerson = {
  name: string;
  actor: string;
  role: string;
  description: string;
  image: string;
  imageAlt: string;
};

export type SicilyStop = {
  number: string;
  title: string;
  place: string;
  description: string;
};

export const donTommasino: SicilyPerson = {
  name: "Don Tommasino",
  actor: "Corrado Gaipa",
  role: "Local Don · Vito's trusted friend",
  description:
    "A powerful local ally who gives Michael refuge during his exile in Sicily. Tommasino protects him from the New York conflict and connects him with the people and customs of the island.",
  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYxKmMMvN6T2HLjp7Ry0jN_mcOvGFh-aoJ6nkao2i3bg&s=10",
  imageAlt: "Don Tommasino",
};

export const sicilyPeople: SicilyPerson[] = [
  {
    name: "Calò",
    actor: "Franco Citti",
    role: "Michael's bodyguard",
    description:
      "One of Michael's Sicilian escorts. Calò helps keep him safe and guides him through the local community during his exile.",
    image: "https://static.wikia.nocookie.net/godfather/images/5/5f/Vlcsnap-2010-12-30-21h21m03s208.png/revision/latest/scale-to-width-down/1200?cb=20170805115701",
    imageAlt: "Calò",
  },
  {
    name: "Fabrizio",
    actor: "Angelo Infanti",
    role: "Michael's bodyguard · betrayer",
    description:
      "A second escort assigned to Michael. Barzini bribes Fabrizio to plant a bomb in Michael's car; Apollonia is killed when she starts the car.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT68XHiDQjnzWYQMnbjlO-IUeB3AWN-wBx88bXsyitAc8M3okGEHOYyapT3vqYJpdEowbgPhv0EO0j9gpUVFK9uU3faxBaaoRJ_QNa8KY3q_g&s=10",
    imageAlt: "Fabrizio",
  },
  {
    name: "Apollonia Vitelli",
    actor: "Simonetta Stefanelli",
    role: "Michael's wife in Sicily",
    description:
      "Michael meets Apollonia while living under protection in Sicily. They marry, but she is killed by the bomb intended for Michael.",
    image: "",
    imageAlt: "Apollonia Vitelli",
  },
  {
    name: "Signor Vitelli",
    actor: "Giuseppe Sillato",
    role: "Apollonia's father",
    description:
      "Protective of his daughter, Vitelli is wary of Michael at first. Michael approaches him through a local intermediary to ask permission to court Apollonia.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAofHeRiKmSsZjsbK4mUK0m4t_Z4fLYHGrF5vHmnpoCQ&s=10",
    imageAlt: "Signor Vitelli",
  },
];

export const sicilyJourney: SicilyStop[] = [
  {
    number: "01",
    title: "Flight to Sicily",
    place: "A refuge arranged by Don Tommasino",
    description:
      "After killing Sollozzo and Captain McCluskey in New York, Michael is sent away from the city. Don Tommasino gives him shelter while the Corleone conflict continues at home.",
  },
  {
    number: "02",
    title: "The Vitelli family",
    place: "The village",
    description:
      "With Calò and Fabrizio as his escorts, Michael meets Apollonia and asks her father, Signor Vitelli, for permission to court her.",
  },
  {
    number: "03",
    title: "A marriage and a betrayal",
    place: "Sicily",
    description:
      "Michael and Apollonia marry. Fabrizio has planted a bomb in Michael's car, and Apollonia is killed when she gets into it.",
  },
  {
    number: "04",
    title: "The return",
    place: "Back to America",
    description:
      "After the bombing, Michael leaves Sicily and returns to the family in New York, carrying the loss of the life he had begun there.",
  },
];
