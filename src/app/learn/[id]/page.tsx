    import { Suspense } from "react";
    import { notFound } from "next/navigation";
    import LessonView from "@/components/LessonView";
    import { A1_LESSONS } from "@/data/levels";
    import { getLesson } from "@/data/lessons";

    export function generateStaticParams() {
    return A1_LESSONS.map((lesson) => ({
        id: lesson.id,
    }));
    }

    async function LessonContent({
    params,
    }: {
    params: Promise<{ id: string }>;
    }) {
    const { id } = await params;
    const index = A1_LESSONS.findIndex((l) => l.id === id);

    if (index < 0) {
        notFound();
    }

    return <LessonView index={index} lesson={getLesson(id)} />;
    }

    function LessonSkeleton() {
    return (
        <div className="p-6 animate-pulse">
        <div className="h-8 w-1/3 bg-gray-200 rounded mb-4" />
        <div className="h-4 w-full bg-gray-200 rounded mb-2" />
        <div className="h-4 w-5/6 bg-gray-200 rounded" />
        </div>
    );
    }

    export default function LessonPage({
    params,
    }: {
    params: Promise<{ id: string }>;
    }) {
    return (
        <Suspense fallback={<LessonSkeleton />}>
        <LessonContent params={params} />
        </Suspense>
    );
    }