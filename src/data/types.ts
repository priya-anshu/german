    export type Pair = [string, string];

    export type Color = "red" | "amber" | "sky" | "emerald" | "violet" | "rose";

    export type Block =
    | { kind: "cards"; cols?: 2 | 3 | 4; items: [string, string, string?][] } // [big, small, say?]
    | { kind: "rows"; speak?: boolean; items: Pair[] } // [label, meaning]
    | { kind: "bullets"; items: string[] }
    | { kind: "tip"; text: string };

    export type Section = {
    title: string;
    color: Color;
    intro?: string;
    blocks: Block[];
    };

    export type Lesson = {
    id: string;
    learn: Section[];
    words: Pair[]; // [German, English]
    read: Pair[]; // [German, English]
    speak: string[];
    write: Pair[]; // [prompt, answer]
    };