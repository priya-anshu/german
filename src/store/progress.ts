    import { create } from "zustand";
    import { persist } from "zustand/middleware";
    import type { DoneMap, Skill } from "@/data/levels";

    type State = {
    done: DoneMap;
    exams: Record<string, number>;
    toggle: (lessonId: string, skill: Skill) => void;
    saveExam: (level: string, score: number) => void;
    reset: () => void;
    };

    export const useProgress = create<State>()(
    persist(
        (set) => ({
        done: {},
        exams: {},
        toggle: (lessonId, skill) =>
            set((st) => {
            const cur = st.done[lessonId] ?? [];
            const next = cur.includes(skill)
                ? cur.filter((s) => s !== skill)
                : [...cur, skill];
            return { done: { ...st.done, [lessonId]: next } };
            }),
        saveExam: (level, score) =>
            set((st) => ({
            exams: {
                ...st.exams,
                [level]: Math.max(st.exams[level] ?? 0, score),
            },
            })),
        reset: () => set({ done: {}, exams: {} }),
        }),
        { name: "deutsch-progress" }
    )
    );