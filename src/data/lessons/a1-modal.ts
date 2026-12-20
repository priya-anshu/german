    import type { Lesson } from "../types";

    export const modal: Lesson = {
    id: "a1-modal",
    learn: [
        {
        title: "können: can",
        color: "red",
        intro: "Modal verbs add meaning like can, must and want. Tap a card to hear it.",
        blocks: [
            {
            kind: "cards",
            cols: 3,
            items: [
                ["kann", "ich", "ich kann"],
                ["kannst", "du", "du kannst"],
                ["kann", "er / sie / es", "er kann"],
                ["können", "wir", "wir können"],
                ["könnt", "ihr", "ihr könnt"],
                ["können", "sie / Sie", "sie können"],
            ],
            },
        ],
        },
        {
        title: "Other modal verbs",
        color: "sky",
        blocks: [
            {
            kind: "rows",
            items: [
                ["müssen (must)", "ich muss · du musst · er muss · wir müssen"],
                ["wollen (want)", "ich will · du willst · er will · wir wollen"],
                ["möchten (would like)", "ich möchte · du möchtest · wir möchten"],
                ["dürfen (may)", "ich darf · du darfst · wir dürfen"],
            ],
            },
            { kind: "tip", text: "ich and er/sie/es are always the same: ich kann, er kann." },
        ],
        },
        {
        title: "Modal sentence order",
        color: "emerald",
        intro: "The modal verb is in position 2. The main verb goes to the end as an infinitive.",
        blocks: [
            {
            kind: "rows",
            speak: true,
            items: [
                ["Ich kann gut kochen.", "I can cook well."],
                ["Ich möchte einen Kaffee trinken.", "I would like to drink a coffee."],
                ["Ich muss heute lernen.", "I have to study today."],
            ],
            },
        ],
        },
        {
        title: "Separable verbs",
        color: "violet",
        intro: "The prefix splits off and goes to the end of the sentence.",
        blocks: [
            {
            kind: "rows",
            speak: true,
            items: [
                ["Ich stehe um sieben Uhr auf.", "aufstehen: to get up"],
                ["Er kauft im Supermarkt ein.", "einkaufen: to shop"],
                ["Ich rufe dich an.", "anrufen: to call"],
                ["Kommst du mit?", "mitkommen: to come along"],
            ],
            },
            { kind: "tip", text: "With a modal verb they stay together: Ich muss früh aufstehen." },
        ],
        },
        {
        title: "Polite requests",
        color: "amber",
        blocks: [
            {
            kind: "rows",
            speak: true,
            items: [
                ["Ich möchte einen Kaffee, bitte.", "I would like a coffee, please."],
                ["Können Sie mir helfen?", "Can you help me?"],
                ["Ich hätte gern ein Brot.", "I would like a bread."],
            ],
            },
        ],
        },
    ],
    words: [
        ["können", "can"], ["müssen", "must"], ["möchten", "would like"],
        ["aufstehen", "to get up"], ["einkaufen", "to shop"], ["anrufen", "to call"],
    ],
    read: [
        ["Ich stehe um sieben Uhr auf.", "I get up at seven o'clock."],
        ["Dann trinke ich einen Kaffee.", "Then I drink a coffee."],
        ["Ich muss heute einkaufen.", "I have to shop today."],
        ["Kannst du mitkommen?", "Can you come along?"],
        ["Ich möchte Deutsch sprechen.", "I would like to speak German."],
    ],
    speak: ["Ich stehe um sieben Uhr auf.", "Ich möchte einen Kaffee.", "Kannst du mir helfen?", "Ich muss heute lernen."],
    write: [
        ["Write: I can speak German.", "Ich kann Deutsch sprechen."],
        ["Write: I get up at six o'clock.", "Ich stehe um sechs Uhr auf."],
        ["Write: I would like a coffee.", "Ich möchte einen Kaffee."],
    ],
    };