import { useForm, Link, router } from "@inertiajs/react";
import AdminLayout from "@/layouts/AdminLayout";
import { type FormEvent, useRef, useState } from "react";
import { ArrowLeft, Save, ImagePlus, X } from "lucide-react";

export default function Create() {
    const { data, setData, processing, errors } = useForm({
        name: "",
    });

    const [imageFile, setImageFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const fileRef = useRef<HTMLInputElement>(null);

    function pickImage(file: File | undefined) {
        if (!file) return;
        if (preview) URL.revokeObjectURL(preview);
        setImageFile(file);
        setPreview(URL.createObjectURL(file));
    }

    function removeImage() {
        if (preview) URL.revokeObjectURL(preview);
        setImageFile(null);
        setPreview(null);
    }

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        const fd = new FormData();
        fd.append("name", data.name);
        if (imageFile) fd.append("image", imageFile);
        router.post("/admin/themes", fd, { forceFormData: true });
    }

    const inputCls =
        "w-full bg-white rounded-2xl py-3 px-4 text-sm border border-[#E7DED6] focus:outline-none focus:ring-2 focus:ring-[#D7C1A3] placeholder:text-[#8A7B7B] text-[#4A4040]";
    const labelCls =
        "block text-xs font-black text-[#6F6464] uppercase tracking-[0.15em] mb-2";
    const errCls = "mt-1 text-xs font-semibold text-[#8C5D5D]";

    return (
        <AdminLayout title="Admin — Nouveau thème">
            <div className="space-y-6 max-w-2xl">
                <div className="flex items-center gap-4">
                    <Link
                        href="/admin/themes"
                        className="p-2 rounded-xl hover:bg-[#EFE8E2] text-[#6F6464] transition-colors"
                    >
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <h1 className="text-3xl font-black text-[#4A4040] tracking-tight">
                            Nouveau thème
                        </h1>
                        <p className="text-sm text-[#8A7B7B] font-medium mt-0.5">
                            Créer une catégorie de mots
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="bg-white rounded-[28px] border border-[#E7DED6] shadow-sm p-6 space-y-5">
                        <h2 className="text-lg font-black text-[#4A4040]">
                            Informations
                        </h2>
                        <div>
                            <label className={labelCls}>Nom du thème *</label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) =>
                                    setData("name", e.target.value)
                                }
                                className={inputCls}
                                placeholder="Ex: Animaux, Nourriture..."
                                required
                            />
                            {errors.name && (
                                <p className={errCls}>{errors.name}</p>
                            )}
                        </div>
                        <div>
                            <label className={labelCls}>Image du thème</label>
                            <input
                                ref={fileRef}
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => {
                                    pickImage(e.target.files?.[0]);
                                    e.target.value = "";
                                }}
                            />
                            {preview ? (
                                <div className="flex items-start gap-4">
                                    <div className="relative group rounded-2xl overflow-hidden border border-[#E7DED6] w-24 h-24">
                                        <img
                                            src={preview}
                                            alt=""
                                            className="w-full h-full object-cover"
                                        />
                                        <button
                                            type="button"
                                            onClick={removeImage}
                                            className="absolute top-1 right-1 p-1 rounded-full bg-white/90 border border-[#E7DED6] text-[#8C5D5D] opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#F7F2EE]"
                                        >
                                            <X size={12} />
                                        </button>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => fileRef.current?.click()}
                                        className="text-xs font-bold text-[#6F6464] hover:text-[#4A4040] mt-2"
                                    >
                                        Changer
                                    </button>
                                </div>
                            ) : (
                                <button
                                    type="button"
                                    onClick={() => fileRef.current?.click()}
                                    className="inline-flex items-center gap-2 bg-[#EFE8E2] text-[#4A4040] font-bold px-5 py-3 rounded-2xl border border-[#E7DED6] hover:bg-[#FBF9F8] transition-colors text-sm"
                                >
                                    <ImagePlus size={16} /> Sélectionner une
                                    image
                                </button>
                            )}
                            {(errors as any).image && (
                                <p className={errCls}>
                                    {(errors as any).image}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex items-center gap-2 bg-[#4A4040] text-white font-bold px-6 py-3 rounded-2xl hover:bg-[#2A2020] transition-colors shadow-sm disabled:opacity-50"
                        >
                            <Save size={18} /> Créer le thème
                        </button>
                        <Link
                            href="/admin/themes"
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
