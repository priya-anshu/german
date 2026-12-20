    import type { Lesson } from "../types";

    export const sounds: Lesson = {
    id: "a1-sounds",
        learn: [
        {
        title: "The alphabet",
        color: "sky",
        intro: "The same 26 letters as English. Tap any card to hear it.",
        blocks: [
            {
            kind: "cards",
            cols: 3,
            items: [
                ["A", "ah"], ["B", "beh"], ["C", "tseh"], ["D", "deh"], ["E", "eh"],
                ["F", "eff"], ["G", "geh"], ["H", "hah"], ["I", "ee"], ["J", "yot"],
                ["K", "kah"], ["L", "ell"], ["M", "emm"], ["N", "enn"], ["O", "oh"],
                ["P", "peh"], ["Q", "koo"], ["R", "err"], ["S", "ess"], ["T", "teh"],
                ["U", "oo"], ["V", "fow"], ["W", "veh"], ["X", "iks"], ["Y", "üpsilon"],
                ["Z", "tset"],
            ],
            },
        ],
        },
        {
        title: "Four special letters",
        color: "rose",
        intro: "German adds three umlauts and one sharp s.",
        blocks: [
            {
            kind: "cards",
            cols: 4,
            items: [
                ["ä", "like 'e' in bed", "Bär"],
                ["ö", "like 'e' in her, lips round", "schön"],
                ["ü", "say 'ee', lips round", "über"],
                ["ß", "sharp 'ss'", "Straße"],
            ],
            },
        ],
        },
        {
        title: "Long and short vowels",
        color: "emerald",
        blocks: [
            {
            kind: "rows",
            speak: true,
            items: [
                ["Hut", "long u, like 'hoot'"],
                ["Hund", "short u, like 'hoont'"],
            ],
            },
            { kind: "tip", text: "A vowel before a double consonant is short: Mutter, kommen." },
        ],
        },
        {
        title: "Key letter combinations",
        color: "violet",
        blocks: [
            {
            kind: "rows",
            items: [
                ["ch", "Soft after e, i, l, n (ich, Milch). Rough after a, o, u (Buch)."],
                ["sch", "Sounds like 'sh' (Schule)"],
                ["sp / st", "'shp' / 'sht' at the start of a word (Sport, Stuhl)"],
                ["ei", "Sounds like 'eye' (nein)"],
                ["ie", "Sounds like 'ee' (Liebe)"],
                ["eu / äu", "Sounds like 'oy' (neun)"],
                ["w", "Sounds like English v (Wasser)"],
                ["v", "Usually sounds like f (Vater)"],
                ["z", "Sounds like 'ts' (Zeit)"],
                ["-er", "Soft 'uh' at the end of a word (Lehrer)"],
            ],
            },
        ],
        },
        {
        title: "Spelling names",
        color: "amber",
        blocks: [
            { kind: "tip", text: "On the phone, Germans spell names letter by letter." },
            { kind: "rows", items: [["M-ü-l-l-e-r", "emm, üh, ell, ell, eh, err"]] },
        ],
        },
    ],
    words: [
        ["Bär", "bear"], ["schön", "beautiful"], ["über", "over"], ["Straße", "street"],
        ["ich", "I"], ["Buch", "book"], ["Schule", "school"], ["Sport", "sport"],
        ["nein", "no"], ["Liebe", "love"], ["neun", "nine"], ["Wasser", "water"],
    ],
    read: [
        ["Ich heiße Müller.", "My name is Müller."],
        ["Die Straße ist schön.", "The street is beautiful."],
        ["Ich lese ein Buch.", "I am reading a book."],
        ["Das Wasser ist kalt.", "The water is cold."],
    ],
    speak: ["Ich heiße Müller.", "Die Straße ist schön.", "Ich spreche Deutsch.", "Wasser, Buch, Zeit, Schule"],
    write: [
        ["Write: water", "Wasser"],
        ["Write: street", "Straße"],
        ["Write: school", "Schule"],
    ],
    };