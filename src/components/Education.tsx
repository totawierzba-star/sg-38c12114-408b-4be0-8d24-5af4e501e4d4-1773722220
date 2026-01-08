import { GraduationCap, MapPin } from "lucide-react";

export function Education() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <div className="p-3 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl shadow-lg shadow-blue-500/30">
              <GraduationCap className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900">Education</h2>
              <p className="text-slate-600 mt-1">Academic background</p>
            </div>
          </div>

          <div className="group bg-white rounded-3xl p-10 shadow-xl hover:shadow-2xl border border-slate-200 hover:border-blue-300 transition-all duration-500">
            <div className="flex items-start gap-8">
              <div className="flex-shrink-0">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform duration-300">
                  <GraduationCap className="w-10 h-10 text-white" />
                </div>
              </div>
              
              <div className="flex-1">
                <h3 className="text-3xl font-bold text-slate-900 mb-3 group-hover:text-blue-700 transition-colors">
                  Master's Degree in Sociology
                </h3>
                <p className="text-xl text-blue-600 font-semibold mb-2">
                  Uniwersytet im. Adama Mickiewicza w Poznaniu
                </p>
                <p className="text-slate-600 mb-6 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-500" />
                  Poznań, Poland • 2008 - 2013
                </p>
                
                <div className="prose prose-slate max-w-none">
                  <p className="text-slate-700 text-lg leading-relaxed">
                    Completed a five-year program in Sociology, earning a Bachelor's degree after three years and a Master's degree after five years. Specialized in <strong className="text-blue-700">Power and Communication in Organizations</strong> and <strong className="text-blue-700">Sociology of the Public Sphere</strong>, focusing on social structures, communication dynamics, and the role of institutions in contemporary society.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}