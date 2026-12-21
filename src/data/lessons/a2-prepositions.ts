    import type { Lesson } from "../types";

    export const prepositions: Lesson = {
    id: "a2-prepositions",
    learn: [
        {
        title: "Two-way prepositions",
        color: "red",
        intro: "Wo? (where, no movement) takes the dative. Wohin? (where to, movement) takes the accusative.",
        blocks: [
            {
            kind: "cards",
            cols: 3,
            items: [
                ["in", "in, into"], ["an", "at, on (vertical)"], ["auf", "on top of"],
                ["unter", "under"], ["über", "over, above"], ["vor", "in front of"],
                ["hinter", "behind"], ["neben", "next to"], ["zwischen", "between"],
            ],
            },
            {
            kind: "rows",
            speak: true,
            items: [
                ["Ich bin in der Schule.", "Wo? Dative: I am at school."],
                ["Ich gehe in die Schule.", "Wohin? Accusative: I go to school."],
                ["Das Buch liegt auf dem Tisch.", "Wo? The book lies on the table."],
                ["Ich lege das Buch auf den Tisch.", "Wohin? I put the book on the table."],
            ],
            },
            { kind: "tip", text: "Ask the question first: Wo? means dative, Wohin? means accusative." },
        ],
        },
        {
        title: "Asking for and giving directions",
        color: "sky",
        blocks: [
            {
            kind: "rows",
            speak: true,
            items: [
                ["Wo ist der Bahnhof?", "Where is the train station?"],
                ["Gehen Sie geradeaus.", "Go straight ahead."],
                ["Biegen Sie links ab.", "Turn left."],
                ["Biegen Sie rechts ab.", "Turn right."],
                ["Es ist neben der Bank.", "It is next to the bank."],
                ["Es ist gegenüber vom Park.", "It is opposite the park."],
            ],
            },
            { kind: "tip", text: "Formal directions use Sie: Gehen Sie ... With friends: Geh ..." },
        ],
        },
        {
        title: "Places in town",
        color: "emerald",
        blocks: [
            {
            kind: "cards",
            cols: 2,
            items: [
                ["die Bank", "bank"], ["die Apotheke", "pharmacy"], ["der Park", "park"],
                ["die Post", "post office"], ["das Café", "cafe"], ["das Rathaus", "town hall"],
                ["die Haltestelle", "bus stop"], ["der Flughafen", "airport"],
            ],
            },
        ],
        },
        {
        title: "Going somewhere",
        color: "violet",
        blocks: [
            {
            kind: "rows",
            speak: true,
            items: [
                ["Ich gehe zum Arzt.", "I go to the doctor."],
                ["Ich gehe zur Apotheke.", "I go to the pharmacy."],
                ["Ich fahre nach Berlin.", "I travel to Berlin."],
                ["Ich gehe nach Hause.", "I go home."],
                ["Ich bin zu Hause.", "I am at home."],
            ],
            },
            { kind: "tip", text: "Cities and countries use nach. People and places use zu (zum, zur). Going home is nach Hause, being home is zu Hause." },
        ],
        },
    ],
    words: [
        ["geradeaus", "straight ahead"], ["links", "left"], ["rechts", "right"],
        ["gegenüber", "opposite"], ["die Kreuzung", "crossing"], ["die Ampel", "traffic light"],
        ["die Straße", "street"], ["weit", "far"],
    ],
    read: [
        ["Entschuldigung, wie komme ich zum Bahnhof?", "Excuse me, how do I get to the train station?"],
        ["Gehen Sie geradeaus und dann links.", "Go straight ahead and then left."],
        ["Die Bank ist neben der Post.", "The bank is next to the post office."],
        ["Ich gehe heute zur Apotheke.", "Today I'm going to the pharmacy."],
        ["Das Café ist gegenüber vom Park.", "The cafe is opposite the park."],
    ],
    speak: ["Wie komme ich zum Bahnhof?", "Gehen Sie geradeaus.", "Biegen Sie links ab.", "Ich gehe zur Apotheke."],
    write: [
        ["Write: Turn right.", "Biegen Sie rechts ab."],
        ["Write: I go to the doctor.", "Ich gehe zum Arzt."],
        ["Write: The book is on the table.", "Das Buch liegt auf dem Tisch."],
    ],
    };