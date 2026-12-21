    import type { Lesson, Pair } from "@/data/types";
    import { getLevel } from "@/data/levels";
    import { getLesson } from "@/data/lessons";

    export type Question = {
    ask: string;
    prompt: string;
    say?: string;
    options: string[];
    answer: number;
    };

    const shuffle = <T>(a: T[]): T[] => {
    const r = [...a];
    for (let i = r.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [r[i], r[j]] = [r[j], r[i]];
    }
    return r;
    };

    export function buildExam(levelCode: string, count = 15): Question[] {
    const lessons = (getLevel(levelCode)?.lessons ?? [])
        .map((m) => getLesson(m.id))
        .filter((l): l is Lesson => l !== null);

    const seen = new Set<string>();
    const pool: Pair[] = [];
    for (const l of lessons) {
        for (const p of [...l.read, ...l.words]) {
        if (!seen.has(p[0])) {
            seen.add(p[0]);
            pool.push(p);
        }
        }
    }

    return shuffle(pool)
        .slice(0, count)
        .map(([de, en]) => {
        const toEn = Math.random() < 0.5;
        const idx = toEn ? 1 : 0;
        const correct = toEn ? en : de;
        const distractors = [
            ...new Set(pool.map((p) => p[idx]).filter((t) => t !== correct)),
        ];
        const options = shuffle([correct, ...shuffle(distractors).slice(0, 3)]);
        return {
            ask: toEn ? "What does this mean?" : "How do you say this in German?",
            prompt: toEn ? de : en,
            say: toEn ? de : undefined,
            options,
            answer: options.indexOf(correct),
        };
        });
    }