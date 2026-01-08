import { useState, useEffect } from "react";
import { MapPin, Briefcase, Mail, Linkedin, Github } from "lucide-react";

export function Hero() {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [showStaticImage, setShowStaticImage] = useState(false);

  // Fallback timer in case onEnded doesn't fire or video fails
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowStaticImage(true);
    }, 4000); // Slightly longer than video to prefer onEnded

    return () => clearTimeout(timer);
  }, []);

  const handleVideoLoad = () => {
    setVideoLoaded(true);
  };

  const handleVideoEnd = () => {
    setShowStaticImage(true);
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 px-4 py-20">
      <div className="max-w-6xl w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-6">
            <div className="space-y-2">
              <h1 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white">
                Piotr Wierzba
              </h1>
              <p className="text-2xl text-slate-600 dark:text-slate-300">
                Digital Marketing Expert
              </p>
            </div>

            <div className="space-y-3 text-slate-600 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                <span>Warsaw, Poland</span>
              </div>
              <div className="flex items-center gap-2">
                <Briefcase className="w-5 h-5" />
                <span>10+ Years of Experience</span>
              </div>
            </div>

            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              Specialized in SEO, SEM, and data-driven marketing strategies. 
              Passionate about leveraging analytics to drive business growth 
              and optimize digital presence.
            </p>

            {/* Contact Tiles */}
            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href="mailto:piotr.wierzba.kontakt@gmail.com"
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors shadow-lg hover:shadow-xl"
              >
                <Mail className="w-5 h-5" />
                <span className="text-sm">Get in Touch</span>
              </a>
              
              <a
                href="https://www.linkedin.com/in/piotr-wierzba-4b7623b8/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-800 dark:bg-slate-600 dark:hover:bg-slate-700 text-white rounded-lg transition-colors shadow-lg hover:shadow-xl"
              >
                <Linkedin className="w-5 h-5" />
                <span className="text-sm">LinkedIn</span>
              </a>
              
              <a
                href="https://github.com/piotrwierzba95"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-800 dark:bg-slate-600 dark:hover:bg-slate-700 text-white rounded-lg transition-colors shadow-lg hover:shadow-xl"
              >
                <Github className="w-5 h-5" />
                <span className="text-sm">GitHub</span>
              </a>
            </div>
          </div>

          {/* Right Column - Image/Video */}
          <div className="relative">
            <div className="relative aspect-square max-w-md mx-auto">
              {!videoLoaded && (
                <img
                  src="/1000010803.jpg"
                  alt="Piotr Wierzba"
                  className="w-full h-full object-cover rounded-2xl"
                />
              )}
              <video
                autoPlay
                muted
                playsInline
                className={`w-full h-full object-cover rounded-2xl transition-opacity duration-1000 ${
                  videoLoaded ? "opacity-100" : "opacity-0 absolute inset-0"
                }`}
                onLoadedData={handleVideoLoad}
                onEnded={handleVideoEnd}
              >
                <source src="/1000010841.mp4" type="video/mp4" />
              </video>
              {showStaticImage && (
                <img
                  src="/1000010803.jpg"
                  alt="Piotr Wierzba"
                  className="absolute inset-0 w-full h-full object-cover rounded-2xl animate-fade-in transition-opacity duration-1000"
                />
              )}
            </div>

            {/* Decorative Elements */}
            <div className="absolute -z-10 top-8 right-8 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 dark:opacity-10 animate-blob"></div>
            <div className="absolute -z-10 bottom-8 left-8 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 dark:opacity-10 animate-blob animation-delay-2000"></div>
          </div>
        </div>
      </div>
    </section>
  );
}