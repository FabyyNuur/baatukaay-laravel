export type CountingLesson = {
    id: number;
    cours: string;
    resume: string;
    bind: string;
    numbers: string[];
    exemples: string[];
    audio: string;
};

export type GameCard = {
    href: string;
    title: string;
    description: string;
    icon: "image-word" | "counting" | "random-image";
    rating: 1 | 2 | 3;
};

/**
 * Structure des données pour le jeu "Image Aléatoire"
 * Les données sont récupérées depuis la base de données avec:
 * - id: identifiant unique du mot
 * - wolof: le mot en wolof (réponse correcte)
 * - image: chemin vers l'image du mot (nullable)
 * - distractors: tableau de mots de distraction (optionnel, jusqu'à 3 éléments)
 * - variants: tableau de variantes orthographiques du mot (ex: avec/sans accents)
 */
export type RandomImageWord = {
    id: number;
    wolof: string;
    image: string | null;
    distractors?: string[];
    variants?: string[];
};

export const countingLessons: CountingLesson[] = [
    {
        id: 1,
        cours: "NUMÉRATION 1 : Nombres de base",
        resume: "Les unités de 1 à 5 et leur usage pour construire les autres nombres.",
        bind: "En wolof, les nombres de 1 à 5 sont des mots simples et distincts. Ce sont des unités de base utilisées pour former les autres nombres. Ils ne se décomposent pas et ne nécessitent aucune addition ou combinaison pour être compris. Ces termes sont : benn (1), ñaar (2), ñett (3), ñent (4), juróom (5). À noter que 'benn' est composé de la classe nominale *b-* et de l'individualisateur *-enn*, ce qui le distingue des autres unités.",
        numbers: ["benn", "ñaar", "ñett", "ñent", "juróom"],
        exemples: [
            "benn janxaay : *une tomate*",
            "ñaar lekk : *deux personnes mangent*",
        ],
        audio: "",
    },
    {
        id: 2,
        cours: "NUMÉRATION 2 : Nombres de 6 à 9",
        resume: "La formation additive de juróom + 1 à 4.",
        bind: "Les nombres de 6 à 9 se forment par l'addition de 5 (juróom) avec les unités de base 1 à 4. Cela signifie que 'juróom' est suivi directement par le nombre correspondant à l'unité ajoutée, par exemple : juróom benn (5 + 1 = 6), juróom ñaar (5 + 2 = 7), etc. Ce principe d'addition par un pivot de 5 est similaire à d'autres langues atlantiques mais diffère des langues strictement décimales.",
        numbers: ["juróom benn", "juróom ñaar", "juróom ñett", "juróom ñent"],
        exemples: ["juróom ñaar ma : *sept livres*"],
        audio: "",
    },
    {
        id: 3,
        cours: "NUMÉRATION 3 : Nombres de 10 à 19",
        resume: "La combinaison de fukk avec ak pour compter jusqu'à 19.",
        bind: "À partir de 10, les nombres se forment en combinant 'fukk' (10) avec une addition utilisant la préposition 'ak' (qui signifie 'avec'). Par exemple, pour former 11, on dit fukk ak benn, qui signifie littéralement '10 avec 1'. Ce schéma est répété jusqu'à 19 : fukk ak juróom ñaar (10 + 7 = 17). 'Ak' est utilisé pour coordonner deux éléments et exprimer l’addition de deux quantités.",
        numbers: [
            "fukk",
            "fukk ak benn",
            "fukk ak ñaar",
            "fukk ak ñett",
            "fukk ak ñent",
            "fukk ak juróom",
            "fukk ak juróom benn",
            "fukk ak juróom ñaar",
            "fukk ak juróom ñett",
            "fukk ak juróom ñent",
        ],
        exemples: ["fukk ak ñaar : *douze*"],
        audio: "",
    },
    {
        id: 4,
        cours: "NUMÉRATION 4 : Multiples de 10",
        resume: "Les dizaines et leurs combinaisons avec les unités.",
        bind: "Les multiples de 10 sont formés en associant le nombre multiplicateur et le mot 'fukk' (10). Par exemple, ñaar fukk (20), ñett fukk (30), ñent fukk (40), etc. Comme dans le cas des unités, on utilise 'ak' pour faire des additions complexes. Par exemple, ñaar fukk ak juróom benn signifie 21 (20 + 1). La particularité du wolof est l'usage de 'nit' (individu) pour exprimer 20 dans certains contextes, et de 'fanweer' (jour-lune) pour 30, soulignant des influences culturelles et linguistiques.",
        numbers: ["ñaar fukk", "ñett fukk", "ñent fukk", "juróom fukk"],
        exemples: ["ñaar fukk ak benn : *vingt et un*"],
        audio: "",
    },
    {
        id: 5,
        cours: "NUMÉRATION 5 : Nombres complexes",
        resume: "La composition des centaines et des milliers en wolof.",
        bind: "Les nombres complexes en wolof se forment en utilisant les mots 'téeméer' (100) et 'junni' (1000), combinés avec d'autres éléments à l'aide de 'ak'. Par exemple, 'téeméer ak ñaar fukk ak juróom ñett' signifie 126 (100 + 20 + 6). Chaque addition entre les rangs (centaines, dizaines, unités) est réalisée en ajoutant 'ak' entre chaque position. La règle veut que le nombre multiplicateur précède toujours le mot qu'il qualifie : par exemple, 'ñaar-i téeméer' (deux cents).",
        numbers: [
            "téeméer",
            "téeméer ak fukk",
            "téeméer ak fukk ak ñaar",
            "junni ak téeméer",
            "junni ak téeméer ak fukk",
        ],
        exemples: ["téeméer ak ñaar fukk : *120*"],
        audio: "",
    },
];

export const gameCards: GameCard[] = [
    {
        href: "/games/random-word",
        title: "Une Image Quatre Mot",
        description:
            "Associez l'image au bon mot en Wolof. Idéal pour développer son vocabulaire visuel.",
        icon: "image-word",
        rating: 3,
    },
    {
        href: "/games/counting",
        title: "Compter",
        description:
            "Apprenez les nombres en Wolof. Comptez les éléments et trouvez la bonne réponse.",
        icon: "counting",
        rating: 2,
    },
    {
        href: "/games/random-image",
        title: "Image Aléatoire",
        description:
            "Tester votre orthographe : choisissez le bon mot en Wolof (accents compris) à partir d'une image.",
        icon: "random-image",
        rating: 1,
    },
];

export function getCountingLessonById(lessonId: number) {
    return countingLessons.find((lesson) => lesson.id === lessonId);
}
