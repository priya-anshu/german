    import type { Lesson } from "../types";

    export const perfekt: Lesson = {
    id: "a2-perfekt",
    learn: [
        {
        title: "How the Perfekt works",
        color: "red",
        intro: "Spoken German uses the Perfekt for the past: haben (or sein) in position 2 and the participle at the end.",
        blocks: [
            {
            kind: "rows",
            speak: true,
            items: [
                ["Ich habe Deutsch gelernt.", "I learned German."],
                ["Er hat Kaffee getrunken.", "He drank coffee."],
                ["Wir haben viel gearbeitet.", "We worked a lot."],
            ],
            },
            { kind: "tip", text: "Regular participle: ge + stem + t. lernen → gelernt, machen → gemacht." },
        ],
        },
        {
        title: "Irregular participles",
        color: "amber",
        blocks: [
            {
            kind: "cards",
            cols: 2,
            items: [
                ["gegessen", "essen · eaten"], ["getrunken", "trinken · drunk"],
                ["gesehen", "sehen · seen"], ["gesprochen", "sprechen · spoken"],
                ["geschrieben", "schreiben · written"], ["gelesen", "lesen · read"],
                ["genommen", "nehmen · taken"], ["gefunden", "finden · found"],
            ],
            },
            { kind: "tip", text: "Learn irregular verbs together with their participle: essen, hat gegessen." },
        ],
        },
        {
        title: "haben or sein?",
        color: "emerald",
        blocks: [
            {
            kind: "rows",
            speak: true,
            items: [
                ["Ich bin nach Hamburg gefahren.", "I travelled to Hamburg."],
                ["Er ist zu Hause geblieben.", "He stayed at home."],
                ["Wir sind früh aufgestanden.", "We got up early."],
            ],
            },
            {
            kind: "bullets",
            items: [
                "Use sein with movement: gehen, fahren, kommen, fliegen",
                "Use sein with change of state, and with sein, bleiben, werden",
                "Most other verbs use haben",
            ],
            },
        ],
        },
        {
        title: "Separable and -ieren verbs",
        color: "violet",
        blocks: [
            {
            kind: "rows",
            speak: true,
            items: [
                ["Ich habe eingekauft.", "einkaufen: ein + ge + kauft"],
                ["Sie hat mich angerufen.", "anrufen: an + ge + rufen"],
                ["Ich habe telefoniert.", "-ieren verbs have no ge-"],
            ],
            },
            { kind: "tip", text: "With prefix verbs the ge- goes between prefix and stem (aufgestanden). Verbs ending in -ieren have no ge-: studiert, telefoniert." },
        ],
        },
    ],
    words: [
        ["gestern", "yesterday"], ["letzte Woche", "last week"], ["schon", "already"],
        ["noch nicht", "not yet"], ["gemacht", "done, made"], ["gegangen", "gone"],
        ["gefahren", "driven, travelled"], ["geblieben", "stayed"],
    ],
    read: [
        ["Gestern habe ich Deutsch gelernt.", "Yesterday I learned German."],
        ["Am Wochenende bin ich nach Hamburg gefahren.", "At the weekend I travelled to Hamburg."],
        ["Wir haben im Restaurant gegessen.", "We ate in the restaurant."],
        ["Hast du schon gefrühstückt?", "Have you already had breakfast?"],
        ["Nein, ich habe noch nicht gefrühstückt.", "No, I haven't had breakfast yet."],
    ],
    speak: ["Gestern habe ich Deutsch gelernt.", "Ich bin nach Hamburg gefahren.", "Hast du schon gefrühstückt?", "Wir haben im Restaurant gegessen."],
    write: [
        ["Write: Yesterday I drank tea.", "Gestern habe ich Tee getrunken."],
        ["Write: I have already eaten.", "Ich habe schon gegessen."],
        ["Write: We went home.", "Wir sind nach Hause gegangen."],
    ],
    };