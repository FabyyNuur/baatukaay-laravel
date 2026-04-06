import { Link, usePage } from "@inertiajs/react";
import { type ReactNode } from "react";
import AppLayout from "@/layouts/AppLayout";
import { getCountingLessonById } from "@/data/games";

type CountingLessonPageProps = {
    lessonId: string;
};

function IconArrowLeft(props: { className?: string }) {
    return (
        <svg
            viewBox="0 0 24 24"
            className={props.className}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="m15 18-6-6 6-6" />
        </svg>
    );
}

function IconBookOpen(props: { className?: string }) {
    return (
        <svg
            viewBox="0 0 24 24"
            className={props.className}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M2 6a2 2 0 0 1 2-2h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H4a2 2 0 0 1-2-2z" />
            <path d="M22 6a2 2 0 0 0-2-2h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7a2 2 0 0 0 2-2z" />
        </svg>
    );
}

function IconPlay(props: { className?: string }) {
    return (
        <svg
            viewBox="0 0 24 24"
            className={props.className}
            fill="currentColor"
        >
            <path d="M8 5v14l11-7z" />
        </svg>
    );
}

function sanitizeText(value: string) {
    return value.replace(/\*/g, "");
}

function LessonSection({
    title,
    children,
}: {
    title: string;
    children: ReactNode;
}) {
    return (
        <section className="bg-white rounded-4xl border border-[#EFE8E2] shadow-sm p-6 md:p-8">
            <h2 className="text-xl font-black text-[#4A4040] mb-4">{title}</h2>
            {children}
        </section>
    );
}

export default function CountingLesson() {
    const { lessonId } = usePage<CountingLessonPageProps>().props;
    const lesson = getCountingLessonById(Number(lessonId));

    return (
        <AppLayout title={lesson ? lesson.cours : "Détail de leçon"}>
            {!lesson ? (
                <div className="max-w-3xl mx-auto bg-white rounded-4xl border border-[#EFE8E2] shadow-sm p-8 text-center">
                    <h1 className="text-3xl font-black text-[#4A4040] mb-4">
                        Leçon introuvable
                    </h1>
                    <p className="text-[#8A7B7B] mb-6">
                        La leçon demandée n'existe pas.
                    </p>
                    <Link
                        href="/games/counting"
                        className="inline-flex items-center gap-2 rounded-full bg-[#4A4040] px-6 py-3 font-bold text-white hover:bg-[#2A2020] transition-colors"
                    >
                        <IconArrowLeft className="w-4 h-4" />
                        Retour au menu
                    </Link>
                </div>
            ) : (
                <div className="max-w-5xl mx-auto pb-8">
                    <div className="flex flex-col lg:flex-row lg:items-center gap-6 mb-8">
                        <div className="flex items-center gap-4">
                            <Link
                                href="/games/counting"
                                className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center hover:bg-[#EFE8E2] transition-colors shrink-0 text-[#4A4040] border border-[#E7DED6]"
                            >
                                <IconArrowLeft className="w-6 h-6" />
                            </Link>
                            <div>
                                <p className="text-sm uppercase tracking-[0.28em] text-[#8A7B7B] font-semibold mb-1">
                                    Leçon {lesson.id}
                                </p>
                                <h1 className="font-black text-[#4A4040] text-3xl md:text-4xl leading-tight">
                                    {lesson.cours}
                                </h1>
                            </div>
                        </div>

                        <div className="lg:ml-auto flex flex-wrap gap-3">
                            <Link
                                href="/games/counting/play"
                                className="bg-[#4A4040] hover:bg-[#2A2020] text-white font-bold py-3 px-6 rounded-full shadow-md transition-transform hover:scale-[1.02] flex items-center gap-2"
                            >
                                <IconPlay className="w-4.5 h-4.5" />
                                <span>Lancer le jeu</span>
                            </Link>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.9fr] gap-6">
                        <div className="flex flex-col gap-6">
                            <LessonSection title="Comprendre la règle">
                                <p className="text-[#7A6E6E] leading-relaxed text-base md:text-lg">
                                    {sanitizeText(lesson.bind)}
                                </p>
                            </LessonSection>

                            <LessonSection title="Exemples">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {lesson.exemples.map((example) => (
                                        <div
                                            key={example}
                                            className="rounded-2xl border border-[#EFE8E2] bg-[#FBF9F8] px-4 py-3 text-[#4A4040]"
                                        >
                                            {sanitizeText(example)}
                                        </div>
                                    ))}
                                </div>
                            </LessonSection>
                        </div>

                        <div className="flex flex-col gap-6">
                            <LessonSection title="Nombres à retenir">
                                <div className="flex flex-wrap gap-3">
                                    {lesson.numbers.map((number) => (
                                        <span
                                            key={number}
                                            className="inline-flex items-center rounded-full bg-[#EFE8E2] px-4 py-2 text-sm font-bold text-[#4A4040]"
                                        >
                                            {number}
                                        </span>
                                    ))}
                                </div>
                            </LessonSection>

                            <LessonSection title="Support audio">
                                {lesson.audio ? (
                                    <audio controls className="w-full">
                                        <source src={lesson.audio} />
                                        Votre navigateur ne supporte pas
                                        l'audio.
                                    </audio>
                                ) : (
                                    <div className="flex items-start gap-3 rounded-2xl border border-dashed border-[#D7C1A3] bg-[#FBF9F8] p-4 text-[#7A6E6E]">
                                        <IconBookOpen className="w-5 h-5 mt-0.5 shrink-0 text-[#8C5D5D]" />
                                        <p>
                                            Le support audio sera ajouté plus
                                            tard pour cette leçon.
                                        </p>
                                    </div>
                                )}
                            </LessonSection>
                        </div>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
