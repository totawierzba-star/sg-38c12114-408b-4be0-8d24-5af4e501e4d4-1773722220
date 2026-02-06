import { ExternalLink, Briefcase } from "lucide-react";
import { useState } from "react";

export function Portfolio() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const projects = [
    {
      title: "Biblioterapia.org",
      category: "Psychology",
      description: "Dedicated platform for bibliotherapy, featuring scenarios and techniques for using books in therapy and conversations about difficult topics. Supporting mental health through the power of literature.",
      url: "https://biblioterapia.org",
      gradient: "from-purple-600 to-pink-600",
      accentColor: "purple"
    },
    {
      title: "ProblemLot.com",
      category: "Passenger Rights",
      description: "Comprehensive guide and expert advice for handling flight disruptions, delays, and cancellations. Helping passengers understand their rights and claim compensation.",
      url: "https://problemlot.com",
      gradient: "from-blue-600 to-cyan-600",
      accentColor: "blue"
    },
    {
      title: "Wise-Flight.info",
      category: "Travel Information",
      description: "Essential tips and detailed information for air travelers. From booking strategies to in-flight comfort, making every journey smoother and more enjoyable.",
      url: "https://wise-flight.info",
      gradient: "from-indigo-600 to-purple-600",
      accentColor: "indigo"
    },
    {
      title: "Rekompensatalot.info",
      category: "Flight Compensation",
      description: "Comprehensive information about compensation rules for delayed and cancelled flights. Understanding passenger rights and claiming what you deserve.",
      url: "https://rekompensatalot.info",
      gradient: "from-green-500 to-emerald-500",
      accentColor: "green"
    },
    {
      title: "BizneslLot.info",
      category: "Business Travel",
      description: "Tailored information and practical advice for business travelers. Maximizing productivity, comfort, and efficiency during corporate flights.",
      url: "https://bizneslot.info",
      gradient: "from-purple-500 to-pink-500",
      accentColor: "purple"
    },
    {
      title: "FlyStories.info",
      category: "Aviation Stories",
      description: "Captivating narratives and real experiences from the world of aviation. Stories that inspire, inform, and celebrate the magic of flight.",
      url: "https://flystories.info",
      gradient: "from-amber-500 to-yellow-500",
      accentColor: "amber"
    }
  ];

  const getAccentClasses = (color: string, isHovered: boolean) => {
    const colors = {
      blue: {
        border: isHovered ? "border-blue-400" : "border-slate-200",
        badge: "bg-blue-100 text-blue-700 group-hover:bg-blue-200",
        shadow: "group-hover:shadow-blue-500/20"
      },
      indigo: {
        border: isHovered ? "border-indigo-400" : "border-slate-200",
        badge: "bg-indigo-100 text-indigo-700 group-hover:bg-indigo-200",
        shadow: "group-hover:shadow-indigo-500/20"
      },
      green: {
        border: isHovered ? "border-green-400" : "border-slate-200",
        badge: "bg-green-100 text-green-700 group-hover:bg-green-200",
        shadow: "group-hover:shadow-green-500/20"
      },
      purple: {
        border: isHovered ? "border-purple-400" : "border-slate-200",
        badge: "bg-purple-100 text-purple-700 group-hover:bg-purple-200",
        shadow: "group-hover:shadow-purple-500/20"
      },
      amber: {
        border: isHovered ? "border-amber-400" : "border-slate-200",
        badge: "bg-amber-100 text-amber-700 group-hover:bg-amber-200",
        shadow: "group-hover:shadow-amber-500/20"
      }
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <section id="portfolio" className="py-20 bg-gradient-to-b from-white to-slate-50 dark:from-slate-800 dark:to-slate-900" aria-labelledby="portfolio-heading">
      <div className="container mx-auto px-4">
        <h2 id="portfolio-heading" className="text-4xl md:text-5xl font-bold text-center mb-16 text-slate-900 dark:text-white">
          Portfolio & Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const isHovered = hoveredIndex === index;
            const accentClasses = getAccentClasses(project.accentColor, isHovered);

            return (
              <a
                key={index}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div
                  className={`h-full bg-white rounded-2xl p-6 border-2 ${accentClasses.border} shadow-lg ${accentClasses.shadow} transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1`}
                >
                  {/* Gradient Header */}
                  <div className={`h-2 w-full bg-gradient-to-r ${project.gradient} rounded-full mb-6 transform transition-all duration-300 group-hover:scale-105`} />

                  {/* Category Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`px-3 py-1 text-xs font-semibold rounded-full ${accentClasses.badge} transition-all duration-300 transform group-hover:scale-105`}
                    >
                      {project.category}
                    </span>
                    <ExternalLink
                      className={`w-5 h-5 text-slate-400 group-hover:text-${project.accentColor}-600 transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-12`}
                    />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:bg-gradient-to-r group-hover:from-slate-900 group-hover:to-slate-600 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-600 text-sm leading-relaxed line-clamp-4 group-hover:text-slate-700 transition-colors duration-300">
                    {project.description}
                  </p>

                  {/* Interactive Footer */}
                  <div className="mt-6 pt-4 border-t border-slate-100 group-hover:border-slate-200 transition-colors duration-300">
                    <div className="flex items-center gap-2 text-sm font-medium text-slate-500 group-hover:text-slate-900 transition-colors duration-300">
                      <span className="transform group-hover:translate-x-1 transition-transform duration-300">
                        Visit website
                      </span>
                      <span className="transform group-hover:translate-x-2 transition-transform duration-300">
                        →
                      </span>
                    </div>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-gradient-to-r from-slate-50 to-blue-50 rounded-2xl px-8 py-6 border border-slate-200">
            <p className="text-slate-700 text-lg">
              <span className="font-semibold text-slate-900">All projects</span> focus on providing valuable information and support to air travelers
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}