import { GraduationCap } from "lucide-react";

export function Education() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <div className="p-3 bg-blue-600 rounded-xl">
              <GraduationCap className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl font-bold text-slate-900">Education</h2>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center">
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>
              </div>
              
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">
                  Master's Degree in Sociology
                </h3>
                <p className="text-lg text-blue-600 font-semibold mb-1">
                  Uniwersytet im. Adama Mickiewicza w Poznaniu
                </p>
                <p className="text-slate-600 mb-4">
                  Poznań, Poland • 2008 - 2013
                </p>
                
                <div className="prose prose-slate max-w-none">
                  <p className="text-slate-700 leading-relaxed">
                    Completed a five-year program in Sociology, earning a Bachelor's degree after three years and a Master's degree after five years. Specialized in <strong>Power and Communication in Organizations</strong> and <strong>Sociology of the Public Sphere</strong>, focusing on social structures, communication dynamics, and the role of institutions in contemporary society.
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