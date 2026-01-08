import { useState, useMemo } from "react";
import { Briefcase, MapPin, Calendar, ChevronDown, ChevronUp, ExternalLink } from "lucide-react";

interface ExperienceItemProps {
  title: string;
  company: string;
  companyUrl?: string;
  location: string;
  period: string;
  startYear: number;
  endYear: number;
  responsibilities: string[];
}

function ExperienceItem({ title, company, companyUrl, location, period, responsibilities }: ExperienceItemProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const displayedResponsibilities = isExpanded ? responsibilities : responsibilities.slice(0, 3);

  return (
    <div className="group bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl border border-slate-200 hover:border-blue-300 transition-all duration-500">
      <div className="flex items-start gap-6">
        <div className="flex-shrink-0">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform duration-300">
            <Briefcase className="w-8 h-8 text-white" />
          </div>
        </div>
        
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-blue-700 transition-colors">
            {title}
          </h3>
          <div className="flex items-center gap-2 mb-1">
            {companyUrl ? (
              <a 
                href={companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg text-blue-600 font-semibold hover:text-blue-700 flex items-center gap-1.5 group/link"
              >
                {company}
                <ExternalLink className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
              </a>
            ) : (
              <p className="text-lg text-blue-600 font-semibold">{company}</p>
            )}
          </div>
          <div className="flex flex-wrap gap-4 text-slate-600 mb-4">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-blue-500" />
              {location}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-blue-500" />
              {period}
            </span>
          </div>
          
          <ul className="space-y-2.5 mb-4">
            {displayedResponsibilities.map((responsibility, index) => (
              <li key={index} className="flex items-start gap-3 text-slate-700 leading-relaxed">
                <span className="text-blue-600 mt-1.5 flex-shrink-0 font-bold">•</span>
                <span>{responsibility}</span>
              </li>
            ))}
          </ul>

          {responsibilities.length > 3 && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold transition-all hover:gap-3 group/btn"
            >
              {isExpanded ? (
                <>
                  <ChevronUp className="w-5 h-5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  Show less
                </>
              ) : (
                <>
                  <ChevronDown className="w-5 h-5 group-hover/btn:translate-y-0.5 transition-transform" />
                  Show {responsibilities.length - 3} more
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function Experience() {
  const experiences: ExperienceItemProps[] = [
    {
      title: "Founder",
      company: "ClaimWinger.com",
      companyUrl: "https://claimwinger.com",
      location: "Warsaw, Poland",
      period: "Dec 2025 - Present",
      startYear: 2025,
      endYear: 2026,
      responsibilities: [
        "Founded and launched ClaimWinger.com, an innovative platform helping air passengers claim compensation for flight disruptions.",
        "Developed comprehensive digital marketing strategy combining SEO, SEM, and content marketing to drive customer acquisition.",
        "Built scalable customer acquisition processes leveraging data-driven insights and conversion optimization techniques.",
        "Established strategic partnerships with airlines and legal service providers to streamline the claims process.",
        "Implemented automated claim processing workflows that significantly reduced processing time and improved customer satisfaction.",
        "Created compelling brand positioning that differentiates ClaimWinger in the competitive flight compensation market."
      ]
    },
    {
      title: "SEM Manager",
      company: "Performics",
      location: "Warsaw, Poland",
      period: "Mar 2025 - Jan 2026",
      startYear: 2025,
      endYear: 2026,
      responsibilities: [
        "Led global SEM team to manage paid search campaigns across Google and Bing with measurable results.",
        "Developed SEM strategies that significantly increased campaign ROI through bid and keyword optimization.",
        "Collaborated with cross-functional teams to align search initiatives with broader digital marketing goals.",
        "Implemented performance reporting and A/B tests to improve click-through and conversion metrics.",
        "Fostered strong partnerships with creative teams to produce compelling ad content, resulting in elevated engagement and conversion rates.",
        "Analyzed performance metrics to refine targeting parameters, leading to optimized ad spend and increased campaign efficiency.",
        "Mentored junior team members on SEM best practices, fostering a culture of learning and continuous improvement within the team.",
        "Mentored team members in advanced SEM techniques, fostering a collaborative environment that enhanced knowledge sharing and skill development.",
        "Conducted in-depth market analysis to identify emerging trends, enabling data-driven adjustments to campaign strategies and maximizing ROI."
      ]
    },
    {
      title: "Chief Marketing Officer",
      company: "Skycop.com",
      location: "Vilnius, Lithuania (remotely)",
      period: "Aug 2024 - Feb 2025",
      startYear: 2024,
      endYear: 2025,
      responsibilities: [
        "Led an international marketing team to execute global campaigns delivering measurable results across channels.",
        "Developed and executed a strategic marketing roadmap aligned with company objectives and growth targets.",
        "Built cross-functional processes that improved campaign coordination and reduced time-to-launch significantly.",
        "Mentored team members and implemented career development plans that raised team performance and retention.",
        "Optimized channel mix and budget allocation to drive measurable increases in brand reach and conversion.",
        "Implemented data-driven campaigns, achieving measurable improvements in customer acquisition and retention, enhancing overall ROI.",
        "Analyzed market trends and consumer behavior, informing targeted initiatives that significantly elevated market share and competitive advantage.",
        "Mentored team members to enhance their skills and foster a culture of continuous improvement, leading to noticeable gains in productivity and morale."
      ]
    },
    {
      title: "Senior SEM Manager",
      company: "AirHelp",
      location: "Barcelona, Spain",
      period: "Sep 2022 - Aug 2024",
      startYear: 2022,
      endYear: 2024,
      responsibilities: [
        "Managed SEM campaigns across European and global markets optimizing budget allocation for measurable results.",
        "Developed and executed search marketing strategies that significantly increased website traffic and conversions.",
        "Led and mentored a cross-functional SEM team to improve campaign efficiency and delivery.",
        "Implemented advanced analytics and reporting to identify performance gaps and improve ROI.",
        "Developed a comprehensive keyword strategy, enhancing ad visibility and driving substantial growth in click-through rates.",
        "Spearheaded initiatives to optimize ad spend, achieving noticeable gains in campaign effectiveness and maximizing ROI across diverse markets.",
        "Fostered strong partnerships with creative teams to align messaging, resulting in cohesive campaigns that resonated with target audiences."
      ]
    },
    {
      title: "Business Owner",
      company: "Costa Blanca Digital Marketing Sociedad Limitad",
      location: "Orihuela Costa, Spain",
      period: "Mar 2022 - Dec 2025",
      startYear: 2022,
      endYear: 2025,
      responsibilities: [
        "Led digital marketing campaigns delivering measurable results across SEO, paid ads, and content strategies.",
        "Established client acquisition processes that significantly increased recurring revenue.",
        "Managed project timelines and budgets to ensure on-time delivery and improved cost efficiency.",
        "Implemented performance tracking and reporting that clarified ROI and guided strategy adjustments."
      ]
    },
    {
      title: "Performance Manager",
      company: "Wavemaker",
      location: "Warsaw, Poland (remotely)",
      period: "Jan 2021 - Sep 2022",
      startYear: 2021,
      endYear: 2022,
      responsibilities: [
        "Led a five-member team to manage IKEA accounts, improving campaign delivery and coordination.",
        "Implemented an omnichannel performance strategy that produced measurable results across search and social channels.",
        "Optimized Google Ads, Bing Ads, and social campaigns to increase revenue and conversion efficiency.",
        "Analyzed campaign data to identify optimization opportunities and improve overall ROI.",
        "Implemented data-driven strategies to optimize performance, achieving substantial improvements in campaign effectiveness and client satisfaction.",
        "Orchestrated successful presentations to stakeholders, securing buy-in for key initiatives that strengthened overall campaign strategies.",
        "Coordinated with creative teams to enhance ad content, fostering a unified approach that elevated brand messaging and client satisfaction.",
        "Utilized advanced metrics analysis to refine targeting strategies, leading to noticeable gains in audience reach and conversion rates."
      ]
    },
    {
      title: "Digital Coordinator, SEM&Social Consultant",
      company: "MediaCom",
      location: "Warsaw, Poland",
      period: "Jun 2019 - Dec 2020",
      startYear: 2019,
      endYear: 2020,
      responsibilities: [
        "Coordinated digital campaigns for Shell, Coca-Cola, Peugeot, Citroën, and DS Automobiles improving campaign efficiency with measurable results.",
        "Developed targeted SEM and social strategies that increased client engagement and conversion rates.",
        "Prepared persuasive client presentations that secured new business wins and strengthened client relationships.",
        "Optimized campaign setups and bidding tactics to reduce wasted spend and improve ROI.",
        "Collaborated with cross-functional teams to resolve campaign performance issues and enhance reporting accuracy.",
        "Analyzed campaign data to extract actionable insights, leading to optimized performance and substantial improvements in client KPIs.",
        "Fostered strong partnerships with clients, enhancing communication and ensuring alignment on project goals for successful outcomes.",
        "Mentored junior team members, cultivating a collaborative environment that nurtured their professional growth and skill development.",
        "Streamlined digital campaign processes to enhance efficiency, resulting in marked gains in client satisfaction and increased retention.",
        "Conducted in-depth analysis of campaign metrics, providing actionable insights that drove measurable improvements in overall performance.",
        "Fostered teamwork by coordinating with creative and analytics teams, ensuring alignment on project objectives and timely execution."
      ]
    },
    {
      title: "Digital Specialist, SEM&Social Consultant",
      company: "MediaCom",
      location: "Warsaw, Poland",
      period: "Oct 2018 - May 2019",
      startYear: 2018,
      endYear: 2019,
      responsibilities: [
        "Engineered SEA and social media strategies for Peugeot, Citroën, and DS Automobiles that significantly boosted client engagement and ROI.",
        "Conducted detailed data analysis, driving strategic adjustments.",
        "Evaluated campaign performance metrics to identify trends, resulting in targeted adjustments that enhanced client satisfaction and engagement.",
        "Implemented innovative SEM strategies, achieving substantial improvements in click-through rates and overall campaign effectiveness.",
        "Partnered with creative teams to develop compelling content, fostering alignment that strengthened brand messaging and audience connection.",
        "Maintained a proactive approach to client communication, ensuring transparency and fostering strong relationships throughout project lifecycles.",
        "Spearheaded comprehensive social media audits, uncovering actionable insights that led to measurable improvements in audience targeting and engagement."
      ]
    },
    {
      title: "Specjalista ds. SEM",
      company: "MBridge - Marketing Experts",
      location: "Warsaw, Poland",
      period: "Jan 2018 - Jul 2018",
      startYear: 2018,
      endYear: 2018,
      responsibilities: [
        "Set up and structured SEA and GDN campaigns for smyk.com (Poland's largest e-commerce platform for children's accessories) and other e-commerce clients to improve ad delivery efficiency.",
        "Configured and launched paid social campaigns that delivered measurable results against client KPIs.",
        "Optimized campaign settings and bids to reduce cost per conversion and increase conversion volume.",
        "Coordinated with clients to align targeting and creatives, resolving campaign performance issues promptly.",
        "Executed targeted digital advertising strategies for clients, enhancing brand visibility and leading to noticeable increases in online engagement.",
        "Analyzed campaign performance metrics, providing actionable insights that informed optimization efforts and improved ROI on marketing spend.",
        "Developed and implemented advanced SEA and GDN structures, streamlining processes and maximizing ad reach for diverse client needs.",
        "Partnered with cross-functional teams to align marketing initiatives, fostering a unified approach that strengthened client relationships.",
        "Provided ongoing client support, addressing inquiries and ensuring campaign alignment with their business objectives."
      ]
    },
    {
      title: "SEM Specialist / Maximizer",
      company: "Performance Media",
      location: "Warsaw, Poland",
      period: "Aug 2017 - Dec 2017",
      startYear: 2017,
      endYear: 2017,
      responsibilities: [
        "Managed SEA and GDN campaigns for Geberit and Tefal, optimizing bids and targeting for better ad relevance.",
        "Analyzed campaign performance metrics to guide daily adjustments and improve conversion outcomes.",
        "Reduced wasted ad spend through keyword pruning and negative keyword lists, producing measurable results.",
        "Collaborated with clients to align campaign goals with business objectives and report on progress.",
        "Developed targeted keyword strategies to improve ad visibility, leading to measurable increases in click-through rates and client engagement.",
        "Streamlined campaign reporting processes, enhancing data accessibility and delivering actionable insights that drove client satisfaction.",
        "Partnered with creative teams to design compelling ad content, resulting in improved conversion rates and stronger brand messaging.",
        "Integrated automation tools for bid management, reducing manual tasks and allowing for more strategic campaign optimizations."
      ]
    },
    {
      title: "Google AdWords Specialist",
      company: "Internet Plus",
      location: "Poznań, Poland",
      period: "May 2016 - Jul 2017",
      startYear: 2016,
      endYear: 2017,
      responsibilities: [
        "Implemented targeted AdWords campaigns increasing client click-through effectiveness with measurable results.",
        "Optimized keyword bidding and negative keyword lists to reduce wasted spend and improve conversion rates.",
        "Developed cross-platform performance reports enabling data-driven strategy adjustments for clients.",
        "Analyzed campaign metrics to identify issues and applied fixes that improved campaign efficiency.",
        "Executed PPC campaigns across multiple platforms, achieving measurable improvements in client ROI and boosting overall campaign effectiveness.",
        "Enhanced client campaign strategies through comprehensive performance tracking and analysis, leading to data-driven adjustments and optimized ad spend.",
        "Developed targeted ad copy tailored to audience insights, resulting in increased engagement rates and enhanced brand visibility.",
        "Fostered strong relationships with clients to ensure alignment on campaign goals, driving substantial improvements in client satisfaction and retention.",
        "Maintained meticulous records of campaign performance metrics, enabling informed decision-making and timely strategy adjustments.",
        "Spearheaded data-driven PPC strategies that enhanced client ROI and significantly boosted campaign effectiveness across multiple platforms."
      ]
    }
  ];

  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [selectedRange, setSelectedRange] = useState<string>("all");

  const allYears = useMemo(() => {
    const years = new Set<number>();
    experiences.forEach(exp => {
      for (let year = exp.startYear; year <= exp.endYear; year++) {
        years.add(year);
      }
    });
    return Array.from(years).sort((a, b) => a - b);
  }, []);

  const filteredExperiences = useMemo(() => {
    if (selectedYear !== null) {
      return experiences.filter(exp => 
        selectedYear >= exp.startYear && selectedYear <= exp.endYear
      );
    }

    if (selectedRange === "2022-2026") {
      return experiences.filter(exp => exp.startYear >= 2022);
    } else if (selectedRange === "2019-2021") {
      return experiences.filter(exp => 
        (exp.startYear >= 2019 && exp.startYear <= 2021) || 
        (exp.endYear >= 2019 && exp.endYear <= 2021)
      );
    } else if (selectedRange === "2016-2018") {
      return experiences.filter(exp => exp.endYear <= 2018);
    }

    return experiences;
  }, [selectedYear, selectedRange, experiences]);

  const handleYearClick = (year: number) => {
    setSelectedYear(selectedYear === year ? null : year);
    setSelectedRange("all");
  };

  const handleRangeClick = (range: string) => {
    setSelectedRange(range);
    setSelectedYear(null);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 via-white to-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <div className="p-3 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl shadow-lg shadow-blue-500/30">
              <Briefcase className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900">Professional Experience</h2>
              <p className="text-slate-600 mt-1">10+ years in digital marketing leadership</p>
            </div>
          </div>

          <div className="mb-16 bg-white rounded-3xl p-8 shadow-xl border border-slate-200">
            <h3 className="text-xl font-semibold text-slate-900 mb-8 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-600"></span>
              Career Timeline
            </h3>
            
            <div className="flex gap-3 mb-10 flex-wrap">
              <button
                onClick={() => handleRangeClick("all")}
                className={`px-5 py-2.5 rounded-xl font-medium transition-all ${
                  selectedRange === "all" && selectedYear === null
                    ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/30 scale-105"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200 hover:scale-105"
                }`}
              >
                All Time
              </button>
              <button
                onClick={() => handleRangeClick("2022-2026")}
                className={`px-5 py-2.5 rounded-xl font-medium transition-all ${
                  selectedRange === "2022-2026"
                    ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/30 scale-105"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200 hover:scale-105"
                }`}
              >
                2022-2026
              </button>
              <button
                onClick={() => handleRangeClick("2019-2021")}
                className={`px-5 py-2.5 rounded-xl font-medium transition-all ${
                  selectedRange === "2019-2021"
                    ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/30 scale-105"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200 hover:scale-105"
                }`}
              >
                2019-2021
              </button>
              <button
                onClick={() => handleRangeClick("2016-2018")}
                className={`px-5 py-2.5 rounded-xl font-medium transition-all ${
                  selectedRange === "2016-2018"
                    ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/30 scale-105"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200 hover:scale-105"
                }`}
              >
                2016-2018
              </button>
            </div>

            <div className="relative py-8">
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-200 via-blue-300 to-blue-200 -translate-y-1/2 rounded-full"></div>
              <div className="relative flex justify-between items-center px-2">
                {allYears.map((year) => {
                  const isActive = experiences.some(exp => 
                    year >= exp.startYear && year <= exp.endYear
                  );
                  const isSelected = selectedYear === year;
                  
                  return (
                    <button
                      key={year}
                      onClick={() => handleYearClick(year)}
                      className={`relative z-10 transition-all duration-300 ${
                        isSelected
                          ? "scale-125"
                          : "hover:scale-110"
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-full transition-all duration-300 ${
                          isSelected
                            ? "bg-gradient-to-br from-blue-600 to-cyan-600 ring-4 ring-blue-200 shadow-lg shadow-blue-500/50"
                            : isActive
                            ? "bg-gradient-to-br from-blue-500 to-cyan-500 hover:ring-2 hover:ring-blue-200 shadow-md"
                            : "bg-slate-300 hover:bg-slate-400 shadow-sm"
                        }`}
                      ></div>
                      <span
                        className={`absolute top-8 left-1/2 -translate-x-1/2 text-sm font-semibold whitespace-nowrap transition-all ${
                          isSelected
                            ? "text-blue-700 scale-110"
                            : isActive
                            ? "text-blue-600"
                            : "text-slate-500"
                        }`}
                      >
                        {year}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-12 text-center bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-6">
              <p className="text-slate-700">
                Showing <span className="font-bold text-blue-700 text-xl">{filteredExperiences.length}</span> of <span className="font-semibold">{experiences.length}</span> positions
                {selectedYear && <span className="text-blue-600 font-semibold"> for {selectedYear}</span>}
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {filteredExperiences.map((experience, index) => (
              <ExperienceItem
                key={index}
                {...experience}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}