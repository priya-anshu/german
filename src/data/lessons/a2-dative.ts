    import type { Lesson } from "../types";

    export const dative: Lesson = {
    id: "a2-dative",
    learn: [
        {
        title: "Dative: the receiver",
        color: "sky",
        intro: "The dative marks who receives or benefits from the action.",
        blocks: [
            {
            kind: "cards",
            cols: 4,
            items: [
                ["dem", "der → dem", "dem Mann"],
                ["der", "die → der", "der Frau"],
                ["dem", "das → dem", "dem Kind"],
                ["den", "plural → den", "den Kindern"],
            ],
            },
            {
            kind: "rows",
            speak: true,
            items: [
                ["Ich gebe dem Mann das Buch.", "I give the man the book."],
                ["Sie hilft der Frau.", "She helps the woman."],
            ],
            },
            { kind: "tip", text: "Plural nouns add -n in the dative: den Kindern." },
        ],
        },
        {
        title: "Dative with ein and mein",
        color: "violet",
        blocks: [
            {
            kind: "cards",
            cols: 4,
            items: [
                ["einem", "ein → einem", "einem Mann"],
                ["einer", "eine → einer", "einer Frau"],
                ["meinem", "mein → meinem", "meinem Bruder"],
                ["meiner", "meine → meiner", "meiner Schwester"],
            ],
            },
        ],
        },
        {
        title: "Dative prepositions",
        color: "emerald",
        intro: "These always take the dative: aus, bei, mit, nach, seit, von, zu.",
        blocks: [
            {
            kind: "rows",
            speak: true,
            items: [
                ["mit dem Bus", "by bus"],
                ["bei meiner Tante", "at my aunt's"],
                ["nach dem Essen", "after the meal"],
                ["aus der Schule", "out of the school"],
                ["von meinem Freund", "from my friend"],
                ["zum Arzt", "to the doctor (zu + dem)"],
                ["seit einem Jahr", "for a year"],
            ],
            },
            { kind: "tip", text: "Contractions: zu dem → zum, zu der → zur, bei dem → beim, von dem → vom." },
        ],
        },
        {
        title: "Dative pronouns",
        color: "rose",
        blocks: [
            {
            kind: "cards",
            cols: 4,
            items: [
                ["mir", "ich"], ["dir", "du"], ["ihm", "er / es"], ["ihr", "sie"],
                ["uns", "wir"], ["euch", "ihr"], ["ihnen", "sie (pl)"], ["Ihnen", "Sie"],
            ],
            },
        ],
        },
        {
        title: "Verbs that take the dative",
        color: "amber",
        blocks: [
            {
            kind: "rows",
            speak: true,
            items: [
                ["Ich helfe dir.", "I help you."],
                ["Das Buch gehört mir.", "The book belongs to me."],
                ["Das gefällt mir.", "I like that."],
                ["Wie geht es dir?", "How are you?"],
            ],
            },
        ],
        },
    ],
    words: [
        ["geben", "to give"], ["helfen", "to help"], ["gehören", "to belong to"],
        ["gefallen", "to please, to like"], ["schenken", "to give as a gift"],
        ["zeigen", "to show"], ["mit", "with"], ["zu", "to"],
    ],
    read: [
        ["Ich gebe meiner Mutter ein Geschenk.", "I give my mother a present."],
        ["Er hilft dem Lehrer.", "He helps the teacher."],
        ["Wir fahren mit dem Bus zur Schule.", "We go to school by bus."],
        ["Das Buch gehört mir.", "The book belongs to me."],
        ["Wie geht es dir?", "How are you?"],
    ],
    speak: ["Ich helfe dir.", "Wir fahren mit dem Bus.", "Das gefällt mir.", "Ich gebe meiner Mutter ein Geschenk."],
    write: [
        ["Write: I help my brother.", "Ich helfe meinem Bruder."],
        ["Write: I go by bus.", "Ich fahre mit dem Bus."],
        ["Write: The book belongs to me.", "Das Buch gehört mir."],
    ],
    };