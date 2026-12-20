    import type { Lesson } from "../types";

    export const greetings: Lesson = {
    id: "a1-greetings",
        learn: [
        {
        title: "Greetings by time of day",
        color: "amber",
        blocks: [
            {
            kind: "rows",
            speak: true,
            items: [
                ["Guten Morgen", "Until about 10 am"],
                ["Guten Tag", "During the day"],
                ["Guten Abend", "From about 6 pm"],
                ["Gute Nacht", "Before bed"],
            ],
            },
        ],
        },
        {
        title: "Casual or formal",
        color: "sky",
        blocks: [
            {
            kind: "rows",
            speak: true,
            items: [
                ["Hallo / Hi", "Casual, with friends"],
                ["Tschüss", "Casual goodbye"],
                ["Auf Wiedersehen", "Formal goodbye"],
            ],
            },
        ],
        },
        {
        title: "du or Sie",
        color: "rose",
        blocks: [
            {
            kind: "bullets",
            items: [
                "du: friends, family, children and peers",
                "Sie (capital S): strangers, shop staff and seniors at work",
            ],
            },
            { kind: "tip", text: "When you are not sure, use Sie." },
        ],
        },
        {
        title: "Introduce yourself",
        color: "emerald",
        blocks: [
            {
            kind: "rows",
            speak: true,
            items: [
                ["Ich heiße ...", "My name is ..."],
                ["Ich komme aus ...", "I come from ..."],
                ["Ich wohne in ...", "I live in ..."],
                ["Ich bin 25 Jahre alt.", "I am 25 years old."],
                ["Ich bin Student / Studentin.", "I am a student (m / f)."],
                ["Und du?", "And you?"],
            ],
            },
        ],
        },
    ],
    words: [
        ["Hallo", "Hello"], ["Guten Morgen", "Good morning"], ["Guten Tag", "Good day"],
        ["Guten Abend", "Good evening"], ["Tschüss", "Bye"], ["Auf Wiedersehen", "Goodbye (formal)"],
        ["Bitte", "Please / You're welcome"], ["Danke", "Thank you"], ["Entschuldigung", "Excuse me / Sorry"],
        ["Freut mich", "Nice to meet you"], ["Wie geht's?", "How are you?"], ["Mir geht's gut", "I'm fine"],
    ],
    read: [
        ["Hallo! Ich heiße Anna. Und du?", "Hello! My name is Anna. And you?"],
        ["Ich heiße Ravi. Freut mich!", "I'm Ravi. Nice to meet you!"],
        ["Woher kommst du, Ravi?", "Where are you from, Ravi?"],
        ["Ich komme aus Indien. Ich wohne in Berlin.", "I come from India. I live in Berlin."],
        ["Ich bin Student. Und du?", "I'm a student. And you?"],
        ["Ich bin Lehrerin. Tschüss, Ravi!", "I'm a teacher. Bye, Ravi!"],
    ],
    speak: ["Guten Morgen!", "Wie heißt du?", "Ich heiße Ravi.", "Ich komme aus Indien.", "Wie geht's? Mir geht's gut, danke."],
    write: [
        ["Write: My name is Ravi.", "Ich heiße Ravi."],
        ["Write: I come from India.", "Ich komme aus Indien."],
        ["Write: Nice to meet you.", "Freut mich."],
    ],
    };