/* ==================================================================
   ✏️  LA CHASSE AU TRÉSOR — tout le contenu est ici
   ==================================================================

   Chaque étape = un objet { ... } dans la liste STEPS, dans l'ordre.

   Champs possibles :
     label   : petit texte en haut (ex. "Indice 3")
     title   : gros titre
     text    : le texte de l'indice. Retours à la ligne conservés.
               Une ligne qui commence par "* " devient une puce.
     riddles : (étape 0 seulement) énigmes qui donnent chacune des chiffres
     word    : le mot écrit sur le papier caché à l'endroit de l'indice.
               Elle doit le taper pour passer à la suite, et il s'ajoute
               à la phrase secrète en haut de l'écran.
               (accents, majuscules et apostrophes ignorés)
     unlock  : (alternative à word) autre façon de débloquer
               - { type: "digits", code: "1234" }          → cases chiffre par chiffre (vert/rouge)
               - { type: "text", accept: ["mot", "autre"] } → réponse libre, un mot-clé suffit
               - null                                       → simple bouton "J'ai trouvé"
               + prompt (optionnel) : la question affichée au-dessus
     hint    : (optionnel) coup de pouce, proposé après 4 erreurs ou 6 min
     game    : (optionnel) mini-jeu de l'étape
               - { type: "zoom", image: "x.jpg", focus: [x%, y%] } → photo mystère qui se dézoome
               - { type: "scramble", word: "MOT" }                 → lettres à remettre dans l'ordre
               - { type: "fog" }                                   → buée à essuyer, texte en miroir
               - { type: "booster", name, attack, art, footer }    → booster à ouvrir, énigme sur la carte
     final   : true pour la dernière page
     image   : (optionnel) chemin d'une photo à afficher, ex. "photo.jpg"
   ================================================================== */

/* ---------------- ÉCRAN D'ACCUEIL : la lettre scellée ---------------- */
const WELCOME = {
  eyebrow: "Un courrier pour toi",
  to: "Pour mon loukoumi",                      // écrit sur l'enveloppe
  title: "On a besoin de toi, loukoumi.",
  text: "Une mission de la plus haute importance vient d'être lancée.\nPour la mener à bien, il nous fallait la meilleure aventurière.\nAprès une sélection rigoureuse, un seul profil a été retenu :",
  photo: "profil.jpg",                          // la photo rigolote (mettre le fichier dans le dossier)
  caption: "Agent Loukoumi",
  stamp: "Profil retenu",
  outro: "Prête à accepter la mission ?",
  button: "Accepter la mission",
};

