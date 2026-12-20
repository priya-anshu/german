    import type { Lesson } from "../types";

    export const negation: Lesson = {
    id: "a1-negation",
    learn: [
        {
        title: "nicht or kein",
        color: "red",
        intro: "Use kein for nouns that would have ein or no article. Use nicht for everything else.",
        blocks: [
            {
            kind: "rows",
            speak: true,
            items: [
                ["Ich habe kein Auto.", "I have no car."],
                ["Ich habe keine Zeit.", "I have no time."],
                ["Ich komme nicht.", "I am not coming."],
                ["Das ist nicht gut.", "That is not good."],
            ],
            },
            { kind: "tip", text: "nicht usually goes at the end, or right before the word it negates." },
        ],
        },
        {
        title: "Accusative: the direct object",
        color: "sky",
        intro: "The accusative marks what the verb acts on. Only masculine words change.",
        blocks: [
            {
            kind: "cards",
            cols: 4,
            items: [
                ["den", "der → den", "den Mann"],
                ["einen", "ein → einen", "einen Hund"],
                ["keinen", "kein → keinen", "keinen Hund"],
                ["meinen", "mein → meinen", "meinen Bruder"],
            ],
            },
            {
            kind: "rows",
            speak: true,
            items: [
                ["Ich sehe den Mann.", "I see the man."],
                ["Ich habe einen Hund.", "I have a dog."],
                ["Ich kaufe das Buch.", "das does not change."],
            ],
            },
            { kind: "tip", text: "Die, das, eine and plurals stay the same." },
        ],
        },
        {
        title: "Possessives",
        color: "emerald",
        blocks: [
            {
            kind: "cards",
            cols: 4,
            items: [
                ["mein", "my"], ["dein", "your"], ["sein", "his"], ["ihr", "her"],
                ["unser", "our"], ["euer", "your (pl)"], ["ihr", "their"], ["Ihr", "your (formal)"],
            ],
            },
            { kind: "tip", text: "They take the same endings as ein: meine Schwester, mein Bruder, meinen Bruder (accusative)." },
        ],
        },
        {
        title: "ja, nein, doch",
        color: "amber",
        blocks: [
            {
            kind: "rows",
            speak: true,
            items: [
                ["Hast du keinen Hunger?", "Are you not hungry?"],
                ["Doch, ich habe Hunger.", "Yes I am. (doch contradicts a negative question)"],
            ],
            },
        ],
        },
    ],
    words: [
        ["kein Auto", "no car"], ["keine Zeit", "no time"], ["den Mann", "the man (acc.)"],
        ["einen Hund", "a dog (acc.)"], ["meine Schwester", "my sister"], ["mein Bruder", "my brother"],
    ],
    read: [
        ["Ich habe keinen Bruder, aber eine Schwester.", "I have no brother, but a sister."],
        ["Meine Schwester heißt Lisa.", "My sister is called Lisa."],
        ["Sie hat einen Hund.", "She has a dog."],
        ["Ich sehe den Hund nicht.", "I don't see the dog."],
        ["Das ist nicht mein Buch.", "That is not my book."],
    ],
    speak: ["Ich habe keine Zeit.", "Ich habe einen Bruder.", "Das ist nicht mein Buch.", "Meine Schwester heißt Lisa."],
    write: [
        ["Write: I have no car.", "Ich habe kein Auto."],
        ["Write: I see the man.", "Ich sehe den Mann."],
        ["Write: My brother is not here.", "Mein Bruder ist nicht hier."],
    ],
    };