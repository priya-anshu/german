    import { clsx, type ClassValue } from "clsx";
    import { twMerge } from "tailwind-merge";

    export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
    }

    export const norm = (s: string) =>
    s
    .toLowerCase()
    .replace(/[.,!?;:"'()\-–]/g, "")
    .replace(/\s+/g, " ")
    .trim();

    export function matchScore(target: string, heard: string) {
    const t = norm(target).split(" ").filter(Boolean);
    const h = norm(heard).split(" ");
    if (!t.length) return 0;
    return Math.round((t.filter((w) => h.includes(w)).length / t.length) * 100);
    }