const STEPS = [
  /* ---------------- ÉTAPE 0 : le code secret ---------------- */
  {
    label: "Première épreuve",
    title: "Le coffre est verrouillé.",
    text: "Pour l'ouvrir, il te faut une combinaison à 6 chiffres. Chaque énigme t'en livre une partie.",
    riddles: [
      {
        text: "Je suis le nombre de lettres du mot qui décrit ce que nous avons décidé de redevenir, auquel tu ajoutes le nombre de personnes qui composent notre duo.",
        digits: "8",
      },
      {
        text: "Je suis un chiffre.\nMultiplie-moi par 4.\nAjoute 6 au résultat.\nDivise le tout par 2.\nTu obtiendras 17.\nQui suis-je ?",
        digits: "7",
      },
      {
        text: "* Mon premier chiffre est le nombre de boissons dorées présentes ici.\n* Mon deuxième chiffre ne vaut rien lorsqu'il est seul.\n* Mon troisième chiffre est identique au premier.\n* Mon dernier chiffre est le nombre de côtés d'un hexagone.",
        digits: "2026",
      },
    ],
    unlock: {
      type: "text",
      prompt: "Bien joué. Maintenant, à quoi correspondent ces chiffres ?",
      accept: [
        "couple", "debut", "histoire", "aventure", "ensemble", "relation",
        "nous", "notre", "nos", "on s est", "remis", "remise", "amoureux", "love",
      ],
    },
  },

  /* ---------------- INDICES 1 à 9 ----------------
     Phrase secrète : Un souffle d'air chaud va désormais sublimer tes cheveux
     (le mot de l'indice N est sur le papier caché à l'endroit de l'indice N) */
  /* ---------------- INDICE 1 → les casques de moto ---------------- */
  {
    label: "Indice 1",
    title: "C'est parti.",
    text: "Toute bonne aventure commence par l'équipement.\nNous sommes deux, durs à l'extérieur et tout doux à l'intérieur.\nOn nous enfile avant chaque escapade, quand le moteur gronde et que la route nous appelle.\nSans nous, pas de virages, pas de paysages… et pas de cheveux en bataille à l'arrivée.\nGlisse ta main à l'intérieur de l'un de nous.",
    word: "Un",
    game: { type: "zoom", image: "moto.jpg", focus: [43, 52], zoom: 16, steps: 10, every: 20 }, // focus = point de départ du zoom (en % de la photo)
    hint: "Vroum vroum. 🏍️",
  },

  /* ---------------- INDICE 2 → le bocal de maïs salé ---------------- */
  {
    label: "Indice 2",
    title: "Indice n°2",
    text: "Petit, doré et grillé, je craque sous la dent.\nOn m'a enfermé dans un bocal, mais ça ne t'empêche pas de venir me rendre visite… souvent. Très souvent.\nMoi je suis salé, toi tu es sucrée : on s'entend plutôt bien.\nPour une fois, ne me grignote pas tout de suite.",
    word: "souffle",
    game: {
      type: "scramble", word: "GRIGNOTAGE",
      help: "Ton activité préférée entre deux repas… surtout quand tu passes devant la cuisine 😏",
    },
    hint: "Ton grignotage préféré, quelque part dans la cuisine.",
  },

  /* ---------------- INDICE 3 → l'armoire moche ---------------- */
  {
    label: "Indice 3",
    title: "Indice n°3",
    text: "Je suis grande, je ne suis plus toute jeune et, paraît-il, je suis moche.\nOn me reproche d'en porter beaucoup trop sur les épaules : des objets, des bibelots, un peu n'importe quoi.\nTu rêves de me voir disparaître… mais avant mon départ, j'ai encore un secret à te confier.\nParmi tout ce bazar, un petit papier n'est pas comme les autres.",
    word: "d'air",
    hint: "Le meuble que tu aimerais le plus voir partir de chez moi.",
  },

  /* ---------------- INDICE 4 → la salle de bain ---------------- */
  {
    label: "Indice 4",
    title: "Indice n°4",
    text: "Chaque soir, tu viens ici effacer ta journée, un coton après l'autre.\nEt certains jours, après le sport, on y transpire un peu plus… 😏\nIci, l'eau coule, la buée monte, et les souvenirs aussi.",
    word: "chaud",
    game: { type: "fog" }, // buée à essuyer + texte en miroir
    hint: "Coton, démaquillant… et une douche bien méritée.",
  },

  /* ---------------- INDICE 5 → la carte Pokémon à côté du lit ---------------- */
  {
    label: "Indice 5",
    title: "Indice n°5",
    text: "Je suis une créature rare, introuvable dans n'importe quel booster.\nMes points de vie ? Incalculables. Mon attaque spéciale ? Elle a été pensée rien que pour lui, et c'est toi qui m'as créée.",
    word: "va",
    game: { type: "booster", name: "Créature rare", attack: "Garde rapprochée", art: "?", footer: "Illus. : toi" },
    hint: "Attrapez-les tous… surtout celle à côté du lit.",
  },

  /* ---------------- INDICE 6 → les lettres qu'elle t'a écrites ---------------- */
  {
    label: "Indice 6",
    title: "Indice n°6",
    text: "Tu les as écrites avec ton cœur, je les garde avec le mien.\nDes vœux, des mots doux, des petites attentions…\nJe les expose comme des trésors, parce que c'en sont.\nCette fois, c'est moi qui ai glissé un petit mot parmi les tiens.",
    word: "désormais",
    hint: "Les mots que tu m'as écrits, et que je garde précieusement.",
  },

  /* ---------------- INDICE 7 ---------------- */
  {
    label: "Indice 7",
    title: "Indice n°7",
    text: "Je suis un mélange entre un animal et une posture.\nMon premier est vert, saute et vit près des mares.\nMon second demande de l'équilibre, de la force et un peu de technique.\nEnsemble, nous avons déjà essayé de me maîtriser.\nQui suis-je ? Et surtout, où peux-tu me retrouver ?",
    word: "sublimer",
    hint: "",
  },

  /* ---------------- INDICE 8 ---------------- */
  {
    label: "Indice 8",
    title: "Indice n°8",
    text: "Il paraît qu'il faut parfois savoir déconstruire pour mieux reconstruire.\nEt ce n'est pas valable que pour notre histoire, on en a d'ailleurs eu la preuve avec une certaine activité manuelle, où une personne a visiblement eu quelques difficultés à suivre des instructions pourtant assez claires…",
    word: "tes",
    hint: "",
  },

  /* ---------------- INDICE 9 ---------------- */
  {
    label: "Indice 9",
    title: "Indice n°9",
    text: "* Chaque aventure commence quelque part.\n* Au fil du temps, on accumule les souvenirs.\n* Nul besoin de partir loin pour s'amuser.\n* Après tout, les meilleures aventures sont parfois improvisées.\n* Parfois, il suffit de s'asseoir pour en profiter.",
    word: "cheveux",
    hint: "Lis seulement le début de chaque ligne.",
  },

  /* ---------------- FIN ---------------- */
  {
    label: "Fin",
    title: "Tu y es.",
    text: "Et voilà, tu es arrivée au bout de cette petite aventure !\nMais finalement, ce n'est pas un hasard si tu termines ici.\nC'est à cet endroit précis, sur ce canapé, que tu m'as fait l'une des plus jolies déclarations que j'aurais pu espérer.\nAlors je me suis dit que c'était l'endroit parfait pour terminer cette chasse au trésor.\nJoyeux anniversaire mon loukoumi ❤️",
    image: "photo.jpg", // mets ta photo dans le dossier sous ce nom
    final: true,
  },
];

/* Réglages du coup de pouce */
const HINT_AFTER_ERRORS = 4;
const HINT_AFTER_MINUTES = 6;
