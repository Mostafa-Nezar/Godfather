export const Poster = "/Neon%20Noir%20Mafia%20Poster.png";
export const Scene = "/Neon%20Godfather%20Noir%20Scene.png";
export const FredoMoment = "/but%20dont%20ever%20take%20side%20agnaist%20family%20agaain.png";
export const MoeScene = "/micheal%20looks%20to%20moe%20green.png";
export const SollozzoScene = "/micheal%20looks%20to%20solouzzo.png";
export const PartTwoPoster = "/godfather%202%20poster%20.jpeg";

export const tmdbPoster =
  "https://image.tmdb.org/t/p/w780/3bhkrj58Vtu7enYsRolD1fZdja1.jpg";

export const tmdbBackdrop =
  "https://image.tmdb.org/t/p/original/tmU7GeKVybMWFButWEGl2M4GeiP.jpg";

// الصور المستخدمة هنا مأخوذة من المصادر الموجودة في المشروع الأصلي.
// تجنب استخدام اللقطات الجماعية باعتبارها صور بورتريه فردية.
export const castImages = {
  vito: tmdbPoster,
  michael:
    "https://thecinemaholic.com/wp-content/uploads/2017/01/Godfather.jpg",
  fredo:
    "https://m.media-amazon.com/images/M/MV5BNGEwYjgwOGQtYjg5ZS00Njc1LTk2ZGEtM2QwZWQ2NjdhZTE5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
  sonny:
    "https://c8.alamy.com/comp/3B5WNKN/the-godfather-1972-james-caan-as-sonny-corleone-gianni-russo-as-carlo-rizzi-filmstill-editorial-use-only-see-special-instructions-captfs-image-supplied-by-capital-pictures-3B5WNKN.jpg",
  tom:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-Yd3mIT0yYUjVandYyt5CaoGKsyTMqKXa5MI4l7mjXbz3TQbVVzlOiBSp_PXG9QEjy1nTa9I1wwj9jPB1SLBanqEjzXbk6qLUARBjsjUC5A&s=10",
  clemenza:
    "https://static1.cbrimages.com/wordpress/wp-content/uploads/2024/06/clemenza.jpg",
  tessio:
    "https://nofilmschool.com/media-library/salvatore-tessio-the-godfather-1972.jpg?id=63518546&width=980",
  luca:
    "https://static1.colliderimages.com/wordpress/wp-content/uploads/2024/05/a-close-up-image-of-lenny-montana-as-luca-brasi-in-the-godfather.jpg",
  sollozzo:
    "https://static0.cbrimages.com/wordpress/wp-content/uploads/2025/08/the-godfather-1972-sollozzo.jpg?q=70&fit=crop&w=825&dpr=1",
  moe:
    "https://static1.colliderimages.com/wordpress/wp-content/uploads/2024/07/alex-rocco_moe-greene_the-godfather-1972.jpg",
  barzini:
    "https://static0.colliderimages.com/wordpress/wp-content/uploads/2025/09/richard-conte_emilio-barzini_the-godfather-1972-1.jpg?q=70&fit=crop&w=825&dpr=1",
  cuneo:
    "https://static.wikia.nocookie.net/godfather/images/9/90/Vlcsnap-2010-07-08-19h25m35s88.png/revision/latest?cb=20170805123250",
  woltz:
    "https://c8.alamy.com/comp/3B5WP6R/the-godfather-1972-francis-ford-coppola-director-john-marley-as-jack-woltz-filmstill-editorial-use-only-see-special-instructions-captfs-image-supplied-by-capital-pictures-3B5WP6R.jpg",
  kay:
    "https://c8.alamy.com/comp/3B5WMJB/the-godfather-1972-al-pacino-as-michael-corleone-diane-keaton-as-kay-adams-filmstill-editorial-use-only-see-special-instructions-captfs-image-supplied-by-capital-pictures-3B5WMJB.jpg",
  connie:
    "https://c8.alamy.com/comp/3B5WN4N/the-godfather-1972-talia-shire-as-connie-corleone-rizzi-al-martino-as-johnny-fontane-filmstill-editorial-use-only-see-special-instructions-captfs-image-supplied-by-capital-pictures-3B5WN4N.jpg",
  neri:
    "https://static0.cbrimages.com/wordpress/wp-content/uploads/2025/02/al-neri-in-the-godfather.png?q=70&fit=crop&w=825&dpr=1",
  johnny:
    "https://static.wikia.nocookie.net/godfather/images/d/dd/Vlcsnap-2010-02-24-19h01m42s28.png/revision/latest/scale-to-width-down/1200?cb=20170805132202",
};

