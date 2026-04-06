import { useForm, Link, router } from "@inertiajs/react";
import AdminLayout from "@/layouts/AdminLayout";
import { type Theme } from "@/types";
import { type FormEvent, useRef, useState } from "react";
import { ArrowLeft, Save, ImagePlus, X, Plus, Trash2 } from "lucide-react";

interface Props {
    themes: (Theme & { name?: string })[];
}

function themeName(t: Theme & { name?: string }): string {
    return t.name ?? t.name_french ?? "";
}

export default function Create({ themes }: Props) {
    const MAX_VARIANTS = 3;

    const { data, setData, processing, errors } = useForm({
        wolof: "",
        francais: "",
        anglais: "",
        theme_id: "",
        status: "approved",
    });

    const [images, setImages] = useState<File[]>([]);
    const [previews, setPreviews] = useState<string[]>([]);
    const fileRef = useRef<HTMLInputElement>(null);

    const [variants, setVariants] = useState<string[]>([]);
    const [newVariant, setNewVariant] = useState("");

    function addImages(files: FileList | null) {
        if (!files) return;
        const newFiles = Array.from(files);
        setImages((prev) => [...prev, ...newFiles]);
        setPreviews((prev) => [
            ...prev,
            ...newFiles.map((f) => URL.createObjectURL(f)),
        ]);
    }

    function removeImage(index: number) {
        URL.revokeObjectURL(previews[index]);
        setImages((prev) => prev.filter((_, i) => i !== index));
        setPreviews((prev) => prev.filter((_, i) => i !== index));
    }

    function addVariant() {
        const trimmed = newVariant.trim();
        if (
            !trimmed ||
            variants.includes(trimmed) ||
            variants.length >= MAX_VARIANTS
        ) {
            return;
        }
        setVariants((prev) => [...prev, trimmed]);
        setNewVariant("");
    }

    function removeVariant(index: number) {
        setVariants((prev) => prev.filter((_, i) => i !== index));
    }

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        const formData = new FormData();
        formData.append("wolof", data.wolof);
        formData.append("francais", data.francais);
        formData.append("anglais", data.anglais);
        formData.append("theme_id", data.theme_id);
        formData.append("status", data.status);
        images.forEach((file, i) => formData.append(`images[${i}]`, file));
        variants.forEach((variant, i) =>
            formData.append(`variants[${i}]`, variant),
        );

        router.post("/admin/words", formData, {
            forceFormData: true,
        });
    }

    const inputCls =
        "w-full bg-white rounded-2xl py-3 px-4 text-sm border border-[#E7DED6] focus:outline-none focus:ring-2 focus:ring-[#D7C1A3] placeholder:text-[#8A7B7B] text-[#4A4040]";
    const labelCls =
        "block text-xs font-black text-[#6F6464] uppercase tracking-[0.15em] mb-2";
    const errCls = "mt-1 text-xs font-semibold text-[#8C5D5D]";

    return (
        <AdminLayout title="Admin — Nouveau mot">
            <div className="space-y-6 max-w-3xl">
                {/* Header */}
                <div className="flex items-center gap-4">
                    <Link
                        href="/admin/words"
                        className="p-2 rounded-xl hover:bg-[#EFE8E2] text-[#6F6464] transition-colors"
                    >
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <h1 className="text-3xl font-black text-[#4A4040] tracking-tight">
                            Ajouter un mot
                        </h1>
                        <p className="text-sm text-[#8A7B7B] font-medium mt-0.5">
                            Renseignez les traductions et le thème
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Traductions */}
                    <div className="bg-white rounded-[28px] border border-[#E7DED6] shadow-sm p-6 space-y-5">
                        <h2 className="text-lg font-black text-[#4A4040]">
                            Traductions
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className={labelCls}>
                                    Wolof (latin) *
                                </label>
                                <input
                                    type="text"
                                    value={data.wolof}
                                    onChange={(e) =>
                                        setData("wolof", e.target.value)
                                    }
                                    className={inputCls}
                                    placeholder="Ex: jàng"
                                    required
                                />
                                {errors.wolof && (
                                    <p className={errCls}>{errors.wolof}</p>
                                )}
                            </div>
                            <div>
                                <label className={labelCls}>Français *</label>
                                <input
                                    type="text"
                                    value={data.francais}
                                    onChange={(e) =>
                                        setData("francais", e.target.value)
                                    }
                                    className={inputCls}
                                    placeholder="Ex: apprendre"
                                    required
                                />
                                {(errors as any).francais && (
                                    <p className={errCls}>
                                        {(errors as any).francais}
                                    </p>
                                )}
                            </div>
                            <div>
                                <label className={labelCls}>Anglais *</label>
                                <input
                                    type="text"
                                    value={data.anglais}
                                    onChange={(e) =>
                                        setData("anglais", e.target.value)
                                    }
                                    className={inputCls}
                                    placeholder="Ex: to learn"
                                    required
                                />
                                {(errors as any).anglais && (
                                    <p className={errCls}>
                                        {(errors as any).anglais}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Classification */}
                    <div className="bg-white rounded-[28px] border border-[#E7DED6] shadow-sm p-6 space-y-5">
                        <h2 className="text-lg font-black text-[#4A4040]">
                            Classification
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className={labelCls}>Thème</label>
                                <select
                                    value={data.theme_id}
                                    onChange={(e) =>
                                        setData("theme_id", e.target.value)
                                    }
                                    className={inputCls}
                                >
                                    <option value="">— Aucun —</option>
                                    {themes.map((t) => (
                                        <option key={t.id} value={t.id}>
                                            {themeName(t)}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className={labelCls}>Statut</label>
                                <select
                                    value={data.status}
                                    onChange={(e) =>
                                        setData("status", e.target.value)
                                    }
                                    className={inputCls}
                                >
                                    <option value="approved">Approuvé</option>
                                    <option value="pending">En attente</option>
                                    <option value="rejected">Rejeté</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Images */}
                    <div className="bg-white rounded-[28px] border border-[#E7DED6] shadow-sm p-6 space-y-5">
                        <h2 className="text-lg font-black text-[#4A4040] flex items-center gap-2">
                            <ImagePlus size={20} className="text-[#8A7B7B]" />{" "}
                            Images
                        </h2>

                        {previews.length > 0 && (
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {previews.map((src, i) => (
                                    <div
                                        key={i}
                                        className="relative group rounded-2xl overflow-hidden border border-[#E7DED6]"
                                    >
                                        <img
                                            src={src}
                                            alt=""
                                            className="w-full h-32 object-cover"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => removeImage(i)}
                                            className="absolute top-2 right-2 p-1.5 rounded-full bg-white/90 border border-[#E7DED6] text-[#8C5D5D] opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#F7F2EE]"
                                        >
                                            <X size={14} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}

                        <input
                            ref={fileRef}
                            type="file"
                            accept="image/*"
                            multiple
                            className="hidden"
                            onChange={(e) => {
                                addImages(e.target.files);
                                e.target.value = "";
                            }}
                        />
                        <button
                            type="button"
                            onClick={() => fileRef.current?.click()}
                            className="inline-flex items-center gap-2 bg-[#EFE8E2] text-[#4A4040] font-bold px-5 py-3 rounded-2xl border border-[#E7DED6] hover:bg-[#FBF9F8] transition-colors text-sm"
                        >
                            <ImagePlus size={16} /> Sélectionner des images
                        </button>
                        {(errors as any).images && (
                            <p className={errCls}>{(errors as any).images}</p>
                        )}
                    </div>

                    {/* Variantes orthographiques */}
                    <div className="bg-white rounded-[28px] border border-[#E7DED6] shadow-sm p-6 space-y-5">
                        <h2 className="text-lg font-black text-[#4A4040]">
                            Variantes orthographiques
                        </h2>
                        <p className="text-sm text-[#8A7B7B]">
                            Ajoutez les variantes (avec/sans accents,
                            orthographes alternatives)
                        </p>

                        {variants.length > 0 && (
                            <div className="space-y-2">
                                {variants.map((variant, i) => (
                                    <div
                                        key={i}
                                        className="flex items-center gap-2 bg-[#EFE8E2] px-4 py-2 rounded-2xl"
                                    >
                                        <span className="flex-1 font-medium text-[#4A4040]">
                                            {variant}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => removeVariant(i)}
                                            className="p-1 text-[#8C5D5D] hover:bg-white rounded transition-colors"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}

                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={newVariant}
                                onChange={(e) => setNewVariant(e.target.value)}
                                onKeyPress={(e) => {
                                    if (e.key === "Enter") {
                                        e.preventDefault();
                                        addVariant();
                                    }
                                }}
                                placeholder="Ex: kaway, kaawaar, kaawar"
                                className={inputCls}
                            />
                            <button
                                type="button"
                                onClick={addVariant}
                                className="inline-flex items-center gap-2 bg-[#4A4040] text-white font-bold px-4 py-3 rounded-2xl hover:bg-[#2A2020] transition-colors shrink-0"
                            >
                                <Plus size={18} /> Ajouter
                            </button>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3 pt-2">
                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex items-center gap-2 bg-[#4A4040] text-white font-bold px-6 py-3 rounded-2xl hover:bg-[#2A2020] transition-colors shadow-sm disabled:opacity-50"
                        >
                            <Save size={18} /> Créer le mot
                        </button>
                        <Link
                            href="/admin/words"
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
