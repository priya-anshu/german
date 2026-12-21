    import { notFound } from "next/navigation";
    import LessonView from "@/components/LessonView";
    import { LEVELS, findLesson } from "@/data/levels";
    import { getLesson } from "@/data/lessons";

    export function generateStaticParams() {
    return LEVELS.flatMap((l) => l.lessons.map((m) => ({ id: m.id })));
    }

    export default async function LessonPage({
    params,
    }: {
    params: Promise<{ id: string }>;
    }) {
    const { id } = await params;
    const found = findLesson(id);
    if (!found) notFound();
    return (
        <LessonView
        level={found.level}
        index={found.index}
        lesson={getLesson(id)}
        />
    );
    }