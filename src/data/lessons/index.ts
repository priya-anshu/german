    import type { Lesson } from "../types";
    import { sounds } from "./a1-sounds";
    import { greetings } from "./a1-greetings";
    import { numbers } from "./a1-numbers";
    import { seinHaben } from "./a1-sein-haben";
    import { verbs } from "./a1-verbs";
    import { negation } from "./a1-negation";
    import { modal } from "./a1-modal";
    import { everyday } from "./a1-everyday";

    const ALL: Lesson[] = [
    sounds,
    greetings,
    numbers,
    seinHaben,
    verbs,
    negation,
    modal,
    everyday,
    ];

    export const getLesson = (id: string): Lesson | null =>
    ALL.find((l) => l.id === id) ?? null;
    export const getAllLessons = () => ALL;