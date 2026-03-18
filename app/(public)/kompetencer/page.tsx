import React from 'react';

export default function KompetencerPage() {
  return (
    <div className="bg-slate-900 min-h-screen">
      <section className="py-24 bg-slate-900">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
            <div>
              <h2 className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-2">Mine Kompetencer</h2>
              <h3 className="text-4xl md:text-5xl font-bold text-white">Hvad jeg kan tilbyde</h3>
            </div>
            <p className="text-slate-400 max-w-md text-right hidden md:block">
              Mange års erfaring med praktisk arbejde. <br/>Ingen opgave er for lille.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Skill 1 */}
            <div className="group bg-slate-800 hover:bg-slate-700 border border-slate-700 p-8 rounded-sm transition-all duration-300 hover:border-orange-500/50 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-slate-600/10 rounded-bl-full -mr-4 -mt-4 transition-all group-hover:bg-orange-500/10"></div>
              <h4 className="text-2xl font-bold text-white mb-4 group-hover:text-orange-400 transition-colors">Smedearbejde</h4>
              <p className="text-slate-400 mb-6 leading-relaxed">
                Erfaring med TIG svejsning, pladebearbejdning og montage. Jeg sikrer solide løsninger der holder.
              </p>
              <ul className="text-sm text-slate-500 space-y-2 group-hover:text-slate-300">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>TIG Svejsning</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>Pladebearbejdning</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>Montage</li>
              </ul>
            </div>

            {/* Skill 2 */}
            <div className="group bg-slate-800 hover:bg-slate-700 border border-slate-700 p-8 rounded-sm transition-all duration-300 hover:border-orange-500/50 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-slate-600/10 rounded-bl-full -mr-4 -mt-4 transition-all group-hover:bg-orange-500/10"></div>
              <h4 className="text-2xl font-bold text-white mb-4 group-hover:text-orange-400 transition-colors">Lager & Logistik</h4>
              <p className="text-slate-400 mb-6 leading-relaxed">
                Effektiv håndtering af varer, modtagelse og system i tingene. Jeg holder overblikket i travle perioder.
              </p>
              <ul className="text-sm text-slate-500 space-y-2 group-hover:text-slate-300">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>Pak & Pluk</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>Varemodtagelse</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>Orden & Struktur</li>
              </ul>
            </div>

            {/* Skill 3 */}
            <div className="group bg-slate-800 hover:bg-slate-700 border border-slate-700 p-8 rounded-sm transition-all duration-300 hover:border-orange-500/50 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-slate-600/10 rounded-bl-full -mr-4 -mt-4 transition-all group-hover:bg-orange-500/10"></div>
              <h4 className="text-2xl font-bold text-white mb-4 group-hover:text-orange-400 transition-colors">Diverse</h4>
              <p className="text-slate-400 mb-6 leading-relaxed">
                Har du brug for en ekstra hånd til nedrivning, oprydning eller andet forefaldende arbejde? Jeg er fleksibel.
              </p>
              <ul className="text-sm text-slate-500 space-y-2 group-hover:text-slate-300">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>Nedrivning</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>Oprydning</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>Forefaldende arbejde</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