export type Person = {
  name: string;
  actor: string;
  role: string;
  image?: string;
  description: string;
  quote?: string;
  quoteBy?: string;
  imageAlt?: string;
  imageNote?: string;
};

export const familyMembers: Person[] = [
  {
    name: "Don Vito Corleone",
    actor: "Marlon Brando",
    role: "The Godfather · Head of the Family",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQncwFaEXZdysnHNNiBp6bhEQMk6WIawsrgmiw7k-RqRg&s=10",
    imageAlt: "The Godfather original theatrical poster featuring Vito Corleone",
    imageNote: "Original film poster — Vito is the central figure.",
    description:
      "Bonasera, Bonasera. What have I ever done to make you treat me so disrespectfully? You never came to me as a friend. You don't even think to call me Godfather. You don't even invite me for a cup of coffee. If you'd come to me in friendship, then this scum that ruined your daughter would be suffering this very day. And if by chance an honest man like you should make enemies, then they would become my enemies. And then they would fear you. Be my friend? Godfather? Good. Someday, and that day may never come, I'll call upon you to do a service for me. But until that day, accept this justice as a gift on my daughter's wedding day.",
    quote: "Someday, and that day may never come, I'll call upon you to do a service for me.",
    quoteBy: "Don Vito Corleone",
  },
  {
    name: "Michael Corleone",
    actor: "Al Pacino",
    role: "The Successor · The New Don",
    image: castImages.michael,
    imageAlt: "Al Pacino as Michael Corleone",
    description:
      "You talk about business, I'm not interested. ... It's not personal, Sonny. It's strictly business.",
    quote: "It's not personal, Sonny. It's strictly business.",
    quoteBy: "Michael Corleone",
  },
  {
    name: "Santino Sonny Corleone",
    actor: "James Caan",
    role: "The Eldest Son · Underboss",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUtAHcL53scBW55_Wi-sQntcY89us9stPsl1aPuv1w0A&s=10",
    imageAlt: "James Caan as Sonny Corleone",
    imageNote: "The supplied Alamy image also includes Carlo Rizzi.",
    description:
      "Santino! Come here. What's the matter with you? I think your brain is going soft. Never tell anybody outside the Family what you're thinking again. Go on.",
    quote: "Never tell anybody outside the Family what you're thinking again.",
    quoteBy: "Don Vito Corleone",
  },
  {
    name: "Fredo Corleone",
    actor: "John Cazale",
    role: "The Middle Son",
    image: castImages.fredo,
    imageAlt: "John Cazale as Fredo Corleone",
    description:
      "You are my brother and I love you. But don't ever take a side against the family again.",
    quote: "You are my brother and I love you. But don't ever take a side against the family again.",
    quoteBy: "Michael Corleone",
  },
  {
    name: "Connie Corleone",
    actor: "Talia Shire",
    role: "The Daughter",
    image: castImages.connie,
    imageAlt: "Talia Shire as Connie Corleone",
    imageNote: "The supplied image also includes Johnny Fontane.",
    description:
      "Vito's only daughter. Her marriage to Carlo exposes the violence hidden behind the family's public image. Her relationship with her brothers changes throughout the story.",
  },
  {
    name: "Tom Hagen",
    actor: "Robert Duvall",
    role: "Consigliere · Adopted Son",
    image: castImages.tom,
    imageAlt: "Robert Duvall as Tom Hagen with Marlon Brando",
    imageNote: "The supplied image is a scene featuring both Tom and Vito.",
    description:
      "Tattaglia is a pimp. He never could have outfought Santino. But I didn't know until this day that it was Barzini all along.",
    quote:
      "I didn't know until this day that it was Barzini all along.",
    quoteBy: "Don Vito Corleone",
  },
  {
    name: "Peter Clemenza",
    actor: "Richard S. Castellano",
    role: "Caporegime · Family Soldier",
    image: castImages.clemenza,
    imageAlt: "Richard Castellano as Peter Clemenza",
    description:
      "Hey poly Let me have some wyne ,  Poly !!! More wyne",
    quote: "Leave the gun. Take the cannoli.",
    quoteBy: "Peter Clemenza",
  },
  {
    name: "Salvatore Tessio",
    actor: "Abe Vigoda",
    role: "Caporegime · Family Soldier",
    image: castImages.tessio,
    imageAlt: "Abe Vigoda as Salvatore Tessio",
    description:
      "Tell Mike it was only business. I always liked him.",
    quote: "I always liked him.",
    quoteBy: "Salvatore Tessio",
  },
  {
    name: "Luca Brasi",
    actor: "Lenny Montana",
    role: "Vito's Loyal Enforcer",
    image: castImages.luca,
    imageAlt: "Lenny Montana as Luca Brasi",
    description:
      "Vito's feared and devoted enforcer. Luca's loyalty to the Don is absolute, and his presence alone is enough to make powerful men nervous.",
    quote: "Don Corleone, I am honored and grateful that you have invited me to your daughter's wedding.",
    quoteBy: "Luca Brasi",
  },
  {
    name: "Al Neri",
    actor: "Richard Bright",
    role: "Michael's Trusted Enforcer",
    image: castImages.neri,
    imageAlt: "Richard Bright as Al Neri",
    description:
      "A former police officer who becomes one of Michael's most trusted men. Neri represents the disciplined and quiet side of Michael's power.",
  },
  {
    name: "Kay Adams",
    actor: "Diane Keaton",
    role: "Michael's Partner",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQueY9u8-rk0cq67uAdG2Awnj_wPxnvtUGWFUp8nkViaw&s=10",
    imageAlt: "Diane Keaton as Kay Adams with Michael Corleone",
    imageNote: "The supplied image includes both Kay and Michael.",
    description:
      "Michael's partner and eventual wife. Kay represents the world Michael once wanted to belong to, but her relationship with him becomes increasingly shaped by secrecy and mistrust.",
    quote: "Michael, is it true?",
    quoteBy: "Kay Adams",
  },
  {
    name: "Johnny Fontane",
    actor: "Al Martino",
    role: "Singer · Vito's Godson",
    image: castImages.johnny,
    imageAlt: "Al Martino as Johnny Fontane",
    description:
      "Do you spend time with the family? Sure I do. Good, because a man who doesn't spend time with his family can never be a real man.",
    quote:
      "A man who doesn't spend time with his family can never be a real man.",
    quoteBy: "Don Vito Corleone",
  },
];

