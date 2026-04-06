import { Link } from "@inertiajs/react";
import { useMemo, useState } from "react";
import AppLayout from "@/layouts/AppLayout";

type GameWord = {
    id: number;
    wolof: string;
    image: string | null;
    variants?: unknown[];
};

interface Props {
    words: GameWord[];
    theme: string;
    themeName: string;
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

export default function OneImageOneWord({ words, themeName }: Props) {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [selected, setSelected] = useState<string | null>(null);
    const [gameOver, setGameOver] = useState(false);

    const question = words[currentQuestion];
    const showResult = selected !== null;

    const optionsByQuestion = useMemo(() => {
        const pool = words.map((w) => w.wolof).filter(Boolean);
        return words.map((w) => {
            const others = pool.filter((x) => x !== w.wolof);
            const distractors = shuffle(others).slice(0, 3);
            return shuffle([w.wolof, ...distractors]);
        });
    }, [words]);

    const options = optionsByQuestion[currentQuestion] ?? [];

    const handleSelect = (option: string) => {
        if (!question) return;
        setSelected(option);
        if (option === question.wolof) {
            setScore((s) => s + 1);
        }

        window.setTimeout(() => {
            if (currentQuestion < words.length - 1) {
                setCurrentQuestion((c) => c + 1);
                setSelected(null);
            } else {
                setGameOver(true);
            }
        }, 1500);
    };

    const progressSegments = useMemo(() => {
        const totalSegments = 10;
        if (words.length <= 1) return new Array(totalSegments).fill("current");

        const progress = currentQuestion / (words.length - 1);
        const currentSegment = Math.min(
            totalSegments - 1,
            Math.floor(progress * totalSegments),
        );

        return Array.from({ length: totalSegments }, (_, index) => {
            if (index < currentSegment) return "done";
            if (index === currentSegment) return "current";
            return "todo";
        });
    }, [currentQuestion, words.length]);

    if (!words.length) {
        return (
            <AppLayout title="Trouver l'image">
                <div className="max-w-2xl mx-auto text-center py-16 bg-white rounded-4xl border border-[#EFE8E2]/50">
                    <h1 className="text-3xl font-black text-[#4A4040] mb-3">
                        Aucun mot avec image
                    </h1>
                    <p className="text-[#8A7B7B] mb-8">
                        Revenez plus tard ou choisissez un autre thème.
                    </p>
                    <Link
                        href="/games"
                        className="inline-flex items-center justify-center bg-[#4A4040] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#2A2020] transition-colors"
                    >
                        Retour aux jeux
                    </Link>
                </div>
            </AppLayout>
        );
    }

    if (gameOver) {
        return (
            <AppLayout title="Résultat">
                <div className="flex flex-col items-center justify-center h-full max-w-2xl mx-auto text-center gap-6 pb-10">
                    <div className="w-32 h-32 bg-[#EFE8E2] rounded-full flex items-center justify-center mb-4">
                        <span className="text-6xl">🏆</span>
                    </div>
                    <h2 className="text-4xl font-bold text-[#4A4040]">
                        Jeu terminé !
                    </h2>
                    <p className="text-xl text-[#8A7B7B]">
                        Votre score :{" "}
                        <span className="font-bold text-[#4A4040]">
                            {score}
                        </span>{" "}
                        / {words.length}
                    </p>
                    <div className="flex gap-4 mt-8">
                        <Link
                            href="/games"
                            className="px-8 py-4 bg-[#EFE8E2] text-[#4A4040] rounded-full font-bold hover:bg-[#D7C1A3] transition-colors"
                        >
                            Retour aux jeux
                        </Link>
                        <button
                            type="button"
                            onClick={() => {
                                setGameOver(false);
                                setCurrentQuestion(0);
                                setScore(0);
                                setSelected(null);
                            }}
                            className="px-8 py-4 bg-[#4A4040] text-white rounded-full font-bold hover:bg-[#2A2020] transition-colors shadow-sm"
                        >
                            Rejouer
                        </button>
                    </div>
                </div>
            </AppLayout>
        );
    }

    const imageSrc = question?.image ? `/storage/${question.image}` : null;

    return (
        <AppLayout title="Trouver l'image">
            <div className="flex flex-col h-full max-w-5xl mx-auto pb-10">
                <div className="flex items-center gap-4 mb-8">
                    <Link
                        href="/games"
                        className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center hover:bg-[#EFE8E2] transition-colors shrink-0 text-[#4A4040] border border-[#E7DED6]"
                        aria-label="Retour"
                        title="Retour"
                    >
                        <IconArrowLeft className="w-6 h-6" />
                    </Link>

                    <div>
                        <h1 className="font-bold text-[#4A4040] text-2xl">
                            Trouver l'image
                        </h1>
                        <p className="text-[#8A7B7B]">
                            {themeName} • Question {currentQuestion + 1} sur{" "}
                            {words.length} • Score: {score}
                        </p>
                    </div>

                    <div className="ml-auto flex gap-2">
                        {progressSegments.map((state, index) => (
                            <div
                                key={index}
                                className={`w-10 h-3 rounded-full ${
                                    state === "done"
                                        ? "bg-[#4A4040]"
                                        : state === "current"
                                          ? "bg-[#CFA67A]"
                                          : "bg-[#EFE8E2]"
                                }`}
                            />
                        ))}
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-12 items-center lg:items-stretch flex-1">
                    <div className="w-full lg:w-1/2 bg-white rounded-[40px] shadow-sm p-8 flex items-center justify-center min-h-96 border border-[#EFE8E2]/50">
                        {imageSrc ? (
                            <img
                                src={imageSrc}
                                alt="Question"
                                className="max-w-full max-h-87.5 object-contain drop-shadow-xl"
                            />
                        ) : (
                            <p className="text-[#8A7B7B] italic">
                                Aucune image disponible.
                            </p>
                        )}
                    </div>

                    <div className="w-full lg:w-1/2 flex flex-col justify-center gap-4">
                        <h2 className="text-2xl font-bold text-[#4A4040] mb-6 text-center lg:text-left">
                            Quel est ce mot en Wolof ?
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                            {options.map((option) => {
                                const isSelected = selected === option;
                                const isCorrect = option === question.wolof;

                                let btnClass =
                                    "bg-white hover:bg-[#EFE8E2] text-[#4A4040] border-[#EFE8E2]";
                                let icon: "correct" | "wrong" | null = null;

                                if (showResult) {
                                    if (isCorrect) {
                                        btnClass =
                                            "bg-[#E2F0E9] text-[#2E5C40] border-[#A8D3BC] scale-[1.02] shadow-sm";
                                        icon = "correct";
                                    } else if (isSelected) {
                                        btnClass =
                                            "bg-[#FCE8E8] text-[#8C2A2A] border-[#F2B6B6] scale-[0.98]";
                                        icon = "wrong";
                                    } else {
                                        btnClass =
                                            "bg-white opacity-50 text-[#8A7B7B] border-[#EFE8E2]";
                                    }
                                }

                                return (
                                    <button
                                        key={option}
                                        type="button"
                                        disabled={showResult}
                                        onClick={() => handleSelect(option)}
                                        className={`py-5 px-8 rounded-2xl font-bold text-xl transition-all duration-300 border-2 shadow-sm flex items-center justify-between ${btnClass}`}
                                    >
                                        <span>{option}</span>
                                        {icon === "correct" && (
                                            <IconCheckCircle className="w-6 h-6 text-[#2E5C40]" />
                                        )}
                                        {icon === "wrong" && (
                                            <IconXCircle className="w-6 h-6 text-[#8C2A2A]" />
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
