    import LessonList from "@/components/LessonList";

    export default function LessonsPage() {
    return (
        <div>
        <h1 className="text-2xl font-extrabold">A1 Lessons</h1>
        <p className="mb-5 mt-1 text-sm text-stone-500">
            Finish Learn, Read, Speak and Write in a lesson to unlock the next one.
        </p>
        <LessonList />
        </div>
    );
    }