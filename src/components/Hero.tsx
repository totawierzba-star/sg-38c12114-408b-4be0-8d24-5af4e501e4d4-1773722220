"use client";

import { useState, useRef, useEffect } from "react";
import { Mail, Linkedin, Github, MapPin, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [isVideoError, setIsVideoError] = useState(false);

  useEffect(() => {
    const video = document.querySelector("video");
    if (video) {
      video.addEventListener("canplaythrough", () => setVideoLoaded(true));
      video.addEventListener("error", () => {
        setIsVideoError(true);
        setVideoLoaded(true);
      });
    }
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" aria-label="Hero section">
      {/* Background Video/Image */}
      <div className="absolute inset-0 z-0">
        {!isVideoError ? (
          <>
            <video
              autoPlay
              loop
              muted
              playsInline
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                videoLoaded ? "opacity-100" : "opacity-0"
              }`}
              aria-label="Background video"
            >
              <source src="/1000010841.mp4" type="video/mp4" />
            </video>
            {!videoLoaded && (
              <img
                src="/1000010803.jpg"
                alt="Piotr Wierzba - Digital Marketing Expert"
                className="absolute inset-0 w-full h-full object-cover"
                loading="eager"
              />
            )}
          </>
        ) : (
          <img
            src="/1000010803.jpg"
            alt="Piotr Wierzba - Digital Marketing Expert"
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Profile Image */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <img
                src="/1000010843.jpg"
                alt="Piotr Wierzba - Professional headshot"
                className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-white/20 shadow-2xl"
                loading="eager"
              />
            </div>
          </div>

          {/* Name and Title */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
              Piotr Wierzba
            </h1>
            <p className="text-2xl md:text-3xl text-blue-400 font-light">
              Digital Marketing Expert
            </p>
          </div>

          {/* Info Cards */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-lg border border-slate-200">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm font-medium text-slate-700">Available for opportunities</span>
            </div>

            <div className="flex items-center gap-3 text-xl text-slate-700">
              <Briefcase className="w-6 h-6 text-blue-600" />
              <p className="font-semibold">Digital Marketing Expert and Leader</p>
            </div>

            <div className="flex items-center gap-2 text-slate-600">
              <MapPin className="w-5 h-5 text-blue-500" />
              <span>Warsaw, Poland</span>
            </div>
          </div>

          <p className="text-lg text-slate-600 leading-relaxed">
            Digital Marketing Expert and Leader with <strong className="text-blue-700">10+ years</strong> of experience in SEM, paid search, SEO, 
            and analytics. Leads cross-functional teams to design data-driven campaigns that improve 
            ROI, optimize ad spend across Google and Bing, and scale customer acquisition through A/B 
            testing and performance reporting. Skilled in mentoring teams, aligning marketing strategy 
            with business goals, and adopting emerging AI tools to drive future growth and efficiency.
          </p>

          <div className="flex flex-wrap gap-3">
            <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
              SEM
            </span>
            <span className="px-4 py-2 bg-cyan-100 text-cyan-700 rounded-full text-sm font-semibold">
              Paid Search
            </span>
            <span className="px-4 py-2 bg-cyan-100 text-cyan-700 rounded-full text-sm font-semibold">
              Analytics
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
              <a href="mailto:piotr.wierzba.kontakt@gmail.com">
                <Mail className="w-5 h-5 mr-2" />
                Get in Touch
              </a>
            </Button>

            <Button 
              size="lg" 
              variant="outline"
              className="border-2 border-slate-300 hover:border-blue-600 hover:bg-blue-50 transition-all duration-300"
              asChild
            >
              <a href="tel:+48726746258">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +48 726 746 258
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