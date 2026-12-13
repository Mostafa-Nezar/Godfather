export interface DialogueLine {
  id: number;
  speaker: "Bonasera" | "Vito";
  line: string;
  image?: string;
  imageCaption?: string;
}

export const bonaseraSceneMeta = {
  title: "The Opening Scene",
  subtitle: "Don Corleone’s Home Office · August 1945",
  description:
    "In the shadowed quiet of his study, while his daughter’s wedding celebration echoes outside, Don Vito Corleone hears the plea of Amerigo Bonasera.",
};

export const bonaseraDialogue: DialogueLine[] = [
  {
    id: 1,
    speaker: "Bonasera",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTs8fBjLDt3DRpibzFWdu4t-FV-mBB0h8GY2uBpMTZ3qgTq3jVzIJhQ0aM&s=10",
    imageCaption: "Amerigo Bonasera sits before the Don’s desk in the dim study.",
    line: "I believe in America. America has made my fortune. And I raised my daughter in the American fashion. I gave her freedom, but, I taught her never to dishonor her family. She found a boyfriend, not an Italian. She went to the movies with him. She stayed out late. I didn’t protest. Two months ago, he took her for a drive, with another boyfriend. They made her drink whiskey. And then they tried to take advantage of her. She resisted. She kept her honor. So they beat her, like an animal. When I went to the hospital, her nose was broken. Her jaw was shattered, held together by wire. She couldn’t even weep because of the pain. But I wept. Why did I weep? She was the light of my life. Beautiful girl. Now she will never be beautiful again. Sorry. I, I went to the police, like a good American. These two boys were brought to trial. The judge sentenced them to three years in prison. Suspended sentence. Suspended sentence! They went free that very day! I stood in the courtroom like a fool. And those two bastards, they smiled at me. Then I said to my wife, “For justice. We must go to Don Corleone.”",
  },
  {
    id: 2,
    speaker: "Vito",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRG7HQS3mDdOTuXchgpSN6WywyeO_Pv00m2TZ3vZkeDyJbrPD-Edccx1CA&s=10",
    imageCaption: "Don Vito Corleone listens behind his mahogany desk.",
    line: "Why did you go to the police? Why didn’t you come to me first?",
  },
  {
    id: 3,
    speaker: "Bonasera",
    line: "What do you want of me? Tell me anything. But do what I beg you to do.",
  },
  {
    id: 4,
    speaker: "Vito",
    line: "What is that? That I cannot do.",
  },
  {
    id: 5,
    speaker: "Bonasera",
    line: "I’ll give you anything you ask.",
  },
  {
    id: 6,
    speaker: "Vito",
    line: "We’ve known each other for many years. But this is the first time you came to me for counsel, for help. I can’t remember the last time that you invited me to your house for a cup of coffee, even though my wife is godmother to your only child. But let’s be frank here. You never wanted my friendship. And, uh, you were afraid to be in my debt.",
  },
  {
    id: 7,
    speaker: "Bonasera",
    line: "I didn’t want to get into trouble.",
  },
  {
    id: 8,
    speaker: "Vito",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3DD_NDRTGGU22ZAuUFSqOex8jDDBkUTgKqF6a4XEGNd_9uKSTSAZkHZA&s=10",
    imageCaption: "“You don’t even think to call me Godfather.”",
    line: "I understand. You found paradise in America. You had a good trade, made a good living. The police protected you and there were courts of law. And you didn’t need a friend of me. But, uh, now you come to me and you say, “Don Corleone, give me justice.” But you don’t ask with respect. You don’t offer friendship. You don’t even think to call me Godfather. Instead, you come into my house on the day my daughter is to be married, and, you, uh, ask me to do murder, for money.",
  },
  {
    id: 9,
    speaker: "Bonasera",
    line: "I ask you for justice.",
  },
  {
    id: 10,
    speaker: "Vito",
    line: "That is not justice. Your daughter is still alive.",
  },
  {
    id: 11,
    speaker: "Bonasera",
    line: "Then they can suffer then, as she suffers. How much shall I pay you?",
  },
  {
    id: 12,
    speaker: "Vito",
    line: "Bonasera. Bonasera. What have I ever done to make you treat me so disrespectfully? Had you come to me in friendship, then this scum that ruined your daughter would be suffering this very day. And that by chance if an honest man such as yourself should make enemies, then they would become my enemies. And then they would fear you.",
  },
  {
    id: 13,
    speaker: "Bonasera",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2Zb8NQud_Ac2fX8PAd5f1ACiEZ6AuVlLRFSk8741A9Q&s=10",
    line: "Be my friend? Godfather?",
  },
  {
    id: 14,
    speaker: "Vito",
    image: "https://i.ytimg.com/vi/x50KRCdjZX0/maxresdefault.jpg",
    imageCaption: "“Accept this justice as a gift on my daughter’s wedding day.”",
    line: "Good. Some day, and that day may never come, I’ll call upon you to do a service for me. But uh, until that day, accept this justice as a gift on my daughter’s wedding day.",
  },
  {
    id: 15,
    speaker: "Bonasera",
    line: "Grazie, Godfather.",
  },
  {
    id: 16,
    speaker: "Vito",
    line: "Prego. Ah, give this to ah, Clemenza. I want reliable people; people that aren’t gonna be carried away. I mean, we’re not murderers, despite of what this undertaker says.",
  },
];
