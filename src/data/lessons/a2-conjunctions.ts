    import type { Lesson } from "../types";

    export const conjunctions: Lesson = {
    id: "a2-conjunctions",
    learn: [
        {
        title: "Simple connectors",
        color: "red",
        intro: "und, aber, oder, denn and sondern do not change the word order.",
        blocks: [
            {
            kind: "cards",
            cols: 3,
            items: [
                ["und", "and"], ["aber", "but"], ["oder", "or"],
                ["denn", "because"], ["sondern", "but rather"],
            ],
            },
            {
            kind: "rows",
            speak: true,
            items: [
                ["Ich lerne Deutsch und ich arbeite.", "I learn German and I work."],
                ["Ich bin müde, aber ich lerne.", "I am tired, but I study."],
                ["Ich bleibe zu Hause, denn ich bin krank.", "I stay at home because I am sick."],
            ],
            },
            { kind: "tip", text: "After these words the verb stays in position 2, as normal." },
        ],
        },
        {
        title: "weil, dass, wenn",
        color: "violet",
        intro: "These words send the conjugated verb to the end of their clause.",
        blocks: [
            {
            kind: "rows",
            speak: true,
            items: [
                ["Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.", "I learn German because I want to work in Germany."],
                ["Ich glaube, dass Deutsch interessant ist.", "I think that German is interesting."],
                ["Wenn ich Zeit habe, lese ich.", "When I have time, I read."],
            ],
            },
            {
            kind: "bullets",
            items: [
                "Put a comma before weil, dass and wenn clauses",
                "The conjugated verb goes to the very end of the clause",
                "If the wenn-clause comes first, the next verb follows right after the comma: Wenn ich Zeit habe, lese ich.",
            ],
            },
        ],
        },
        {
        title: "Why and because",
        color: "emerald",
        blocks: [
            {
            kind: "rows",
            speak: true,
            items: [
                ["Warum lernst du Deutsch?", "Why do you learn German?"],
                ["Weil ich in Deutschland arbeiten möchte.", "Because I want to work in Germany."],
                ["Weil es Spaß macht.", "Because it is fun."],
            ],
            },
            { kind: "tip", text: "weil answers warum, and a short answer can start with weil." },
        ],
        },
        {
        title: "Time words",
        color: "amber",
        blocks: [
            {
            kind: "cards",
            cols: 2,
            items: [
                ["zuerst", "first"], ["dann", "then"], ["danach", "after that"],
                ["später", "later"], ["zuletzt", "finally"], ["immer", "always"],
                ["oft", "often"], ["manchmal", "sometimes"],
            ],
            },
            { kind: "tip", text: "After dann, danach and später the verb comes right next: Dann lerne ich." },
        ],
        },
    ],
    words: [
        ["weil", "because"], ["dass", "that"], ["wenn", "if, when"], ["denn", "because (main clause)"],
        ["aber", "but"], ["oder", "or"], ["zuerst", "first"], ["danach", "after that"],
    ],
    read: [
        ["Ich bleibe heute zu Hause, weil ich krank bin.", "I'm staying home today because I am sick."],
        ["Ich glaube, dass er hier wohnt.", "I think that he lives here."],
        ["Zuerst frühstücke ich, danach gehe ich zur Arbeit.", "First I have breakfast, then I go to work."],
        ["Wenn es regnet, bleibe ich zu Hause.", "When it rains, I stay at home."],
        ["Ich lerne Deutsch, denn ich möchte in Deutschland arbeiten.", "I learn German because I want to work in Germany."],
    ],
    speak: [
        "Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.",
        "Ich glaube, dass Deutsch interessant ist.",
        "Wenn ich Zeit habe, lese ich.",
        "Zuerst frühstücke ich, danach gehe ich zur Arbeit.",
    ],
    write: [
        ["Write: I am tired, but I study.", "Ich bin müde, aber ich lerne."],
        ["Write: I stay home because I am sick.", "Ich bleibe zu Hause, weil ich krank bin."],
        ["Write: I think that German is interesting.", "Ich glaube, dass Deutsch interessant ist."],
    ],
    };