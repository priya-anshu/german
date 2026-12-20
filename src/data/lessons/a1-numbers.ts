    import type { Lesson } from "../types";

    export const numbers: Lesson = {
    id: "a1-numbers",
        learn: [
        {
        title: "Numbers 0 to 12",
        color: "red",
        intro: "Learn these by heart. Tap a card to hear it.",
        blocks: [
            {
            kind: "cards",
            cols: 4,
            items: [
                ["0", "null"], ["1", "eins"], ["2", "zwei"], ["3", "drei"],
                ["4", "vier"], ["5", "fünf"], ["6", "sechs"], ["7", "sieben"],
                ["8", "acht"], ["9", "neun"], ["10", "zehn"], ["11", "elf"],
                ["12", "zwölf"],
            ],
            },
        ],
        },
        {
        title: "Numbers 13 to 20",
        color: "sky",
        blocks: [
            {
            kind: "cards",
            cols: 4,
            items: [
                ["13", "dreizehn"], ["14", "vierzehn"], ["15", "fünfzehn"], ["16", "sechzehn"],
                ["17", "siebzehn"], ["18", "achtzehn"], ["19", "neunzehn"], ["20", "zwanzig"],
            ],
            },
            { kind: "tip", text: "Add -zehn to the number. 16 and 17 lose letters: sechzehn, siebzehn." },
        ],
        },
        {
        title: "Tens and hundred",
        color: "violet",
        blocks: [
            {
            kind: "cards",
            cols: 4,
            items: [
                ["30", "dreißig"], ["40", "vierzig"], ["50", "fünfzig"], ["60", "sechzig"],
                ["70", "siebzig"], ["80", "achtzig"], ["90", "neunzig"], ["100", "hundert"],
            ],
            },
            { kind: "tip", text: "Units come first, written as one word: 21 is einundzwanzig (one-and-twenty), 45 is fünfundvierzig." },
        ],
        },
        {
        title: "Days of the week",
        color: "emerald",
        blocks: [
            {
            kind: "cards",
            cols: 2,
            items: [
                ["Montag", "Monday"], ["Dienstag", "Tuesday"], ["Mittwoch", "Wednesday"],
                ["Donnerstag", "Thursday"], ["Freitag", "Friday"], ["Samstag", "Saturday"],
                ["Sonntag", "Sunday"],
            ],
            },
        ],
        },
        {
        title: "Months",
        color: "amber",
        blocks: [
            {
            kind: "cards",
            cols: 2,
            items: [
                ["Januar", "January"], ["Februar", "February"], ["März", "March"],
                ["April", "April"], ["Mai", "May"], ["Juni", "June"],
                ["Juli", "July"], ["August", "August"], ["September", "September"],
                ["Oktober", "October"], ["November", "November"], ["Dezember", "December"],
            ],
            },
            { kind: "tip", text: "Use am with days (am Montag) and im with months (im Mai)." },
        ],
        },
        {
        title: "Telling the time",
        color: "rose",
        blocks: [
            {
            kind: "rows",
            speak: true,
            items: [
                ["Wie spät ist es?", "What time is it?"],
                ["Es ist drei Uhr.", "3:00"],
                ["Viertel nach drei", "3:15"],
                ["halb vier", "3:30 (literally half to four)"],
                ["Viertel vor vier", "3:45"],
                ["um acht Uhr", "at eight o'clock"],
            ],
            },
        ],
        },
    ],
    words: [
        ["am Montag", "on Monday"], ["im Mai", "in May"], ["Es ist halb acht.", "It's 7:30."],
        ["um acht Uhr", "at eight o'clock"], ["einundzwanzig", "twenty-one"], ["fünfundvierzig", "forty-five"],
    ],
    read: [
        ["Heute ist Montag.", "Today is Monday."],
        ["Es ist halb acht.", "It is half past seven."],
        ["Der Unterricht beginnt um acht Uhr.", "The class starts at eight o'clock."],
        ["Ich habe zwei Brüder und eine Schwester.", "I have two brothers and a sister."],
        ["Mein Geburtstag ist im Mai.", "My birthday is in May."],
    ],
    speak: ["Heute ist Montag.", "Es ist halb acht.", "Ich bin zwanzig Jahre alt.", "Mein Geburtstag ist im Mai.", "Einundzwanzig, zweiundzwanzig, dreiundzwanzig"],
    write: [
        ["Write: Today is Friday.", "Heute ist Freitag."],
        ["Write: It is three o'clock.", "Es ist drei Uhr."],
        ["Write: I am twenty-five years old.", "Ich bin fünfundzwanzig Jahre alt."],
    ],
    };