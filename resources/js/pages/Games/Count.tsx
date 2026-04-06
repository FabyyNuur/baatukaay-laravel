import { Link } from "@inertiajs/react";
import { useEffect, useMemo, useState } from "react";
import AppLayout from "@/layouts/AppLayout";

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

async function fetchNumberWords(number: number): Promise<string> {
    const res = await fetch(
        `/games/api/number-to-words?number=${encodeURIComponent(number)}`,
    );
    const data = (await res.json()) as { words?: string; error?: string };
    if (!res.ok) {
        throw new Error(data.error ?? "Erreur");
    }
    if (!data.words) {
        throw new Error("Aucun résultat");
    }
    return data.words;
}

function randomInt(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

const TOTAL_QUESTIONS = 20;
const MIN_NUMBER = 0;
const MAX_NUMBER = 99;

type Question = {
    number: number;
    correct: string;
    options: string[];
};

export default function Count() {
    const [questionIndex, setQuestionIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [attempts, setAttempts] = useState(0);
    const [selected, setSelected] = useState<string | null>(null);
    const [question, setQuestion] = useState<Question | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [gameOver, setGameOver] = useState(false);

    const showResult = selected !== null;

    const loadQuestion = async () => {
        setLoading(true);
        setError(null);
        setSelected(null);
        try {
            const number = randomInt(MIN_NUMBER, MAX_NUMBER);
            const correct = await fetchNumberWords(number);

            const optionSet = new Set<string>([correct]);
            const usedNumbers = new Set<number>([number]);

            // Start with 3 distractors in parallel
            const distractorNumbers: number[] = [];
            while (distractorNumbers.length < 3) {
                const candidate = randomInt(MIN_NUMBER, MAX_NUMBER);
                if (usedNumbers.has(candidate)) continue;
                usedNumbers.add(candidate);
                distractorNumbers.push(candidate);
            }

            const distractorWords = await Promise.all(
                distractorNumbers.map(fetchNumberWords),
            );
            distractorWords.forEach((w) => optionSet.add(w));

            // Fill remaining slots if duplicates occurred
            let safety = 0;
            while (optionSet.size < 4 && safety < 12) {
                safety += 1;
                const candidate = randomInt(MIN_NUMBER, MAX_NUMBER);
                if (usedNumbers.has(candidate)) continue;
                usedNumbers.add(candidate);
                try {
                    const w = await fetchNumberWords(candidate);
                    optionSet.add(w);
                } catch {
                    // ignore and keep trying
                }
            }

            const options = shuffle(Array.from(optionSet)).slice(0, 4);
            setQuestion({ number, correct, options });
        } catch (e) {
            setError(e instanceof Error ? e.message : "Erreur");
            setQuestion(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (gameOver) return;
        void loadQuestion();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [questionIndex, gameOver]);

    const currentNumberToShow = useMemo(() => {
        if (!question) return "—";
        return String(question.number);
    }, [question]);

    const handleSelect = (option: string) => {
        if (!question) return;
        if (showResult) return;

        setSelected(option);
        setAttempts((a) => a + 1);
        if (option === question.correct) {
            setScore((s) => s + 1);
        }

        window.setTimeout(() => {
            if (questionIndex + 1 < TOTAL_QUESTIONS) {
                setQuestionIndex((q) => q + 1);
            } else {
                setGameOver(true);
            }
        }, 1500);
    };

    const restart = () => {
        setScore(0);
        setAttempts(0);
        setQuestionIndex(0);
        setGameOver(false);
        setSelected(null);
        setError(null);
        setQuestion(null);
    };

    return (
        <AppLayout title="Compter en Wolof">
            <div className="flex flex-col h-full max-w-4xl mx-auto pb-10">
                <div className="flex items-center gap-4 mb-8">
                    <Link
                        href="/games/counting"
                        className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center hover:bg-[#EFE8E2] transition-colors shrink-0 text-[#4A4040] border border-[#E7DED6]"
                    >
                        <IconArrowLeft className="w-6 h-6" />
                    </Link>
                    <div>
                        <h1 className="font-bold text-[#4A4040] text-2xl">
                            Compter en Wolof
                        </h1>
                        <p className="text-[#8A7B7B]">
                            Trouvez le mot correspondant au nombre
                        </p>
                    </div>

                    <div className="ml-auto flex items-center gap-4 bg-white px-6 py-2 rounded-full shadow-sm border border-[#EFE8E2]">
                        <div className="flex flex-col items-center">
                            <span className="text-xs text-[#8A7B7B] font-semibold uppercase">
                                Score
                            </span>
                            <span className="font-black text-[#4A4040] text-lg leading-none">
                                {score}
                            </span>
                        </div>
                        <div className="w-px h-8 bg-[#EFE8E2]" />
                        <div className="flex flex-col items-center">
                            <span className="text-xs text-[#8A7B7B] font-semibold uppercase">
                                Essais
                            </span>
                            <span className="font-black text-[#4A4040] text-lg leading-none">
                                {attempts}
                            </span>
                        </div>
                    </div>
                </div>

                {gameOver ? (
                    <div className="bg-white rounded-4xl border border-[#EFE8E2] shadow-sm p-10 text-center">
                        <h2 className="text-3xl font-black text-[#4A4040] mb-2">
                            Terminé !
                        </h2>
                        <p className="text-[#8A7B7B] mb-8">
                            Score :{" "}
                            <span className="font-bold text-[#4A4040]">
                                {score}
                            </span>{" "}
                            sur{" "}
                            <span className="font-bold text-[#4A4040]">
                                {TOTAL_QUESTIONS}
                            </span>
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                            <button
                                onClick={restart}
                                className="px-8 py-4 bg-[#4A4040] text-white rounded-full font-bold hover:bg-[#2A2020] transition-colors"
                            >
                                Rejouer
                            </button>
                            <Link
                                href="/games/counting"
                                className="px-8 py-4 bg-[#EFE8E2] text-[#4A4040] rounded-full font-bold hover:bg-[#D7C1A3] transition-colors"
                            >
                                Retour
                            </Link>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col lg:flex-row gap-12 items-center lg:items-stretch flex-1">
                        <div className="w-full lg:w-1/2 bg-[#8C5D5D] rounded-[40px] shadow-sm p-8 flex items-center justify-center min-h-[400px] relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
                            <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full blur-2xl -translate-x-1/4 translate-y-1/4" />

                            <h2 className="text-[180px] font-black text-white relative z-10 drop-shadow-2xl leading-none">
                                {currentNumberToShow}
                            </h2>
                        </div>

                        <div className="w-full lg:w-1/2 flex flex-col justify-center gap-4">
                            <h3 className="text-2xl font-bold text-[#4A4040] mb-6 text-center lg:text-left">
                                Comment dit-on ce nombre ?
                            </h3>

                            {error ? (
                                <div className="bg-white rounded-4xl border border-[#EFE8E2] p-6">
                                    <p className="text-[#8A7B7B] mb-4">
                                        {error}
                                    </p>
                                    <button
                                        onClick={loadQuestion}
                                        className="px-6 py-3 bg-[#4A4040] text-white rounded-full font-bold hover:bg-[#2A2020] transition-colors"
                                    >
                                        Réessayer
                                    </button>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                                    {(question?.options ?? []).map((option) => {
                                        const isSelected = selected === option;
                                        const isCorrect =
                                            option === question?.correct;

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
                                                disabled={loading || showResult}
                                                onClick={() =>
                                                    handleSelect(option)
                                                }
                                                className={`py-5 px-8 rounded-2xl font-bold text-xl transition-all duration-300 border-2 shadow-sm flex items-center justify-between ${btnClass}`}
                                            >
                                                <span>{option}</span>
                                                {showResult && isCorrect && (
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

                                    {(loading || !question) && (
                                        <div className="col-span-full text-center text-[#8A7B7B] py-4">
                                            Chargement...
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