export const enemies: Person[] = [
  {
    name: "Virgil Sollozzo",
    actor: "Al Lettieri",
    role: "The Turk · Narcotics Operator",
    image: castImages.sollozzo,
    imageAlt: "Al Lettieri as Virgil Sollozzo",
    description:
      "A narcotics businessman who attempts to bring Vito into a new drug operation. His proposal triggers the conflict that changes the Corleone family forever.",
  },
  {
    name: "Emilio Barzini",
    actor: "Richard Conte",
    role: "New York Crime Boss",
    image: castImages.barzini,
    imageAlt: "Richard Conte as Emilio Barzini",
    description:
      "A powerful rival who operates behind the scenes. Barzini is patient, strategic and central to the political conflict between the Five Families.",
  },
  {
    name: "Philip Tattaglia",
    actor: "Victor Rendina",
    role: "Tattaglia Family Boss",
    description:
      "A rival New York Don whose organization becomes involved in the war against the Corleones.",
  },
  {
    name: "Bruno Tattaglia",
    actor: "Tony Giorgio",
    role: "Tattaglia Family Member",
    description:
      "A member of the Tattaglia family whose death becomes part of the escalating conflict.",
  },
  {
    name: "Carmine Cuneo",
    actor: "Rudy Bond",
    role: "New York Crime Boss",
    image: castImages.cuneo,
    imageAlt: "Rudy Bond as Carmine Cuneo",
    description:
      "One of the heads of the Five Families. His alliances place him on the opposing side of the Corleone conflict.",
  },
  {
    name: "Moe Greene",
    actor: "Alex Rocco",
    role: "Las Vegas Casino Owner",
    image: castImages.moe,
    imageAlt: "Alex Rocco as Moe Greene",
    description:
      "A powerful casino owner in Las Vegas. His conflict with Michael reveals how differently the new Don understands authority and business.",
  },
  {
    name: "Carlo Rizzi",
    actor: "Gianni Russo",
    role: "Family Insider · Betrayer",
    image: castImages.sonny,
    imageAlt: "The Sonny and Carlo scene from The Godfather",
    imageNote: "This is a shared scene, not an individual Carlo portrait.",
    description:
      "Connie's husband. His abusive behavior and betrayal make him a dangerous enemy from inside the Corleone family itself.",
  },
  {
    name: "Jack Woltz",
    actor: "John Marley",
    role: "Hollywood Producer",
    image: castImages.woltz,
    imageAlt: "John Marley as Jack Woltz",
    description:
      "A powerful Hollywood producer who refuses Johnny Fontane's request. His confrontation with Vito demonstrates that the Don's influence reaches far beyond New York.",
  },
];


