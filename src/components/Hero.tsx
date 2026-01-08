import Image from "next/image";
import { Mail, Phone, Linkedin, Github } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(59,130,246,0.1),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(14,165,233,0.1),transparent_50%)]"></div>
      
      <div className="container mx-auto px-6 py-16 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="relative">
              <div className="w-48 h-48 md:w-64 md:h-64 relative rounded-2xl overflow-hidden border-4 border-blue-400 shadow-2xl shadow-blue-500/30">
                <Image
                  src="/1000010803.jpg"
                  alt="Piotr Nikodem Wierzba"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-blue-500 rounded-full blur-3xl opacity-40"></div>
            </div>

            <div className="flex-1 text-center md:text-left">
              <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                Piotr Nikodem Wierzba
              </h1>
              <p className="text-2xl md:text-3xl text-blue-300 font-light mb-6">
                Digital Marketing Expert & Leader
              </p>
              <p className="text-lg text-slate-300 max-w-2xl mb-8 leading-relaxed">
                10+ years of experience in SEM, paid search, SEO, and analytics. Leading cross-functional teams to design data-driven campaigns that improve ROI and scale customer acquisition.
              </p>
              
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <a
                  href="mailto:piotr.wierzba.kontakt@gmail.com"
                  className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-all hover:scale-105 shadow-lg shadow-blue-500/30"
                >
                  <Mail className="w-5 h-5" />
                  <span>Email Me</span>
                </a>
                <a
                  href="tel:+48726746258"
                  className="flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition-all hover:scale-105"
                >
                  <Phone className="w-5 h-5" />
                  <span>+48 726 746 258</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}