    import type { Lesson } from "../types";

    export const seinHaben: Lesson = {
    id: "a1-sein-haben",
        learn: [
        {
        title: "sein: to be",
        color: "red",
        intro: "Irregular, so learn it by heart. Tap a card to hear it.",
        blocks: [
            {
            kind: "cards",
            cols: 3,
            items: [
                ["bin", "ich", "ich bin"],
                ["bist", "du", "du bist"],
                ["ist", "er / sie / es", "er ist"],
                ["sind", "wir", "wir sind"],
                ["seid", "ihr", "ihr seid"],
                ["sind", "sie / Sie", "sie sind"],
            ],
            },
        ],
        },
        {
        title: "haben: to have",
        color: "sky",
        blocks: [
            {
            kind: "cards",
            cols: 3,
            items: [
                ["habe", "ich", "ich habe"],
                ["hast", "du", "du hast"],
                ["hat", "er / sie / es", "er hat"],
                ["haben", "wir", "wir haben"],
                ["habt", "ihr", "ihr habt"],
                ["haben", "sie / Sie", "sie haben"],
            ],
            },
        ],
        },
        {
        title: "Three genders",
        color: "emerald",
        intro: "Every noun is masculine, feminine or neuter.",
        blocks: [
            {
            kind: "rows",
            items: [
                ["der", "Masculine: der Tisch, der Mann, der Hund"],
                ["die", "Feminine: die Lampe, die Frau, die Katze"],
                ["das", "Neuter: das Buch, das Kind, das Haus"],
            ],
            },
            { kind: "tip", text: "Gender is not predictable. Learn the article with every noun. Nouns are always capitalised." },
        ],
        },
        {
        title: "A or an",
        color: "amber",
        blocks: [
            {
            kind: "rows",
            items: [
                ["ein", "For der and das words: ein Hund, ein Buch"],
                ["eine", "For die words: eine Katze"],
            ],
            },
        ],
        },
        {
        title: "Plural",
        color: "violet",
        intro: "The plural article is always die.",
        blocks: [
            {
            kind: "rows",
            items: [
                ["-e", "Tag → Tage"],
                ["-n / -en", "Frau → Frauen"],
                ["-er", "Kind → Kinder"],
                ["umlaut + -er", "Buch → Bücher"],
                ["-s", "Auto → Autos"],
            ],
            },
            { kind: "tip", text: "Learn the plural together with every new noun." },
        ],
        },
    ],
    words: [
        ["der Mann", "the man"], ["die Frau", "the woman"], ["das Kind", "the child"], ["der Tisch", "the table"],
        ["die Tür", "the door"], ["das Haus", "the house"], ["der Hund", "the dog"], ["die Katze", "the cat"],
    ],
    read: [
        ["Das ist ein Haus.", "This is a house."],
        ["Das Haus ist groß.", "The house is big."],
        ["Ich habe eine Katze.", "I have a cat."],
        ["Die Katze ist klein.", "The cat is small."],
        ["Wir sind Freunde.", "We are friends."],
        ["Du bist müde.", "You are tired."],
    ],
    speak: ["Ich bin müde.", "Du hast ein Buch.", "Das Haus ist groß.", "Wir sind Freunde.", "Die Katze ist klein."],
    write: [
        ["Write: I am a student.", "Ich bin Student."],
        ["Write: She has a cat.", "Sie hat eine Katze."],
        ["Write: The house is big.", "Das Haus ist groß."],
    ],
    };