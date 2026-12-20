    import { create } from "zustand";
    import { persist } from "zustand/middleware";
    import type { DoneMap, Skill } from "@/data/levels";

    type State = {
    done: DoneMap;
    toggle: (lessonId: string, skill: Skill) => void;
    reset: () => void;
    };

    export const useProgress = create<State>()(
    persist(
        (set) => ({
        done: {},
        toggle: (lessonId, skill) =>
            set((st) => {
            const cur = st.done[lessonId] ?? [];
            const next = cur.includes(skill)
                ? cur.filter((s) => s !== skill)
                : [...cur, skill];
            return { done: { ...st.done, [lessonId]: next } };
            }),
        reset: () => set({ done: {} }),
        }),
        { name: "deutsch-progress" }
    )
    );