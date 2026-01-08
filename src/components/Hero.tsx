"use client";

import { useState, useRef, useEffect } from "react";
import { Mail, Linkedin, Github, MapPin, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const [showImage, setShowImage] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.load();
    }
  }, []);

  const handleVideoEnded = () => {
    setShowImage(true);
  };

  const handleVideoLoaded = () => {
    setIsVideoLoaded(true);
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl animate-pulse delay-700" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-blue-400/10 to-cyan-400/10 rounded-full blur-3xl animate-spin-slow" />
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-lg border border-slate-200">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm font-medium text-slate-700">Available for opportunities</span>
                </div>

                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight">
                  Hi, I'm{" "}
                  <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                    Piotr Wierzba
                  </span>
                </h1>

                <div className="flex items-center gap-3 text-xl text-slate-700">
                  <Briefcase className="w-6 h-6 text-blue-600" />
                  <p className="font-semibold">Senior Automation Tester & QA Lead</p>
                </div>

                <div className="flex items-center gap-2 text-slate-600">
                  <MapPin className="w-5 h-5 text-blue-500" />
                  <span>Poznań, Poland</span>
                </div>
              </div>

              <p className="text-lg text-slate-600 leading-relaxed">
                Experienced automation tester with <strong className="text-blue-700">7+ years</strong> of expertise in building robust test frameworks, 
                leading QA teams, and driving quality initiatives across web, mobile, and API testing.
              </p>

              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                  Playwright
                </span>
                <span className="px-4 py-2 bg-cyan-100 text-cyan-700 rounded-full text-sm font-semibold">
                  Selenium
                </span>
                <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                  TypeScript
                </span>
                <span className="px-4 py-2 bg-cyan-100 text-cyan-700 rounded-full text-sm font-semibold">
                  CI/CD
                </span>
                <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                  Team Leadership
                </span>
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-300"
                  asChild
                >
                  <a href="mailto:wierzba.piotrek@gmail.com">
                    <Mail className="w-5 h-5 mr-2" />
                    Get In Touch
                  </a>
                </Button>

                <Button 
                  size="lg" 
                  variant="outline"
                  className="border-2 border-slate-300 hover:border-blue-600 hover:bg-blue-50 transition-all duration-300"
                  asChild
                >
                  <a href="https://www.linkedin.com/in/piotr-wierzba/" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-5 h-5 mr-2" />
                    LinkedIn
                  </a>
                </Button>

                <Button 
                  size="lg" 
                  variant="outline"
                  className="border-2 border-slate-300 hover:border-slate-600 hover:bg-slate-50 transition-all duration-300"
                  asChild
                >
                  <a href="https://github.com/piotrwierzba" target="_blank" rel="noopener noreferrer">
                    <Github className="w-5 h-5 mr-2" />
                    GitHub
                  </a>
                </Button>
              </div>
            </div>

            {/* Right Column - Video/Image */}
            <div className="relative">
              <div className="relative aspect-square max-w-md mx-auto">
                {/* Decorative elements */}
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl blur-2xl opacity-20 animate-pulse" />
                
                {/* Video/Image Container */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-white">
                  {/* Video */}
                  <video
                    ref={videoRef}
                    className={`w-full h-full object-cover transition-opacity duration-1000 ${
                      showImage ? "opacity-0" : "opacity-100"
                    } ${!isVideoLoaded ? "opacity-0" : ""}`}
                    autoPlay
                    muted
                    playsInline
                    onEnded={handleVideoEnded}
                    onLoadedData={handleVideoLoaded}
                  >
                    <source src="/1000010841.mp4" type="video/mp4" />
                  </video>

                  {/* Image (shown after video ends) */}
                  <img
                    src="/1000010803.jpg"
                    alt="Piotr Wierzba"
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                      showImage ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  {/* Loading state */}
                  {!isVideoLoaded && !showImage && (
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-100">
                      <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
                    </div>
                  )}
                </div>

                {/* Floating badge */}
                <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl p-4 border-2 border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center">
                      <Briefcase className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-slate-900">7+</p>
                      <p className="text-xs text-slate-600">Years Experience</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-slate-400 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-slate-400 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}