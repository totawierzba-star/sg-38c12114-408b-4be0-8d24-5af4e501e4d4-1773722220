import Image from "next/image";
import { Mail, Phone, Linkedin } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
      </div>
      
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
      
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-[auto_1fr] gap-16 items-center">
            {/* Profile Image with enhanced styling */}
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
              <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-3xl overflow-hidden border-2 border-blue-400/30 shadow-2xl shadow-blue-900/50 transform group-hover:scale-[1.02] transition-transform duration-500">
                <Image
                  src="/1000010803.jpg"
                  alt="Piotr Nikodem Wierzba"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              {/* Decorative corner element */}
              <div className="absolute -bottom-6 -right-6 w-24 h-24 border-4 border-cyan-500/30 rounded-2xl"></div>
            </div>

            {/* Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-white via-blue-100 to-cyan-200 bg-clip-text text-transparent">
                    Piotr Nikodem
                  </span>
                  <br />
                  <span className="text-blue-400">Wierzba</span>
                </h1>
                <div className="flex items-center gap-4">
                  <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"></div>
                  <p className="text-2xl md:text-3xl text-blue-200 font-light">
                    Digital Marketing Expert & Leader
                  </p>
                </div>
              </div>

              <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
                10+ years of experience in SEM, paid search, SEO, and analytics. Leading cross-functional teams to design data-driven campaigns that improve ROI and scale customer acquisition.
              </p>
              
              {/* Contact buttons */}
              <div className="flex flex-wrap gap-4">
                <a
                  href="mailto:piotr.wierzba.kontakt@gmail.com"
                  className="group flex items-center gap-3 px-6 py-3.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 rounded-xl transition-all duration-300 hover:scale-105 shadow-lg shadow-blue-900/50 hover:shadow-blue-800/50"
                >
                  <Mail className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  <span className="font-medium">Email Me</span>
                </a>
                
                <a
                  href="tel:+48726746258"
                  className="group flex items-center gap-3 px-6 py-3.5 bg-slate-800/80 hover:bg-slate-700/80 rounded-xl transition-all duration-300 hover:scale-105 border border-slate-700"
                >
                  <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  <span className="font-medium">+48 726 746 258</span>
                </a>
                
                <a
                  href="https://www.linkedin.com/in/piotr-wierzba/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 px-6 py-3.5 bg-[#0A66C2] hover:bg-[#004182] rounded-xl transition-all duration-300 hover:scale-105 shadow-lg shadow-blue-900/30"
                >
                  <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span className="font-medium">LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-50 to-transparent"></div>
    </section>
  );
}