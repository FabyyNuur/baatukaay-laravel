import { Head, Link, usePage } from "@inertiajs/react";
import { type ReactNode } from "react";
import { type PageProps } from "@/types";

interface AppLayoutProps {
    children: ReactNode;
    title?: string;
}

export default function AppLayout({ children, title }: AppLayoutProps) {
    const page = usePage<PageProps>();
    const { auth, flash } = page.props;
    const currentPath = page.url.split("?")[0];

    const navLinkClass = (isActive: boolean) =>
        `transition-colors ${
            isActive
                ? "text-[#4A4040] border-b-2 border-[#4A4040] pb-1"
                : "hover:text-[#4A4040]"
        }`;

    const isWordsActive =
        currentPath === "/words" ||
        (currentPath.startsWith("/words/") &&
            !currentPath.startsWith("/words/create"));
    const isGamesActive =
        currentPath === "/games" || currentPath.startsWith("/games/");
    const isCreateWordActive =
        currentPath === "/words/create" ||
        currentPath.startsWith("/words/create/");

    return (
        <>
            {title && <Head title={title} />}

            <div className="min-h-screen bg-[#F7F2EE] text-[#4A4040]">
                {/* Navigation */}
                <nav className="bg-[#F7F2EE]/90 backdrop-blur border-b border-[#E7DED6] sticky top-0 z-40">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between h-16">
                            <Link href="/" className="flex items-center gap-3">
                                <span className="w-10 h-10 rounded-full bg-[#4A4040] text-white flex items-center justify-center font-black">
                                    B
                                </span>
                                <div className="leading-tight">
                                    <span className="block text-base font-black">
                                        Baatukaay
                                    </span>
                                    <span className="text-[10px] uppercase tracking-[0.3em] text-[#8A7B7B]">
                                        Wolof • FR • EN
                                    </span>
                                </div>
                            </Link>

                            <div className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#6F6464]">
                                <Link
                                    href="/words"
                                    className={navLinkClass(isWordsActive)}
                                >
                                    Dictionnaire
                                </Link>
                                <Link
                                    href="/games"
                                    className={navLinkClass(isGamesActive)}
                                >
                                    Jeux & Leçons
                                </Link>
                                <Link
                                    href="/words/create"
                                    className={navLinkClass(isCreateWordActive)}
                                >
                                    Proposer un mot
                                </Link>
                            </div>

                            <div className="flex items-center gap-3">
                                {auth.user ? (
                                    <>
                                        <span className="hidden sm:inline-flex text-sm text-[#6F6464]">
                                            {auth.user.name}
                                        </span>
                                        {(auth.user.role === "admin" ||
                                            auth.user.role === "moderator") && (
                                            <Link
                                                href="/admin/dashboard"
                                                className="text-sm bg-white/80 border border-[#E7DED6] px-4 py-2 rounded-full font-semibold hover:border-[#D7C1A3] transition-colors"
                                            >
                                                Espace Admin
                                            </Link>
                                        )}
                                        <Link
                                            href="/logout"
                                            method="post"
                                            as="button"
                                            className="text-sm text-[#6F6464] hover:text-[#4A4040]"
                                        >
                                            Deconnexion
                                        </Link>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            href="/login"
                                            className="text-sm bg-[#EFE8E2] border border-[#E7DED6] px-5 py-2 rounded-full font-semibold text-[#4A4040] hover:bg-[#FBF9F8] transition-colors inline-flex items-center gap-2 shadow-sm"
                                        >
                                            <svg
                                                viewBox="0 0 24 24"
                                                className="w-4.5 h-4.5 text-[#4A4040]"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                aria-hidden="true"
                                            >
                                                <path d="M20 21a8 8 0 0 0-16 0" />
                                                <circle cx="12" cy="7" r="4" />
                                            </svg>
                                            Espace Admin
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Flash Messages */}
                {flash.success && (
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
                        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-2xl">
                            {flash.success}
                        </div>
                    </div>
                )}
                {flash.error && (
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
                        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-2xl">
                            {flash.error}
                        </div>
                    </div>
                )}

                {/* Main Content */}
                <main className="py-10">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        {children}
                    </div>
                </main>

                {/* Footer */}
                <footer className="bg-[#EFE8E2] border-t border-[#E7DED6] mt-auto">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
                        <div>
                            <h3 className="font-black text-[#4A4040] mb-3">
                                Baatukaay
                            </h3>
                            <p className="text-[#7A6E6E] leading-relaxed">
                                Le dictionnaire collaboratif moderne pour
                                apprendre, preserver et enrichir la langue
                                Wolof.
                            </p>
                        </div>
                        <div>
                            <h3 className="font-black text-[#4A4040] mb-3">
                                Navigation
                            </h3>
                            <div className="flex flex-col gap-2 text-[#7A6E6E]">
                                <Link href="/">Accueil</Link>
                                <Link href="/words">Dictionnaire</Link>
                                <Link href="/games">Jeux éducatifs</Link>
                            </div>
                        </div>
                        <div>
                            <h3 className="font-black text-[#4A4040] mb-3">
                                Contribuer
                            </h3>
                            <p className="text-[#7A6E6E] leading-relaxed mb-4">
                                Aidez-nous a enrichir le dictionnaire en
                                proposant de nouveaux mots.
                            </p>
                            <Link
                                href="/words/create"
                                className="inline-flex items-center justify-center bg-[#4A4040] text-white px-4 py-2 rounded-full font-semibold text-sm hover:bg-[#2A2020] transition-colors"
                            >
                                Proposer un mot
                            </Link>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
