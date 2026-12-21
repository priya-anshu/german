    import LessonList from "@/components/LessonList";
    import { LEVELS } from "@/data/levels";

    export default function LessonsPage() {
    return (
        <div className="space-y-8">
        <div>
            <h1 className="text-2xl font-extrabold">Lessons</h1>
            <p className="mt-1 text-sm text-stone-500">
            Finish Learn, Read, Speak and Write in a lesson to unlock the next
            one. Pass the Mastery Check to unlock the next level.
            </p>
        </div>
        {LEVELS.filter((l) => l.lessons.length > 0).map((l) => (
            <section key={l.code}>
            <h2 className="mb-3 text-lg font-extrabold">
                {l.code} · {l.name}
            </h2>
            <LessonList level={l} />
            </section>
        ))}
        </div>
    );
    }