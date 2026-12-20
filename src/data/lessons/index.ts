    import type { Lesson } from "../types";
    import { sounds } from "./a1-sounds";
    import { greetings } from "./a1-greetings";
    import { numbers } from "./a1-numbers";
    import { seinHaben } from "./a1-sein-haben";

    const ALL: Lesson[] = [sounds, greetings, numbers, seinHaben];

    export const getLesson = (id: string): Lesson | null =>
    ALL.find((l) => l.id === id) ?? null;