    import type { Lesson } from "../types";

    export const everyday: Lesson = {
    id: "a1-everyday",
    learn: [
        {
        title: "Family",
        color: "rose",
        intro: "Tap a card to hear the word with its article.",
        blocks: [
            {
            kind: "cards",
            cols: 2,
            items: [
                ["Mutter", "die · mother", "die Mutter"],
                ["Vater", "der · father", "der Vater"],
                ["Eltern", "die · parents", "die Eltern"],
                ["Bruder", "der · brother", "der Bruder"],
                ["Schwester", "die · sister", "die Schwester"],
                ["Großmutter", "die · grandmother", "die Großmutter"],
                ["Großvater", "der · grandfather", "der Großvater"],
                ["Freund", "der · friend (m)", "der Freund"],
                ["Freundin", "die · friend (f)", "die Freundin"],
            ],
            },
        ],
        },
        {
        title: "Food and drink",
        color: "amber",
        blocks: [
            {
            kind: "cards",
            cols: 2,
            items: [
                ["das Brot", "bread"], ["der Apfel", "apple"], ["das Wasser", "water"],
                ["der Kaffee", "coffee"], ["der Tee", "tea"], ["die Milch", "milk"],
                ["der Reis", "rice"], ["das Fleisch", "meat"],
            ],
            },
            { kind: "tip", text: "gern means 'like to': Ich esse gern Reis." },
        ],
        },
        {
        title: "Shopping phrases",
        color: "emerald",
        blocks: [
            {
            kind: "rows",
            speak: true,
            items: [
                ["Wie viel kostet das?", "How much does it cost?"],
                ["Das kostet fünf Euro.", "It costs five euros."],
                ["Ich hätte gern ein Brot.", "I would like a bread."],
                ["Haben Sie Milch?", "Do you have milk?"],
            ],
            },
        ],
        },
        {
        title: "Places",
        color: "sky",
        blocks: [
            {
            kind: "cards",
            cols: 2,
            items: [
                ["die Schule", "school"], ["der Bahnhof", "train station"],
                ["der Supermarkt", "supermarket"], ["das Krankenhaus", "hospital"],
            ],
            },
            {
            kind: "rows",
            speak: true,
            items: [["Entschuldigung, wo ist der Bahnhof?", "Excuse me, where is the train station?"]],
            },
        ],
        },
        {
        title: "Colours",
        color: "violet",
        blocks: [
            {
            kind: "cards",
            cols: 3,
            items: [
                ["rot", "red"], ["blau", "blue"], ["grün", "green"],
                ["gelb", "yellow"], ["schwarz", "black"], ["weiß", "white"],
            ],
            },
        ],
        },
    ],
    words: [
        ["die Mutter", "mother"], ["der Vater", "father"], ["das Brot", "bread"],
        ["der Tee", "tea"], ["der Bahnhof", "train station"], ["Wie viel kostet das?", "How much is it?"],
    ],
    read: [
        ["Meine Familie ist klein.", "My family is small."],
        ["Ich esse gern Brot und trinke Tee.", "I like eating bread and drinking tea."],
        ["Wie viel kostet das Brot?", "How much does the bread cost?"],
        ["Es kostet zwei Euro.", "It costs two euros."],
        ["Entschuldigung, wo ist der Bahnhof?", "Excuse me, where is the train station?"],
    ],
    speak: ["Wie viel kostet das?", "Ich hätte gern ein Brot.", "Wo ist der Bahnhof?", "Meine Familie ist klein."],
    write: [
        ["Write: I drink tea.", "Ich trinke Tee."],
        ["Write: Where is the train station?", "Wo ist der Bahnhof?"],
        ["Write: How much does that cost?", "Wie viel kostet das?"],
    ],
    };