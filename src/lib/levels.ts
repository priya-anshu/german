    export const SKILLS = ["learn", "read", "speak", "write"] as const;
    export type Skill = (typeof SKILLS)[number];

    export type IconKey =
    | "type"
    | "hand"
    | "clock"
    | "book-open"
    | "message-square"
    | "arrow-right-left"
    | "key-round"
    | "shopping-basket";

    export type LessonMeta = {
    id: string;
    title: string;
    blurb: string;
    icon: IconKey;
    };

    export const LEVELS = [
    { code: "A1", name: "Beginner", active: true },
    { code: "A2", name: "Elementary", active: false },
    { code: "B1", name: "Intermediate", active: false },
    { code: "B2", name: "Upper intermediate", active: false },
    { code: "C1", name: "Advanced", active: false },
    { code: "C2", name: "Mastery", active: false },
    ];

    export const A1_LESSONS: LessonMeta[] = [
    { id: "a1-sounds", title: "Sounds & Alphabet", blurb: "Letters, umlauts and pronunciation rules", icon: "type" },
    { id: "a1-greetings", title: "Greetings & Introductions", blurb: "Say hello and introduce yourself", icon: "hand" },
    { id: "a1-numbers", title: "Numbers, Days & Time", blurb: "Count, name days and tell the time", icon: "clock" },
    { id: "a1-sein-haben", title: "sein, haben & Nouns", blurb: "Key verbs, articles and plurals", icon: "book-open" },
    { id: "a1-verbs", title: "Verbs & Sentences", blurb: "Conjugation, word order, questions", icon: "message-square" },
    { id: "a1-negation", title: "Negation & Accusative", blurb: "nicht, kein, den and possessives", icon: "arrow-right-left" },
    { id: "a1-modal", title: "Modal & Separable Verbs", blurb: "können, müssen, aufstehen", icon: "key-round" },
    { id: "a1-everyday", title: "Everyday Life", blurb: "Family, food, shopping, places", icon: "shopping-basket" },
    ];

    export type DoneMap = Record<string, Skill[]>;

    export const lessonDone = (done: DoneMap, id: string) =>
    SKILLS.every((s) => done[id]?.includes(s));

    export const isUnlocked = (done: DoneMap, index: number) =>
    index === 0 || lessonDone(done, A1_LESSONS[index - 1].id);