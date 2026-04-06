import { Head, Link, useForm } from "@inertiajs/react";
import { type FormEvent, useMemo, useState } from "react";

function IconMail(props: { className?: string }) {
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
            <path d="M4 4h16v16H4z" />
            <path d="m22 6-10 7L2 6" />
        </svg>
    );
}

function IconLock(props: { className?: string }) {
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
            <rect x="4" y="11" width="16" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        </svg>
    );
}

function IconLogIn(props: { className?: string }) {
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
            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
            <path d="M10 17l5-5-5-5" />
            <path d="M15 12H3" />
        </svg>
    );
}

function IconUserPlus(props: { className?: string }) {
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
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M19 8v6" />
            <path d="M22 11h-6" />
        </svg>
    );
}

function IconSpinner(props: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={props.className} fill="none">
            <circle
                cx="12"
                cy="12"
                r="10"
                className="opacity-25"
                stroke="currentColor"
                strokeWidth="4"
            />
            <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 0 1 8-8v4a4 4 0 0 0-4 4H4z"
            />
        </svg>
    );
}

export default function Login() {
    const [isSignUp, setIsSignUp] = useState(false);
    const { data, setData, post, processing, errors } = useForm({
        email: "",
        password: "",
    });

    const errorMessage = useMemo(() => {
        return errors.email || errors.password || null;
    }, [errors.email, errors.password]);

    const [showPassword, setShowPassword] = useState(false);

    function handleSubmit(e: FormEvent) {
        e.preventDefault();

        post(isSignUp ? "/admin/test-admin" : "/login", {
            preserveScroll: true,
        });
    }

    return (
        <>
            <Head title="Espace Admin" />

            <div className="min-h-screen bg-[#F7F2EE] flex items-center justify-center p-6">
                <div className="bg-white rounded-4xl p-8 md:p-12 w-full max-w-md shadow-sm border border-[#E7DED6] relative overflow-hidden">
                    <div className="flex flex-col items-center justify-center mb-8 relative z-10">
                        <div className="w-16 h-16 bg-[#4A4040] text-white rounded-2xl flex items-center justify-center font-black text-3xl mb-4 shadow-sm">
                            B
                        </div>
                        <h1 className="text-2xl font-black text-[#4A4040] tracking-tight">
                            Espace Admin
                        </h1>
                        <p className="text-[#8A7B7B] text-sm mt-2 font-medium text-center">
                            {isSignUp
                                ? "Créez le premier compte administrateur"
                                : "Connectez-vous pour gérer Baatukaay"}
                        </p>
                    </div>

                    {errorMessage && (
                        <div className="bg-red-50 text-red-700 px-4 py-3 rounded-2xl text-sm font-medium mb-6 flex items-start gap-2 border border-red-100 relative z-10">
                            <IconLock className="w-4 h-4 mt-0.5 shrink-0" />
                            <span className="flex-1">{errorMessage}</span>
                        </div>
                    )}

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-5 relative z-10"
                    >
                        <div>
                            <label
                                className="block text-sm font-bold text-[#4A4040] mb-2"
                                htmlFor="email"
                            >
                                Adresse e-mail
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#8A7B7B]">
                                    <IconMail className="w-5 h-5" />
                                </div>
                                <input
                                    id="email"
                                    type="email"
                                    required
                                    value={data.email}
                                    onChange={(e) =>
                                        setData("email", e.target.value)
                                    }
                                    className="w-full pl-11 pr-4 py-3 bg-[#F7F2EE] border border-[#E7DED6] rounded-2xl text-[#4A4040] font-medium placeholder:text-[#8A7B7B]/70 focus:outline-none focus:ring-2 focus:ring-[#CFA67A] transition-all"
                                    placeholder="admin@baatukaay.sn"
                                    autoFocus
                                />
                            </div>
                        </div>

                        <div>
                            <label
                                className="block text-sm font-bold text-[#4A4040] mb-2"
                                htmlFor="password"
                            >
                                Mot de passe
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#8A7B7B]">
                                    <IconLock className="w-5 h-5" />
                                </div>
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    required
                                    value={data.password}
                                    onChange={(e) =>
                                        setData("password", e.target.value)
                                    }
                                    className="w-full pl-11 pr-12 py-3 bg-[#F7F2EE] border border-[#E7DED6] rounded-2xl text-[#4A4040] font-medium placeholder:text-[#8A7B7B]/70 focus:outline-none focus:ring-2 focus:ring-[#CFA67A] transition-all"
                                    placeholder="••••••••"
                                    minLength={8}
                                />
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-[#8A7B7B] hover:text-[#4A4040] transition-colors"
                                    tabIndex={-1}
                                >
                                    {showPassword ? (
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="20"
                                            height="20"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                                            <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                                            <line
                                                x1="1"
                                                y1="1"
                                                x2="23"
                                                y2="23"
                                            />
                                        </svg>
                                    ) : (
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="20"
                                            height="20"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                            <circle cx="12" cy="12" r="3" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full bg-[#4A4040] text-white font-bold py-3.5 rounded-2xl hover:bg-[#2A2020] transition-colors disabled:opacity-70 flex items-center justify-center gap-2 mt-4 shadow-sm"
                        >
                            {processing ? (
                                <IconSpinner className="w-5 h-5 animate-spin" />
                            ) : isSignUp ? (
                                <>
                                    <IconUserPlus className="w-5 h-5" />
                                    Créer l'accès Admin
                                </>
                            ) : (
                                <>
                                    <IconLogIn className="w-5 h-5" />
                                    Se connecter
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-[#E7DED6] text-center relative z-10 flex flex-col gap-4">
                        <button
                            type="button"
                            onClick={() => setIsSignUp(!isSignUp)}
                            className="text-sm font-bold text-[#CFA67A] hover:text-[#4A4040] transition-colors"
                        >
                            {isSignUp
                                ? "J'ai déjà un compte admin"
                                : "Créer un compte de test admin"}
                        </button>

                        <Link
                            href="/"
                            className="text-sm font-bold text-[#8A7B7B] hover:text-[#4A4040] transition-colors"
                        >
                            ← Retour au site public
                        </Link>
                    </div>

                    <div className="absolute -top-12.5 -right-12.5 w-32 h-32 bg-[#EFE8E2]/60 rounded-full blur-2xl pointer-events-none" />
                    <div className="absolute -bottom-12.5 -left-12.5 w-32 h-32 bg-[#D7C1A3]/30 rounded-full blur-2xl pointer-events-none" />
                </div>
            </div>
        </>
    );
}
