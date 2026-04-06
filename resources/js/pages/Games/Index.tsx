import { Link } from "@inertiajs/react";
import AppLayout from "@/layouts/AppLayout";
import { gameCards } from "@/data/games";

function Star({ filled }: { filled: boolean }) {
    return (
        <svg
            viewBox="0 0 24 24"
            className="w-4 h-4"
            fill={filled ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.77 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z" />
        </svg>
    );
}

export default function Index() {
    return (
        <AppLayout title="Jeux éducatifs">
            <div className="flex flex-col gap-8 h-full pb-8">
                <div className="bg-[#8C5D5D] rounded-4xl p-8 relative overflow-hidden flex flex-col justify-end min-h-50 text-white">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full blur-2xl -translate-x-1/4 translate-y-1/4" />

                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
                                <svg
                                    viewBox="0 0 24 24"
                                    className="w-6 h-6 text-[#D7C1A3]"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M8 21h8" />
                                    <path d="M12 17v4" />
                                    <path d="M7 4h10" />
                                    <path d="M17 4v6a5 5 0 0 1-10 0V4" />
                                    <path d="M18 6h2v2a4 4 0 0 1-4 4" />
                                    <path d="M6 6H4v2a4 4 0 0 0 4 4" />
                                </svg>
                            </div>
                            <span className="font-semibold text-white/80 uppercase tracking-widest text-sm">
                                Po Yi
                            </span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-2">
                            Jeux éducatifs
                        </h1>
                        <p className="text-lg text-white/80 max-w-xl">
                            Apprenez le Wolof en vous amusant. Choisissez un
                            mini-jeu pour tester votre vocabulaire et votre
                            compréhension.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {gameCards.map((card) => (
                        <Link
                            key={card.href}
                            href={card.href}
                            className="bg-[#EFE8E2] rounded-4xl p-6 flex flex-col group hover:bg-white transition-colors border border-transparent hover:border-[#EFE8E2] shadow-sm hover:shadow-md cursor-pointer"
                        >
                            <div className="bg-white group-hover:bg-[#EFE8E2] w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-colors">
                                {card.icon === "image-word" && (
                                    <svg
                                        viewBox="0 0 24 24"
                                        className="w-8 h-8 text-[#4A4040]"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <rect
                                            x="3"
                                            y="3"
                                            width="18"
                                            height="18"
                                            rx="2"
                                        />
                                        <circle cx="9" cy="9" r="2" />
                                        <path d="m21 15-5-5-5 6-3-3-5 6" />
                                    </svg>
                                )}

                                {card.icon === "counting" && (
                                    <svg
                                        viewBox="0 0 24 24"
                                        className="w-8 h-8 text-[#4A4040]"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <rect
                                            x="7"
                                            y="2"
                                            width="10"
                                            height="20"
                                            rx="2"
                                        />
                                        <path d="M11 6h2" />
                                        <path d="M11 10h2" />
                                        <path d="M11 14h2" />
                                        <path d="M10 18h4" />
                                    </svg>
                                )}

                                {card.icon === "random-image" && (
                                    <svg
                                        viewBox="0 0 24 24"
                                        className="w-8 h-8 text-[#4A4040]"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M16 3h5v5" />
                                        <path d="M4 20v-5h5" />
                                        <path d="M21 3l-7 7" />
                                        <path d="M3 21l7-7" />
                                        <path d="M8 7H3V2" />
                                        <path d="M3 2l7 7" />
                                        <path d="M21 22h-5v-5" />
                                        <path d="M14 14l7 7" />
                                    </svg>
                                )}
                            </div>
                            <h3 className="text-2xl font-bold text-[#4A4040] mb-2">
                                {card.title}
                            </h3>
                            <p className="text-[#8A7B7B] mb-8 flex-1">
                                {card.description}
                            </p>

                            <div className="flex items-center justify-between mt-auto">
                                <div className="flex gap-1">
                                    <span className="text-[#CFA67A]">
                                        <Star filled={card.rating >= 1} />
                                    </span>
                                    <span className="text-[#CFA67A]">
                                        <Star filled={card.rating >= 2} />
                                    </span>
                                    <span className="text-[#CFA67A]">
                                        <Star filled={card.rating >= 3} />
                                    </span>
                                </div>
                                <div className="bg-[#4A4040] text-white w-10 h-10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-md">
                                    <svg
                                        viewBox="0 0 24 24"
                                        className="w-4.5 h-4.5"
                                        fill="currentColor"
                                    >
                                        <path d="M8 5v14l11-7z" />
                                    </svg>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </AppLayout>
    );
}