// اقتباس مستقل لكل شخصية؛ اسم المتحدث والفيلم ظاهرين لتجنب نسبة الكلام للشخص الخطأ.
export const characterQuotes: Record<
  string,
  { text: string; by: string; film: string; tone: string }
> = {
  "Don Vito Corleone": {
    text: "I'm gonna make him an offer he can't refuse.",
    by: "Don Vito Corleone",
    film: "The Godfather (1972)",
    tone: "Authority",
  },
  "Michael Corleone": {
    text: "It's not personal, Sonny. It's strictly business.",
    by: "Michael Corleone",
    film: "The Godfather (1972)",
    tone: "Power",
  },
  "Santino Sonny Corleone": {
    text: "Never tell anybody outside the family what you're thinking.",
    by: "Don Vito Corleone",
    film: "The Godfather (1972)",
    tone: "Loyalty",
  },
  "Fredo Corleone": {
    text: "I know it was you, Fredo. You broke my heart.",
    by: "Michael Corleone",
    film: "The Godfather Part II (1974)",
    tone: "Betrayal",
  },
  "Connie Corleone": {
    text: "A man who doesn't spend time with his family can never be a real man.",
    by: "Don Vito Corleone",
    film: "The Godfather (1972)",
    tone: "Family",
  },
  "Tom Hagen": {
    text: "I don't want any of them dead. I want to talk to them.",
    by: "Don Vito Corleone",
    film: "The Godfather (1972)",
    tone: "Strategy",
  },
  "Peter Clemenza": {
    text: "Never tell anybody outside the family what you're thinking.",
    by: "Don Vito Corleone",
    film: "The Godfather (1972)",
    tone: "Tradition",
  },
  "Salvatore Tessio": {
    text: "Keep your friends close, but your enemies closer.",
    by: "Michael Corleone",
    film: "The Godfather Part II (1974)",
    tone: "Strategy",
  },
  "Luca Brasi": {
    text: "I'm gonna make him an offer he can't refuse.",
    by: "Don Vito Corleone",
    film: "The Godfather (1972)",
    tone: "Loyalty",
  },
  "Al Neri": {
    text: "Never hate your enemies. It affects your judgment.",
    by: "Michael Corleone",
    film: "The Godfather Part III (1990)",
    tone: "Control",
  },
  "Kay Adams": {
    text: "Don't ask me about my business, Kay.",
    by: "Michael Corleone",
    film: "The Godfather Part II (1974)",
    tone: "Secrecy",
  },
  "Johnny Fontane": {
    text: "You can act like a man!",
    by: "Don Vito Corleone",
    film: "The Godfather (1972)",
    tone: "Discipline",
  },

  // ENEMIES — threat, intimidation, rivalry and betrayal.
  "Virgil Sollozzo": {
    text: "You talk about business, I'm not interested.",
    by: "Michael Corleone",
    film: "The Godfather (1972)",
    tone: "Threat",
  },
  "Emilio Barzini": {
    text: "Keep your friends close, but your enemies closer.",
    by: "Michael Corleone",
    film: "The Godfather Part II (1974)",
    tone: "Rivalry",
  },
  "Philip Tattaglia": {
    text: "I don't want any of them dead. I want to talk to them.",
    by: "Don Vito Corleone",
    film: "The Godfather (1972)",
    tone: "Confrontation",
  },
  "Bruno Tattaglia": {
    text: "It's not personal. It's strictly business.",
    by: "Michael Corleone",
    film: "The Godfather (1972)",
    tone: "Conflict",
  },
  "Carmine Cuneo": {
    text: "Keep your friends close, but your enemies closer.",
    by: "Michael Corleone",
    film: "The Godfather Part II (1974)",
    tone: "Threat",
  },
  "Moe Greene": {
    text: "Is that why you slapped my brother around in public?",
    by: "Michael Corleone",
    film: "The Godfather (1972)",
    tone: "Confrontation",
  },
  "Carlo Rizzi": {
    text: "Don't ever take sides with anyone against the family again. Ever.",
    by: "Michael Corleone",
    film: "The Godfather (1972)",
    tone: "Warning",
  },
  "Jack Woltz": {
    text: "I'm gonna make him an offer he can't refuse.",
    by: "Don Vito Corleone",
    film: "The Godfather (1972)",
    tone: "Intimidation",
  },
};

