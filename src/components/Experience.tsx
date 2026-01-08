import { Briefcase, Calendar } from "lucide-react";

interface ExperienceItemProps {
  title: string;
  company: string;
  location: string;
  period: string;
  responsibilities: string[];
}

function ExperienceItem({ title, company, location, period, responsibilities }: ExperienceItemProps) {
  return (
    <div className="relative pl-8 pb-12 border-l-2 border-blue-200 last:pb-0">
      <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-600 border-4 border-white shadow-lg"></div>
      
      <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-slate-100">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-2">
          <div>
            <h3 className="text-2xl font-bold text-slate-900">{title}</h3>
            <p className="text-lg text-blue-600 font-medium">{company}</p>
            <p className="text-slate-600">{location}</p>
          </div>
          <div className="flex items-center gap-2 text-slate-500 bg-slate-50 px-4 py-2 rounded-lg self-start md:self-auto">
            <Calendar className="w-4 h-4" />
            <span className="font-medium">{period}</span>
          </div>
        </div>
        
        <ul className="space-y-2">
          {responsibilities.map((item, index) => (
            <li key={index} className="flex gap-3 text-slate-700">
              <span className="text-blue-600 font-bold mt-1">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Experience() {
  const experiences = [
    {
      title: "SEM Manager",
      company: "Performics",
      location: "Warsaw, Poland",
      period: "Mar 2025 - Jan 2026",
      responsibilities: [
        "Led global SEM team to manage paid search campaigns across Google and Bing with measurable results.",
        "Developed SEM strategies that significantly increased campaign ROI through bid and keyword optimization.",
        "Collaborated with cross-functional teams to align search initiatives with broader digital marketing goals.",
        "Implemented performance reporting and A/B tests to improve click-through and conversion metrics.",
        "Fostered strong partnerships with creative teams to produce compelling ad content, resulting in elevated engagement and conversion rates.",
        "Analyzed performance metrics to refine targeting parameters, leading to optimized ad spend and increased campaign efficiency.",
        "Mentored team members in advanced SEM techniques, fostering a collaborative environment that enhanced knowledge sharing and skill development.",
        "Conducted in-depth market analysis to identify emerging trends, enabling data-driven adjustments to campaign strategies and maximizing ROI."
      ]
    },
    {
      title: "Business Owner",
      company: "Costa Blanca Digital Marketing Sociedad Limitad",
      location: "Orihuela Costa, Spain",
      period: "Mar 2022 - Dec 2025",
      responsibilities: [
        "Led digital marketing campaigns delivering measurable results across SEO, paid ads, and content strategies.",
        "Established client acquisition processes that significantly increased recurring revenue.",
        "Managed project timelines and budgets to ensure on-time delivery and improved cost efficiency.",
        "Implemented performance tracking and reporting that clarified ROI and guided strategy adjustments."
      ]
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
            <Briefcase className="w-10 h-10 text-blue-600" />
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
              Professional Experience
            </h2>
          </div>
          
          <div className="space-y-0">
            {experiences.map((exp, index) => (
              <ExperienceItem key={index} {...exp} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}