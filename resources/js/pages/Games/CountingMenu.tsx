import { Link } from "@inertiajs/react";
import AppLayout from "@/layouts/AppLayout";
import { countingLessons } from "@/data/games";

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

function IconFileText(props: { className?: string }) {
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
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <path d="M14 2v6h6" />
            <path d="M16 13H8" />
            <path d="M16 17H8" />
            <path d="M10 9H8" />
        </svg>
    );
}

export default function CountingMenu() {
    return (
        <AppLayout title="Les nombres">
            <div className="flex flex-col h-full max-w-4xl mx-auto pb-10">
                <div className="flex items-center justify-between mb-8 gap-6">
                    <div className="flex items-center gap-4">
                        <Link
                            href="/games"
                            className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center hover:bg-[#EFE8E2] transition-colors shrink-0 text-[#4A4040] border border-[#E7DED6]"
                        >
                            <IconArrowLeft className="w-6 h-6" />
                        </Link>
                        <div>
                            <h1 className="font-bold text-[#4A4040] text-2xl">
                                Les Nombres
                            </h1>
                            <p className="text-[#8A7B7B]">
                                Apprenez les règles de numération en Wolof
                            </p>
                        </div>
                    </div>

                    <Link
                        href="/games/counting/play"
                        className="bg-[#4A4040] hover:bg-[#2A2020] text-white font-bold py-3 px-6 rounded-full shadow-md transition-transform hover:scale-[1.02] flex items-center gap-2 shrink-0"
                    >
                        <IconPlay className="w-4.5 h-4.5" />
                        <span>Lancer le jeu</span>
                    </Link>
                </div>

                <div className="flex flex-col md:flex-row gap-8">
                    <div className="w-full md:w-1/3 flex flex-col gap-6">
                        <div className="w-full bg-[#EFE8E2] rounded-[40px] p-8 flex flex-col items-center justify-center text-center relative overflow-hidden group border border-[#E7DED6] shadow-sm">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/40 rounded-full blur-2xl translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-700" />

                            <div className="flex gap-2 relative h-32 w-32 mb-6 items-center justify-center">
                                <div className="absolute top-4 right-2 w-12 h-12 bg-[#8C5D5D] rounded-2xl flex items-center justify-center text-white font-black text-2xl rotate-12 shadow-md z-10 group-hover:rotate-24 transition-transform">
                                    2
                                </div>
                                <div className="absolute bottom-4 left-0 w-12 h-12 bg-[#4A4040] rounded-2xl flex items-center justify-center text-white font-black text-2xl -rotate-12 shadow-md z-20 group-hover:-rotate-24 transition-transform">
                                    1
                                </div>
                                <div className="absolute bottom-8 right-8 w-12 h-12 bg-[#D7C1A3] rounded-2xl flex items-center justify-center text-white font-black text-2xl rotate-6 shadow-md z-0 group-hover:rotate-0 transition-transform">
                                    3
                                </div>
                            </div>

                            <h2 className="text-[#4A4040] font-black text-2xl mb-2">
                                Règles de base
                            </h2>
                            <p className="text-[#8A7B7B] text-sm leading-relaxed">
                                Le Wolof utilise un système quinaire (base 5)
                                pour former les nombres de 6 à 9.
                            </p>
                        </div>
                    </div>

                    <div className="w-full md:w-2/3 flex flex-col gap-4">
                        <h3 className="font-bold text-[#4A4040] text-lg mb-2">
                            Leçons disponibles
                        </h3>

                        {countingLessons.map((lesson, idx) => (
                            <div
                                key={lesson.id}
                                className="bg-white hover:bg-[#FBF9F8] border border-[#EFE8E2] transition-colors rounded-2xl p-5 flex items-center gap-6 shadow-sm group"
                            >
                                <div className="w-12 h-12 rounded-full bg-[#EFE8E2] group-hover:bg-[#4A4040] group-hover:text-white flex items-center justify-center text-[#4A4040] font-bold text-lg transition-colors">
                                    {idx + 1}
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-bold text-[#4A4040] text-lg">
                                        {lesson.cours}
                                    </h4>
                                    <p className="text-[#8A7B7B] text-sm">
                                        {lesson.resume}
                                    </p>
                                </div>
                                <Link
                                    href={`/games/counting/${lesson.id}`}
                                    className="shrink-0 inline-flex items-center gap-2 rounded-full border border-[#EFE8E2] bg-[#FBF9F8] px-4 py-2 text-sm font-semibold text-[#4A4040] hover:border-[#D7C1A3] hover:bg-white transition-colors"
                                >
                                    <IconFileText className="w-5 h-5" />
                                    Détail
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
