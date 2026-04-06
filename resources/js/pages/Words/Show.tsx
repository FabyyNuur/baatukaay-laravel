import { Link, router, usePage } from "@inertiajs/react";
import AppLayout from "@/layouts/AppLayout";
import { type Word, type PageProps } from "@/types";

interface Props {
    word: Word;
}

export default function Show({ word }: Props) {
    const { auth } = usePage<PageProps>().props;

    const w = ((word as unknown as { data?: unknown })?.data ??
        word) as unknown as Record<string, unknown>;

    const wolof = String(w.wolof ?? "");
    const wordId =
        typeof w.id === "number"
            ? w.id
            : Number.isFinite(Number(w.id))
              ? Number(w.id)
              : 0;
    const examples = Array.isArray(w.examples)
        ? (w.examples as Word["examples"])
        : [];

    const french = String(
        (w.francais as string | undefined) ||
            (w.french as string | undefined) ||
            "",
    ).trim();
    const english = String(
        (w.anglais as string | undefined) ||
            (w.english as string | undefined) ||
            "",
    ).trim();

    const goBack = () => {
        if (typeof window !== "undefined" && window.history.length > 1) {
            window.history.back();
            return;
        }
        router.visit("/words");
    };

    const shareWord = async () => {
        if (typeof window === "undefined") return;
        const url = window.location.href;
        if (navigator.share) {
            await navigator.share({ title: wolof, url });
            return;
        }
        await navigator.clipboard.writeText(url);
    };

    return (
        <AppLayout title={wolof}>
            <div className="flex flex-col h-full max-w-5xl mx-auto pb-10">
                <div className="flex items-center justify-between mb-8">
                    <button
                        type="button"
                        onClick={goBack}
                        aria-label="Retour"
                        title="Retour"
                        className="w-12 h-12 bg-white rounded-full shadow-sm border border-[#E7DED6] flex items-center justify-center hover:bg-[#EFE8E2] transition-colors shrink-0 text-[#4A4040]"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="m15 18-6-6 6-6" />
                        </svg>
                    </button>

                    <div className="flex gap-2">
                        <button
                            type="button"
                            onClick={shareWord}
                            className="w-10 h-10 bg-white rounded-full shadow-sm border border-[#E7DED6] flex items-center justify-center text-[#8A7B7B] hover:text-[#4A4040] transition-colors"
                            aria-label="Partager"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                className="w-4.5 h-4.5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <circle cx="18" cy="5" r="3" />
                                <circle cx="6" cy="12" r="3" />
                                <circle cx="18" cy="19" r="3" />
                                <path d="m8.6 13.5 6.8 4" />
                                <path d="m15.4 6.5-6.8 4" />
                            </svg>
                        </button>
                        <button
                            type="button"
                            className="w-10 h-10 bg-white rounded-full shadow-sm border border-[#E7DED6] flex items-center justify-center text-[#8A7B7B] hover:text-[#4A4040] transition-colors"
                            aria-label="Sauvegarder"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                className="w-4.5 h-4.5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                            </svg>
                        </button>
                        {auth.user && (
                            <Link
                                href={`/words/${wordId}/edit`}
                                className="w-10 h-10 bg-white rounded-full shadow-sm border border-[#E7DED6] flex items-center justify-center text-[#8A7B7B] hover:text-[#4A4040] transition-colors"
                                aria-label="Modifier"
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    className="w-4.5 h-4.5"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M12 20h9" />
                                    <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
                                </svg>
                            </Link>
                        )}
                    </div>
                </div>

                <div className="bg-white rounded-[40px] shadow-sm border border-[#EFE8E2]/50 overflow-hidden flex flex-col md:flex-row">
                    <div className="p-8 md:p-12 md:w-1/2 flex flex-col justify-center bg-[#FBF9F8] relative">
                        <div className="absolute top-0 right-0 w-48 h-48 bg-[#EFE8E2] rounded-full blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2"></div>

                        <div className="relative z-10">
                            <span className="bg-[#4A4040] text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-[0.2em] mb-6 inline-block">
                                Wolof
                            </span>
                            <div className="flex items-center gap-4 mb-2">
                                <h1 className="text-5xl md:text-6xl font-black text-[#4A4040] tracking-tight">
                                    {wolof}
                                </h1>
                                <button
                                    type="button"
                                    className="w-10 h-10 bg-[#EFE8E2] rounded-full flex items-center justify-center text-[#4A4040] hover:scale-110 transition-transform"
                                    aria-label="Prononcer"
                                >
                                    <svg
                                        viewBox="0 0 24 24"
                                        className="w-5 h-5"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                                        <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                                        <path d="M18.5 6a9 9 0 0 1 0 12" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="p-8 md:p-12 md:w-1/2 flex flex-col gap-8">
                        <div className="flex flex-col gap-4">
                            <h3 className="font-bold text-[#8A7B7B] uppercase text-xs tracking-[0.2em]">
                                Traductions
                            </h3>

                            <div className="bg-[#EFE8E2] rounded-2xl p-4 flex items-center gap-4">
                                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#4A4040] font-bold text-xs">
                                    FR
                                </div>
                                <span className="text-3xl font-bold text-[#4A4040] leading-none">
                                    {french || "-"}
                                </span>
                            </div>

                            <div className="bg-[#EFE8E2] rounded-2xl p-4 flex items-center gap-4">
                                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#4A4040] font-bold text-xs">
                                    EN
                                </div>
                                <span className="text-3xl font-bold text-[#4A4040] leading-none">
                                    {english || "-"}
                                </span>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-bold text-[#8A7B7B] uppercase text-xs tracking-[0.2em] mb-4">
                                Exemples en contexte
                            </h3>
                            {examples && examples.length > 0 ? (
                                <div className="space-y-4">
                                    {examples.map((example) => (
                                        <div
                                            key={example.id}
                                            className="pl-4 border-l-2 border-[#D7C1A3]"
                                        >
                                            <p className="text-lg text-[#4A4040] font-medium leading-relaxed">
                                                "{example.sentence_wolof}"
                                            </p>
                                            <p className="text-sm text-[#8A7B7B] mt-1">
                                                FR: {example.sentence_french}
                                            </p>
                                            <p className="text-sm text-[#8A7B7B]">
                                                EN: {example.sentence_english}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-[#8A7B7B] italic text-2xl leading-relaxed">
                                    Aucun exemple disponible pour ce mot.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
