    import type { Lesson } from "../types";

    export const verbs: Lesson = {
    id: "a1-verbs",
    learn: [
        {
        title: "Regular verbs",
        color: "red",
        intro: "Remove -en from the verb to get the stem, then add an ending. Example: lernen. Tap a card to hear it.",
        blocks: [
            {
            kind: "cards",
            cols: 3,
            items: [
                ["lerne", "ich", "ich lerne"],
                ["lernst", "du", "du lernst"],
                ["lernt", "er / sie / es", "er lernt"],
                ["lernen", "wir", "wir lernen"],
                ["lernt", "ihr", "ihr lernt"],
                ["lernen", "sie / Sie", "sie lernen"],
            ],
            },
            { kind: "tip", text: "Stems ending in -t or -d add an extra e: arbeiten, du arbeitest." },
        ],
        },
        {
        title: "Vowel-changing verbs",
        color: "amber",
        blocks: [
            {
            kind: "rows",
            speak: true,
            items: [
                ["essen", "du isst, er isst"],
                ["sprechen", "du sprichst, er spricht"],
                ["fahren", "du fährst, er fährt"],
                ["lesen", "du liest, er liest"],
                ["schlafen", "du schläfst, er schläft"],
            ],
            },
            { kind: "tip", text: "Only du and er/sie/es change. Note each one as you learn the verb." },
        ],
        },
        {
        title: "Word order",
        color: "emerald",
        blocks: [
            {
            kind: "rows",
            speak: true,
            items: [
                ["Ich lerne heute Deutsch.", "Statement: the verb is in position 2"],
                ["Heute lerne ich Deutsch.", "Time first: the verb still stays in position 2"],
                ["Lernst du Deutsch?", "Yes/no question: verb first"],
                ["Wo wohnst du?", "W-question: question word, then verb"],
            ],
            },
        ],
        },
        {
        title: "Question words",
        color: "violet",
        blocks: [
            {
            kind: "cards",
            cols: 3,
            items: [
                ["wer", "who"], ["was", "what"], ["wo", "where"],
                ["woher", "from where"], ["wohin", "to where"], ["wie", "how"],
                ["wann", "when"], ["warum", "why"], ["wie viel", "how much"],
            ],
            },
        ],
        },
    ],
    words: [
        ["lernen", "to learn"], ["wohnen", "to live"], ["arbeiten", "to work"],
        ["machen", "to do, make"], ["kommen", "to come"], ["trinken", "to drink"],
        ["essen", "to eat"], ["sprechen", "to speak"], ["lesen", "to read"],
    ],
    read: [
        ["Ich lerne Deutsch.", "I learn German."],
        ["Wo wohnst du?", "Where do you live?"],
        ["Ich wohne in Berlin und arbeite viel.", "I live in Berlin and work a lot."],
        ["Sprichst du Englisch?", "Do you speak English?"],
        ["Ja, ich spreche ein bisschen Deutsch.", "Yes, I speak a little German."],
    ],
    speak: ["Ich lerne Deutsch.", "Wo wohnst du?", "Was machst du?", "Sprichst du Englisch?", "Ich trinke Wasser."],
    write: [
        ["Write: I live in Berlin.", "Ich wohne in Berlin."],
        ["Write: Do you speak German?", "Sprichst du Deutsch?"],
        ["Write: Where do you work?", "Wo arbeitest du?"],
    ],
    };