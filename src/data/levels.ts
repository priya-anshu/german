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
    | "shopping-basket"
    | "history"
    | "gift"
    | "map-pin"
    | "link";

    export type LessonMeta = {
    id: string;
    title: string;
    blurb: string;
    icon: IconKey;
    };

    export type LevelCode = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

    export type Level = {
    code: LevelCode;
    name: string;
    lessons: LessonMeta[];
    };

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

    export const A2_LESSONS: LessonMeta[] = [
    { id: "a2-perfekt", title: "Perfekt: Past Tense", blurb: "Talk about what you did", icon: "history" },
    { id: "a2-dative", title: "Dative Case", blurb: "Giving, helping, mit, bei, zu", icon: "gift" },
    { id: "a2-prepositions", title: "Places & Directions", blurb: "in, an, auf and finding your way", icon: "map-pin" },
    { id: "a2-conjunctions", title: "Connecting Sentences", blurb: "und, aber, weil, dass, wenn", icon: "link" },
    ];

    export const LEVELS: Level[] = [
    { code: "A1", name: "Beginner", lessons: A1_LESSONS },
    { code: "A2", name: "Elementary", lessons: A2_LESSONS },
    { code: "B1", name: "Intermediate", lessons: [] },
    { code: "B2", name: "Upper intermediate", lessons: [] },
    { code: "C1", name: "Advanced", lessons: [] },
    { code: "C2", name: "Mastery", lessons: [] },
    ];

    export type DoneMap = Record<string, Skill[]>;
    export type ExamMap = Record<string, number>;

    export const EXAM_PASS = 80;

    export const lessonDone = (done: DoneMap, id: string) =>
    SKILLS.every((s) => done[id]?.includes(s));

    export const getLevel = (code: string) =>
    LEVELS.find((l) => l.code.toLowerCase() === code.toLowerCase());

    export const levelComplete = (done: DoneMap, code: string) => {
    const lv = getLevel(code);
    return !!lv && lv.lessons.length > 0 && lv.lessons.every((l) => lessonDone(done, l.id));
    };

    export const examPassed = (exams: ExamMap, code: string) =>
    (exams[code.toLowerCase()] ?? 0) >= EXAM_PASS;

    export const levelUnlocked = (exams: ExamMap, code: string) => {
    const i = LEVELS.findIndex((l) => l.code === code);
    return i <= 0 || examPassed(exams, LEVELS[i - 1].code);
    };

    export const lessonUnlocked = (
    done: DoneMap,
    exams: ExamMap,
    level: Level,
    index: number
    ) =>
    levelUnlocked(exams, level.code) &&
    (index === 0 || lessonDone(done, level.lessons[index - 1].id));

    export const findLesson = (id: string) => {
    for (const level of LEVELS) {
        const index = level.lessons.findIndex((l) => l.id === id);
        if (index >= 0) return { level, index, meta: level.lessons[index] };
    }
    return null;
    };