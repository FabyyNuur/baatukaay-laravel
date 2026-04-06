import { useForm, Link } from "@inertiajs/react";
import AdminLayout from "@/layouts/AdminLayout";
import { type User } from "@/types";
import { type FormEvent, useState } from "react";
import { ArrowLeft, Save, Eye, EyeOff } from "lucide-react";

export default function Create() {
    const [showPwd, setShowPwd] = useState(false);
    const [showPwdConfirm, setShowPwdConfirm] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        name: "",
        email: "",
        role: "contributor" as User["role"],
        password: "",
        password_confirmation: "",
    });

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        post("/admin/users");
    }

    const inputCls =
        "w-full bg-white rounded-2xl py-3 px-4 text-sm border border-[#E7DED6] focus:outline-none focus:ring-2 focus:ring-[#D7C1A3] placeholder:text-[#8A7B7B] text-[#4A4040]";
    const labelCls =
        "block text-xs font-black text-[#6F6464] uppercase tracking-[0.15em] mb-2";
    const errCls = "mt-1 text-xs font-semibold text-[#8C5D5D]";

    return (
        <AdminLayout title="Admin — Nouvel utilisateur">
            <div className="space-y-6 max-w-2xl">
                <div className="flex items-center gap-4">
                    <Link
                        href="/admin/users"
                        className="p-2 rounded-xl hover:bg-[#EFE8E2] text-[#6F6464] transition-colors"
                    >
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <h1 className="text-3xl font-black text-[#4A4040] tracking-tight">
                            Ajouter un utilisateur
                        </h1>
                        <p className="text-sm text-[#8A7B7B] font-medium mt-0.5">
                            Créez un nouveau compte
                            administrateur/modérateur/contributeur
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="bg-white rounded-[28px] border border-[#E7DED6] shadow-sm p-6 space-y-5">
                        <h2 className="text-lg font-black text-[#4A4040]">
                            Profil
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className={labelCls}>Nom *</label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData("name", e.target.value)
                                    }
                                    className={inputCls}
                                    required
                                />
                                {errors.name && (
                                    <p className={errCls}>{errors.name}</p>
                                )}
                            </div>
                            <div>
                                <label className={labelCls}>Email *</label>
                                <input
                                    type="email"
                                    value={data.email}
                                    onChange={(e) =>
                                        setData("email", e.target.value)
                                    }
                                    className={inputCls}
                                    required
                                />
                                {errors.email && (
                                    <p className={errCls}>{errors.email}</p>
                                )}
                            </div>
                        </div>

                        <div>
                            <label className={labelCls}>Rôle</label>
                            <select
                                value={data.role}
                                onChange={(e) =>
                                    setData(
                                        "role",
                                        e.target.value as User["role"],
                                    )
                                }
                                className={inputCls}
                            >
                                <option value="contributor">
                                    Contributeur
                                </option>
                                <option value="moderator">Modérateur</option>
                                <option value="admin">Administrateur</option>
                            </select>
                        </div>
                    </div>

                    <div className="bg-white rounded-[28px] border border-[#E7DED6] shadow-sm p-6 space-y-5">
                        <h2 className="text-lg font-black text-[#4A4040]">
                            Mot de passe
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className={labelCls}>
                                    Mot de passe *
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPwd ? "text" : "password"}
                                        value={data.password}
                                        onChange={(e) =>
                                            setData("password", e.target.value)
                                        }
                                        className={inputCls + " pr-10"}
                                        placeholder="••••••••"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPwd(!showPwd)}
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#8A7B7B] hover:text-[#4A4040] transition-colors"
                                        tabIndex={-1}
                                    >
                                        {showPwd ? (
                                            <EyeOff size={18} />
                                        ) : (
                                            <Eye size={18} />
                                        )}
                                    </button>
                                </div>
                                {errors.password && (
                                    <p className={errCls}>{errors.password}</p>
                                )}
                            </div>
                            <div>
                                <label className={labelCls}>
                                    Confirmation *
                                </label>
                                <div className="relative">
                                    <input
                                        type={
                                            showPwdConfirm ? "text" : "password"
                                        }
                                        value={data.password_confirmation}
                                        onChange={(e) =>
                                            setData(
                                                "password_confirmation",
                                                e.target.value,
                                            )
                                        }
                                        className={inputCls + " pr-10"}
                                        placeholder="••••••••"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPwdConfirm(!showPwdConfirm)
                                        }
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#8A7B7B] hover:text-[#4A4040] transition-colors"
                                        tabIndex={-1}
                                    >
                                        {showPwdConfirm ? (
                                            <EyeOff size={18} />
                                        ) : (
                                            <Eye size={18} />
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex items-center gap-2 bg-[#4A4040] text-white font-bold px-6 py-3 rounded-2xl hover:bg-[#2A2020] transition-colors shadow-sm disabled:opacity-50"
                        >
                            <Save size={18} /> Créer
                        </button>
                        <Link
                            href="/admin/users"
                            className="inline-flex items-center gap-2 bg-[#EFE8E2] text-[#4A4040] font-bold px-6 py-3 rounded-2xl border border-[#E7DED6] hover:bg-[#FBF9F8] transition-colors"
                        >
                            Annuler
                        </Link>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
