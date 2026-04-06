import { Link } from "@inertiajs/react";
import { useMemo, useState } from "react";
import AppLayout from "@/layouts/AppLayout";
import type { RandomImageWord } from "@/data/games";

interface Props {
    wordsData: RandomImageWord[];
}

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

function IconCheckCircle(props: { className?: string }) {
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
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <path d="m22 4-10 10-3-3" />
        </svg>
    );
}

function IconXCircle(props: { className?: string }) {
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
            <circle cx="12" cy="12" r="10" />
            <path d="m15 9-6 6" />
            <path d="m9 9 6 6" />
        </svg>
    );
}

function shuffle<T>(items: T[]): T[] {
    const array = [...items];
    for (let i = array.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function sanitizeVariants(values: unknown): string[] {
    if (!Array.isArray(values)) return [];
    return values
        .filter((v): v is string => typeof v === "string")
        .map((v) => v.trim())
        .filter(Boolean)
        .slice(0, 3);
}

export default function RandomImage({ wordsData }: Props) {
    const questions = useMemo(() => {
        const available = wordsData
            .filter((w) => Boolean(w.image) && Boolean(w.wolof))
            .slice();
        return shuffle(available).slice(0, Math.min(20, available.length));
    }, [wordsData]);

    const optionsByQuestion = useMemo(
        () =>
            questions.map((q) => {
                const variants = sanitizeVariants(q.variants);
                const options = Array.from(new Set([q.wolof, ...variants]));
                return shuffle(options);
            }),
        [questions],
    );

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [selected, setSelected] = useState<string | null>(null);
    const [gameOver, setGameOver] = useState(false);

    const question = questions[currentQuestion];
    const options = optionsByQuestion[currentQuestion] ?? [];
    const showResult = selected !== null;

    const handleSelect = (option: string) => {
        if (!question) return;
        if (showResult) return;

        setSelected(option);
        const isCorrect = option === question.wolof;

        if (isCorrect) {
            setScore((s) => s + 1);
        }

        window.setTimeout(() => {
            if (currentQuestion < questions.length - 1) {
                setCurrentQuestion((c) => c + 1);
                setSelected(null);
            } else {
                setGameOver(true);
            }
        }, 1500);
    };

    const restart = () => {
        setCurrentQuestion(0);
        setScore(0);
        setSelected(null);
        setGameOver(false);
    };

    return (
        <AppLayout title="Image aléatoire">
            <div className="flex flex-col h-full max-w-4xl mx-auto pb-10">
                {gameOver ? (
                    <div className="flex flex-col items-center justify-center h-full max-w-2xl mx-auto text-center gap-6">
                        <div className="w-32 h-32 bg-[#EFE8E2] rounded-full flex items-center justify-center mb-4 border border-[#E7DED6] shadow-sm">
                            <span className="text-6xl" aria-hidden="true">
                                🏆
                            </span>
                        </div>
                        <h2 className="text-4xl font-bold text-[#4A4040]">
                            Jeu terminé !
                        </h2>
                        <p className="text-xl text-[#8A7B7B]">
                            Votre score :{" "}
                            <span className="font-bold text-[#4A4040]">
                                {score}
                            </span>{" "}
                            / {questions.length}
                        </p>
                        <div className="flex gap-4 mt-8 flex-col sm:flex-row">
                            <Link
                                href="/games"
                                className="px-8 py-4 bg-[#EFE8E2] text-[#4A4040] rounded-full font-bold hover:bg-[#D7C1A3] transition-colors"
                            >
                                Retour aux jeux
                            </Link>
                            <button
                                onClick={restart}
                                className="px-8 py-4 bg-[#4A4040] text-white rounded-full font-bold hover:bg-[#2A2020] transition-colors shadow-md"
                            >
                                Rejouer
                            </button>
                        </div>
                    </div>
                ) : (
                    <>
                        <div className="flex items-center gap-4 mb-8">
                            <Link
                                href="/games"
                                className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center hover:bg-[#EFE8E2] transition-colors shrink-0 text-[#4A4040] border border-[#E7DED6]"
                            >
                                <IconArrowLeft className="w-6 h-6" />
                            </Link>
                            <div>
                                <h1 className="font-bold text-[#4A4040] text-2xl">
                                    Trouver l'image
                                </h1>
                                <p className="text-[#8A7B7B]">
                                    Question {currentQuestion + 1} sur{" "}
                                    {questions.length} • Score : {score}
                                </p>
                            </div>

                            <div className="ml-auto flex gap-2">
                                {questions.map((q, idx) => (
                                    <div
                                        // eslint-disable-next-line react/no-array-index-key
                                        key={q.id ?? idx}
                                        className={`w-10 h-3 rounded-full ${
                                            idx < currentQuestion
                                                ? "bg-[#4A4040]"
                                                : idx === currentQuestion
                                                  ? "bg-[#CFA67A]"
                                                  : "bg-[#EFE8E2]"
                                        }`}
                                    />
                                ))}
                            </div>
                        </div>

                        {!question ? (
                            <div className="bg-white rounded-4xl border border-[#EFE8E2] shadow-sm p-8 text-center text-[#8A7B7B]">
                                Aucune image disponible.
                            </div>
                        ) : (
                            <div className="flex flex-col lg:flex-row gap-12 items-center lg:items-stretch flex-1">
                                <div className="w-full lg:w-1/2 bg-white rounded-[40px] shadow-sm p-8 flex items-center justify-center min-h-100 border border-[#EFE8E2]/50">
                                    {question.image ? (
                                        <img
                                            src={`/storage/${question.image}`}
                                            alt="Question"
                                            className="max-w-full max-h-87.5 object-contain drop-shadow-xl"
                                        />
                                    ) : (
                                        <p className="text-[#8A7B7B] italic">
                                            Image indisponible
                                        </p>
                                    )}
                                </div>

                                <div className="w-full lg:w-1/2 flex flex-col justify-center gap-4">
                                    <h2 className="text-2xl font-bold text-[#4A4040] mb-2 text-center lg:text-left">
                                        Quel est ce mot en Wolof ?
                                    </h2>
                                    <p className="text-sm text-[#8A7B7B] mb-6 text-center lg:text-left">
                                        L'orthographe exacte est vérifiée
                                        (accents compris).
                                    </p>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                                        {options.map((option) => {
                                            const isSelected =
                                                selected === option;
                                            const isCorrect =
                                                option === question.wolof;

                                            let btnClass =
                                                "bg-white hover:bg-[#EFE8E2] text-[#4A4040] border-[#EFE8E2]";

                                            if (showResult) {
                                                if (isCorrect) {
                                                    btnClass =
                                                        "bg-[#E2F0E9] text-[#2E5C40] border-[#A8D3BC] scale-[1.02] shadow-md";
                                                } else if (isSelected) {
                                                    btnClass =
                                                        "bg-[#FCE8E8] text-[#8C2A2A] border-[#F2B6B6] scale-[0.98]";
                                                } else {
                                                    btnClass =
                                                        "bg-white opacity-50 text-[#8A7B7B] border-[#EFE8E2]";
                                                }
                                            }

                                            return (
                                                <button
                                                    key={option}
                                                    disabled={showResult}
                                                    onClick={() =>
                                                        handleSelect(option)
                                                    }
                                                    className={`py-5 px-8 rounded-2xl font-bold text-xl transition-all duration-300 border-2 shadow-sm flex items-center justify-between ${btnClass}`}
                                                >
                                                    <span>{option}</span>
                                                    {showResult &&
                                                        isCorrect && (
                                                            <IconCheckCircle className="w-6 h-6 text-[#2E5C40]" />
                                                        )}
                                                    {showResult &&
                                                        isSelected &&
                                                        !isCorrect && (
                                                            <IconXCircle className="w-6 h-6 text-[#8C2A2A]" />
                                                        )}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
        </AppLayout>
    );
}
