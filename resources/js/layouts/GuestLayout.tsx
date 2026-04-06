import { Head } from "@inertiajs/react";
import { type ReactNode } from "react";

interface GuestLayoutProps {
    children: ReactNode;
    title?: string;
}

export default function GuestLayout({ children, title }: GuestLayoutProps) {
    return (
        <>
            {title && <Head title={title} />}

            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-indigo-600">
                        Baatukaay
                    </h1>
                    <p className="text-sm text-gray-500 text-center mt-1">
                        Dictionnaire Wolof
                    </p>
                </div>

                <div className="w-full max-w-md bg-white shadow-md rounded-lg p-8">
                    {children}
                </div>
            </div>
        </>
    );
}
