import React, { FormEvent } from 'react';
import AppLayout from "@/layouts/AppLayout";
import { Send, CheckCircle2, AlertCircle, BookPlus, Loader2 } from 'lucide-react';
import { useForm, usePage } from '@inertiajs/react';

export default function Create() {
  const { data, setData, post, processing, errors, recentlySuccessful, reset } = useForm({
    wolof: '',
    francais: '',
    anglais: '',
    notes: '',
    contributor: ''
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    post('/words', {
      onSuccess: () => reset(),
    });
  };

  return (
    <AppLayout title="Proposer un mot">
      <div className="max-w-3xl mx-auto pb-8 px-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-[#EFE8E2] text-[#8C5D5D] rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
            <BookPlus size={32} strokeWidth={1.5} />
          </div>
          <h1 className="text-4xl font-black text-[#4A4040] mb-4 tracking-tight">Proposer un nouveau mot</h1>
          <p className="text-lg text-[#8A7B7B] font-medium max-w-xl mx-auto">
            Enrichissez le dictionnaire collaboratif en soumettant de nouveaux mots en Wolof.
          </p>
        </div>

        <div className="bg-white rounded-[40px] p-8 md:p-12 border border-[#EFE8E2] shadow-sm relative overflow-hidden">
          
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#FAF6ED] rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

          {recentlySuccessful ? (
            <div className="flex flex-col items-center justify-center py-12 text-center relative z-10">
              <div className="w-20 h-20 bg-[#F2EDE4] rounded-full flex items-center justify-center text-[#8C5D5D] mb-6 animate-in zoom-in duration-500">
                <CheckCircle2 size={40} strokeWidth={2} />
              </div>
              <h2 className="text-3xl font-black text-[#4A4040] mb-4">Merci pour votre contribution !</h2>
              <p className="text-[#8A7B7B] text-lg max-w-md">
                Votre mot a bien été soumis. Il sera examiné par notre équipe avant d'apparaître dans le dictionnaire.
              </p>
              <button 
                type="button"
                onClick={() => reset()}
                className="mt-8 bg-[#EFE8E2] hover:bg-[#D7C1A3] text-[#4A4040] px-8 py-3 rounded-full font-bold transition-colors"
              >
                Proposer un autre mot
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              {Object.keys(errors).length > 0 && (
                <div className="bg-red-50 border border-red-100 text-red-600 px-6 py-4 rounded-2xl flex items-center gap-3 text-sm font-medium mb-6">
                  <AlertCircle size={20} className="shrink-0" />
                  <p>Veuillez corriger les erreurs ci-dessous.</p>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 md:col-span-2">
                  <label className="block text-sm font-bold text-[#4A4040] uppercase tracking-wider ml-1">Mot en Wolof <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={data.wolof}
                    onChange={(e) => setData('wolof', e.target.value)}
                    className={`w-full bg-[#FBF9F8] border ${errors.wolof ? 'border-red-500' : 'border-[#EFE8E2]'} rounded-2xl px-5 py-4 text-[#4A4040] font-bold text-lg focus:outline-none focus:ring-2 focus:ring-[#D7C1A3] focus:border-transparent transition-all placeholder:text-[#8A7B7B]/50 placeholder:font-normal`}
                    placeholder="Ex: Jamm"
                  />
                  {errors.wolof && <p className="text-red-500 text-sm ml-1">{errors.wolof}</p>}
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-bold text-[#4A4040] uppercase tracking-wider ml-1">Traduction Française <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={data.francais}
                    onChange={(e) => setData('francais', e.target.value)}
                    className={`w-full bg-[#FBF9F8] border ${errors.francais ? 'border-red-500' : 'border-[#EFE8E2]'} rounded-2xl px-5 py-4 text-[#4A4040] font-medium focus:outline-none focus:ring-2 focus:ring-[#D7C1A3] focus:border-transparent transition-all placeholder:text-[#8A7B7B]/50`}
                    placeholder="Ex: Paix"
                  />
                  {errors.francais && <p className="text-red-500 text-sm ml-1">{errors.francais}</p>}
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-bold text-[#4A4040] uppercase tracking-wider ml-1">Traduction Anglaise <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={data.anglais}
                    onChange={(e) => setData('anglais', e.target.value)}
                    className={`w-full bg-[#FBF9F8] border ${errors.anglais ? 'border-red-500' : 'border-[#EFE8E2]'} rounded-2xl px-5 py-4 text-[#4A4040] font-medium focus:outline-none focus:ring-2 focus:ring-[#D7C1A3] focus:border-transparent transition-all placeholder:text-[#8A7B7B]/50`}
                    placeholder="Ex: Peace"
                  />
                  {errors.anglais && <p className="text-red-500 text-sm ml-1">{errors.anglais}</p>}
                </div>

                <div className="space-y-2 md:col-span-2">
                  <label className="block text-sm font-bold text-[#4A4040] uppercase tracking-wider ml-1">Exemple d'utilisation ou Note</label>
                  <textarea
                    value={data.notes}
                    onChange={(e) => setData('notes', e.target.value)}
                    rows={3}
                    className="w-full bg-[#FBF9F8] border border-[#EFE8E2] rounded-2xl px-5 py-4 text-[#4A4040] font-medium focus:outline-none focus:ring-2 focus:ring-[#D7C1A3] focus:border-transparent transition-all placeholder:text-[#8A7B7B]/50 resize-none"
                    placeholder="Optionnel - Donnez une phrase d'exemple..."
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <label className="block text-sm font-bold text-[#4A4040] uppercase tracking-wider ml-1">Votre Pseudo</label>
                  <input
                    type="text"
                    value={data.contributor}
                    onChange={(e) => setData('contributor', e.target.value)}
                    className="w-full bg-[#FBF9F8] border border-[#EFE8E2] rounded-2xl px-5 py-4 text-[#4A4040] font-medium focus:outline-none focus:ring-2 focus:ring-[#D7C1A3] focus:border-transparent transition-all placeholder:text-[#8A7B7B]/50"
                    placeholder="Optionnel - Pour vous créditer"
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-[#EFE8E2] flex items-center justify-between">
                <p className="text-[#8A7B7B] text-sm">
                  Les champs marqués d'une <span className="text-red-500">*</span> sont obligatoires.
                </p>
                <button
                  type="submit"
                  disabled={processing}
                  className="bg-[#4A4040] hover:bg-[#2A2020] text-white px-8 py-4 rounded-full font-bold transition-all disabled:opacity-70 flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95"
                >
                  {processing ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      Soumettre le mot
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
