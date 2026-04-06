import { Head, Link, usePage } from "@inertiajs/react";
import {
    LayoutDashboard,
    Clock,
    Flag,
    UsersRound,
    LogOut,
    ArrowLeft,
    BookA,
    Palette,
    PanelLeftClose,
    PanelLeftOpen,
} from "lucide-react";
import { type ReactNode, useState } from "react";
import { type PageProps } from "@/types";

interface AdminLayoutProps {
    children: ReactNode;
    title?: string;
}

export default function AdminLayout({ children, title }: AdminLayoutProps) {
    const page = usePage<PageProps>();
    const { auth, flash } = page.props;
    const [collapsed, setCollapsed] = useState(true);

    const pendingCount =
        (page.props as unknown as { stats?: { pending_words?: number } }).stats
            ?.pending_words ?? null;

    const navItems = [
        {
            label: "Tableau de bord",
            href: "/admin/dashboard",
            icon: LayoutDashboard,
        },
        {
            label: "Propositions",
            href: "/admin/suggestions",
            icon: Clock,
            badge: pendingCount,
        },
        { label: "Mots", href: "/admin/words", icon: BookA },
        { label: "Thèmes", href: "/admin/themes", icon: Palette },
        { label: "Utilisateurs", href: "/admin/users", icon: UsersRound },
    ];

    const isActive = (href: string) =>
        page.url === href || page.url.startsWith(`${href}/`);

    const userInitial = (auth.user?.name?.trim()?.[0] ?? "A").toUpperCase();

    return (
        <>
            {title && <Head title={title} />}

            <div className="min-h-screen bg-[#F7F2EE] text-[#4A4040]">
                {/* Top bar */}
                <nav className="bg-[#F7F2EE]/90 backdrop-blur border-b border-[#E7DED6] sticky top-0 z-40">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between h-16 items-center">
                            <div className="flex items-center gap-4">
                                <Link
                                    href="/"
                                    className="flex items-center gap-3"
                                >
                                    <span className="w-10 h-10 rounded-full bg-[#4A4040] text-white flex items-center justify-center font-black">
                                        B
                                    </span>
                                    <div className="leading-tight">
                                        <div className="font-black text-[#4A4040]">
                                            Baatukaay
                                        </div>
                                        <div className="text-[10px] uppercase tracking-[0.3em] text-[#8A7B7B]">
                                            Espace admin
                                        </div>
                                    </div>
                                </Link>

                                <span className="hidden sm:inline-flex text-xs font-bold uppercase tracking-[0.2em] text-[#8A7B7B] bg-white/70 border border-[#E7DED6] px-3 py-1.5 rounded-full">
                                    Panneau d'administration
                                </span>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="hidden sm:flex flex-col items-end leading-tight">
                                    <span className="text-sm font-bold text-[#4A4040]">
                                        {auth.user?.name}
                                    </span>
                                    <span className="text-xs font-semibold text-[#8A7B7B]">
                                        Administrateur
                                    </span>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-white border border-[#E7DED6] flex items-center justify-center font-black text-[#4A4040]">
                                    {userInitial}
                                </div>
                            </div>
                        </div>
                    </div>
                </nav>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex gap-8 py-8">
                        {/* Sidebar */}
                        <aside
                            className={`shrink-0 transition-all duration-300 ${collapsed ? "w-[72px]" : "w-72"}`}
                        >
                            <div className="bg-white rounded-[28px] border border-[#E7DED6] shadow-sm overflow-hidden">
                                <div className="p-5 border-b border-[#E7DED6] flex items-center justify-between">
                                    {!collapsed && (
                                        <div>
                                            <div className="font-black text-[#4A4040]">
                                                Menu
                                            </div>
                                            <div className="text-sm text-[#8A7B7B] font-medium">
                                                Administration
                                            </div>
                                        </div>
                                    )}
                                    <button
                                        onClick={() => setCollapsed(!collapsed)}
                                        className={`p-2 rounded-xl hover:bg-[#EFE8E2] text-[#8A7B7B] hover:text-[#4A4040] transition-colors ${collapsed ? "mx-auto" : ""}`}
                                        title={
                                            collapsed
                                                ? "Ouvrir le menu"
                                                : "Réduire le menu"
                                        }
                                    >
                                        {collapsed ? (
                                            <PanelLeftOpen size={18} />
                                        ) : (
                                            <PanelLeftClose size={18} />
                                        )}
                                    </button>
                                </div>
                                <nav className="p-3 space-y-1">
                                    {navItems.map((item) => {
                                        const active = isActive(item.href);
                                        const Icon = item.icon;
                                        return (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                title={item.label}
                                                className={
                                                    `flex items-center gap-3 ${collapsed ? "justify-center px-2" : "px-4"} py-3 rounded-2xl text-sm font-semibold transition-colors ` +
                                                    (active
                                                        ? "bg-[#EFE8E2] text-[#4A4040]"
                                                        : "text-[#6F6464] hover:bg-[#FBF9F8] hover:text-[#4A4040]")
                                                }
                                            >
                                                <Icon
                                                    size={18}
                                                    className={
                                                        active
                                                            ? "text-[#4A4040]"
                                                            : "text-[#8A7B7B]"
                                                    }
                                                />
                                                {!collapsed && (
                                                    <span className="flex-1">
                                                        {item.label}
                                                    </span>
                                                )}
                                                {!collapsed &&
                                                    typeof item.badge ===
                                                        "number" && (
                                                        <span className="text-xs font-black bg-white border border-[#E7DED6] px-2 py-1 rounded-full text-[#4A4040]">
                                                            {item.badge}
                                                        </span>
                                                    )}
                                            </Link>
                                        );
                                    })}

                                    <div className="px-3 py-2">
                                        <div className="h-px bg-[#E7DED6]" />
                                    </div>

                                    <Link
                                        href="/words"
                                        title="Retour au site"
                                        className={`flex items-center gap-3 ${collapsed ? "justify-center px-2" : "px-4"} py-3 rounded-2xl text-sm font-semibold text-[#6F6464] hover:bg-[#FBF9F8] hover:text-[#4A4040] transition-colors`}
                                    >
                                        <ArrowLeft
                                            size={18}
                                            className="text-[#8A7B7B]"
                                        />
                                        {!collapsed && "Retour au site"}
                                    </Link>
                                    <Link
                                        href="/logout"
                                        method="post"
                                        as="button"
                                        title="Déconnexion"
                                        className={`w-full flex items-center gap-3 ${collapsed ? "justify-center px-2" : "px-4"} py-3 rounded-2xl text-sm font-semibold text-[#6F6464] hover:bg-[#FBF9F8] hover:text-[#4A4040] transition-colors`}
                                    >
                                        <LogOut
                                            size={18}
                                            className="text-[#8A7B7B]"
                                        />
                                        {!collapsed && "Déconnexion"}
                                    </Link>
                                </nav>
                            </div>
                        </aside>

                        {/* Main Content */}
                        <main className="flex-1 min-w-0">
                            {flash.success && (
                                <div className="mb-6 bg-white rounded-2xl border border-[#E7DED6] px-5 py-4 text-[#4A4040] shadow-sm">
                                    <div className="text-sm font-bold">
                                        {flash.success}
                                    </div>
                                </div>
                            )}
                            {flash.error && (
                                <div className="mb-6 bg-white rounded-2xl border border-[#E7DED6] px-5 py-4 text-[#4A4040] shadow-sm">
                                    <div className="text-sm font-bold">
                                        {flash.error}
                                    </div>
                                </div>
                            )}
                            {children}
                        </main>
                    </div>
                </div>
            </div>
        </>
    );
}
