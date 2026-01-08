import { useState, useMemo } from "react";
import { Briefcase, MapPin, Calendar, ChevronDown, ExternalLink, ChevronRight } from "lucide-react";

interface ExperienceItemProps {
  title: string;
  company: string;
  companyUrl?: string;
  location: string;
  period: string;
  responsibilities: string[];
  highlights?: string[];
}

interface ExperienceCardProps extends ExperienceItemProps {
  isExpanded: boolean;
  onToggle: () => void;
}

function ExperienceCard({
  title,
  company,
  companyUrl,
  location,
  period,
  responsibilities,
  highlights,
  isExpanded,
  onToggle,
}: ExperienceCardProps) {
  const hasMoreContent = responsibilities.length > 3 || (highlights && highlights.length > 0);

  return (
    <div className="group bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-xl hover:shadow-2xl border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-cyan-600 transition-all duration-500 hover:scale-[1.02]">
      <div className="flex items-start gap-6">
        <div className="flex-shrink-0">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:scale-110 group-hover:shadow-blue-500/50 transition-all duration-300">
            <Briefcase className="w-8 h-8 text-white" />
          </div>
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-700 dark:group-hover:text-cyan-400 transition-colors">
            {title}
          </h3>
          
          {companyUrl ? (
            <a
              href={companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xl text-blue-600 dark:text-cyan-400 font-semibold mb-2 inline-flex items-center gap-2 hover:underline group/link"
            >
              {company}
              <ExternalLink className="w-4 h-4 opacity-0 group-hover/link:opacity-100 transition-opacity" />
            </a>
          ) : (
            <p className="text-xl text-blue-600 dark:text-cyan-400 font-semibold mb-2">
              {company}
            </p>
          )}
          
          <div className="flex flex-wrap items-center gap-4 text-slate-600 dark:text-slate-400 mb-6">
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-500 dark:text-cyan-500" />
              {location}
            </span>
            <span className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-blue-500 dark:text-cyan-500" />
              {period}
            </span>
          </div>

          <div className="space-y-3">
            <ul className="space-y-2">
              {responsibilities.slice(0, isExpanded ? undefined : 3).map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
                  <ChevronRight className="w-5 h-5 text-blue-600 dark:text-cyan-500 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {isExpanded && highlights && highlights.length > 0 && (
              <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Key Highlights:</h4>
                <ul className="space-y-2">
                  {highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
                      <ChevronRight className="w-5 h-5 text-cyan-600 dark:text-cyan-400 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {hasMoreContent && (
              <button
                onClick={onToggle}
                className="mt-4 text-blue-600 dark:text-cyan-400 font-semibold hover:underline flex items-center gap-2 transition-all"
              >
                {isExpanded ? "Show less" : "Show more"}
                <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Experience() {
  const [isYearDropdownOpen, setIsYearDropdownOpen] = useState(false);
  const [expandedCards, setExpandedCards] = useState<Set<number>>(new Set());
  const [selectedYearRange, setSelectedYearRange] = useState<string>("all");
  const [selectedYear, setSelectedYear] = useState<number | null>(null);

  const experiences: ExperienceItemProps[] = [
    {
      title: "Founder",
      company: "ClaimWinger.com",
      companyUrl: "https://claimwinger.com",
      location: "Warsaw, Poland",
      period: "Dec 2025 - Present",
      responsibilities: [
        "Founded and launched ClaimWinger.com, a platform helping air passengers claim compensation for flight disruptions",
        "Developed comprehensive go-to-market strategy and brand positioning in the competitive flight compensation market",
        "Established partnerships with legal experts and aviation authorities to ensure compliance and service quality",
        "Implemented automated claim processing systems to streamline customer experience and operational efficiency",
        "Built brand awareness through targeted digital marketing campaigns and customer success stories"
      ]
    },
    {
      title: "SEM Manager",
      company: "Performics",
      location: "Warsaw, Poland",
      period: "Mar 2025 - Jan 2026",
      responsibilities: [
        "Leading SEM strategies and campaign execution for major retail and e-commerce clients",
        "Managing substantial advertising budgets with focus on ROI optimization and performance growth",
        "Implementing advanced bidding strategies and automation solutions using Google Ads and Microsoft Advertising",
        "Conducting in-depth market analysis and competitive research to identify growth opportunities",
        "Mentoring junior team members and establishing best practices for campaign management"
      ]
    },
    {
      title: "CMO",
      company: "Skycop.com",
      companyUrl: "https://skycop.com",
      location: "Vilnius, Lithuania",
      period: "Aug 2024 - Feb 2025",
      responsibilities: [
        "Directed comprehensive marketing strategy for a leading flight compensation service across multiple European markets",
        "Managed €2M+ annual marketing budget, optimizing allocation across digital channels for maximum customer acquisition",
        "Led cross-functional team of 12+ marketing professionals including SEM, SEO, Content, and CRM specialists",
        "Implemented data-driven approach to campaign optimization, resulting in 40% improvement in cost per acquisition",
        "Spearheaded rebranding initiative and go-to-market strategy for new product launches"
      ],
      highlights: [
        "Achieved 156% year-over-year growth in organic traffic through strategic SEO initiatives",
        "Reduced customer acquisition costs by 35% while maintaining conversion quality",
        "Successfully launched campaigns in 5 new markets, expanding company's European presence"
      ]
    },
    {
      title: "Senior SEM Manager",
      company: "AirHelp",
      companyUrl: "https://airhelp.com",
      location: "Gdańsk, Poland",
      period: "Sep 2022 - Aug 2024",
      responsibilities: [
        "Managed €1.5M+ monthly SEM budget across 15+ markets in Europe, US, and APAC regions",
        "Developed and executed comprehensive paid search strategies for flight compensation services",
        "Led team of 4 SEM specialists, providing guidance on campaign optimization and best practices",
        "Implemented advanced tracking and attribution models to measure campaign effectiveness across customer journey",
        "Collaborated with Product and Tech teams to optimize landing pages and conversion funnels"
      ],
      highlights: [
        "Increased paid search conversions by 65% year-over-year while maintaining target CPA",
        "Pioneered automated bidding strategies that improved campaign efficiency by 45%",
        "Successfully scaled operations to new markets, generating $3M+ in incremental revenue"
      ]
    },
    {
      title: "Business Owner",
      company: "Costa Blanca",
      location: "Alicante, Spain",
      period: "Mar 2022 - Dec 2025",
      responsibilities: [
        "Founded and operated hospitality business in Costa Blanca region, managing all aspects of business operations",
        "Developed comprehensive marketing and customer acquisition strategies for tourism industry",
        "Implemented digital presence including website, booking systems, and online reputation management",
        "Managed financial operations, vendor relationships, and regulatory compliance",
        "Created memorable guest experiences through attention to detail and personalized service"
      ]
    },
    {
      title: "Performance Manager",
      company: "Wavemaker",
      location: "Warsaw, Poland",
      period: "Jan 2021 - Sep 2022",
      responsibilities: [
        "Led performance marketing initiatives for major automotive and FMCG brands including Škoda and Unilever",
        "Managed combined budget of €500K+ monthly across Google Ads, Facebook Ads, and programmatic channels",
        "Developed integrated performance strategies aligned with brand objectives and business KPIs",
        "Conducted regular performance reviews and optimization workshops with client stakeholders",
        "Implemented advanced analytics and reporting frameworks to demonstrate campaign impact"
      ],
      highlights: [
        "Delivered 120% increase in qualified leads for automotive client through strategic campaign restructuring",
        "Achieved 40% reduction in cost per acquisition for FMCG brands while scaling campaign reach"
      ]
    },
    {
      title: "Digital Coordinator",
      company: "MediaCom",
      location: "Warsaw, Poland",
      period: "Jun 2019 - Dec 2020",
      responsibilities: [
        "Coordinated digital campaigns for premium brands including P&G, Jeronimo Martins, and MediaMarktSaturn",
        "Managed day-to-day execution of search, display, and social media advertising campaigns",
        "Collaborated with creative and strategy teams to develop integrated campaign approaches",
        "Monitored campaign performance and provided optimization recommendations to senior management",
        "Maintained strong client relationships through regular reporting and strategic consultation"
      ]
    },
    {
      title: "Digital Specialist",
      company: "MediaCom",
      location: "Warsaw, Poland",
      period: "Oct 2018 - May 2019",
      responsibilities: [
        "Executed digital advertising campaigns across search and display channels for leading brands",
        "Supported senior team members in campaign setup, monitoring, and optimization activities",
        "Conducted competitive analysis and market research to inform campaign strategies",
        "Prepared performance reports and presentations for client meetings",
        "Stayed current with digital advertising trends and platform updates"
      ]
    },
    {
      title: "Specjalista SEM",
      company: "MBridge",
      location: "Warsaw, Poland",
      period: "Jan 2018 - Jul 2018",
      responsibilities: [
        "Managed SEM campaigns for Smyk.com, Poland's leading children's products retailer",
        "Optimized campaign structure and bidding strategies to improve ROI and conversion rates",
        "Conducted keyword research and ad copy testing to enhance campaign performance",
        "Monitored daily budgets and pacing to ensure efficient spend allocation",
        "Provided regular performance updates and strategic recommendations to client"
      ]
    },
    {
      title: "SEM Specialist",
      company: "Performance Media",
      location: "Warsaw, Poland",
      period: "Aug 2017 - Dec 2017",
      responsibilities: [
        "Executed search engine marketing campaigns for diverse client portfolio across multiple industries",
        "Implemented campaign tracking and conversion measurement systems",
        "Performed regular account audits and optimization to improve campaign efficiency",
        "Collaborated with account management team to align campaigns with client objectives",
        "Developed expertise in Google Ads platform features and best practices"
      ]
    },
    {
      title: "Google AdWords Specialist",
      company: "Internet Plus",
      location: "Warsaw, Poland",
      period: "May 2016 - Jul 2017",
      responsibilities: [
        "Managed Google AdWords campaigns for small to medium-sized businesses across various sectors",
        "Created campaign structures, ad copy, and landing page recommendations",
        "Monitored campaign performance and implemented optimization strategies",
        "Provided training and support to clients on Google Ads best practices",
        "Built foundational expertise in paid search advertising and digital marketing"
      ]
    }
  ];

  const allYears = useMemo(() => {
    const years = new Set<number>();
    experiences.forEach(exp => {
      const match = exp.period.match(/(\d{4})/g);
      if (match) {
        match.forEach(year => years.add(parseInt(year)));
      }
    });
    return Array.from(years).sort((a, b) => b - a);
  }, []);

  const yearRanges = [
    { label: "All Years", value: "all" },
    { label: "2025-2026", value: "2025-2026" },
    { label: "2022-2024", value: "2022-2024" },
    { label: "2019-2021", value: "2019-2021" },
    { label: "2016-2018", value: "2016-2018" }
  ];

  const filteredExperiences = useMemo(() => {
    if (selectedYear) {
      return experiences.filter(exp => exp.period.includes(selectedYear.toString()));
    }
    
    if (selectedYearRange === "all") {
      return experiences;
    }

    const [startYear, endYear] = selectedYearRange.split("-").map(y => parseInt(y));
    return experiences.filter(exp => {
      const years = exp.period.match(/(\d{4})/g);
      if (!years) return false;
      return years.some(year => {
        const y = parseInt(year);
        return y >= startYear && y <= endYear;
      });
    });
  }, [selectedYear, selectedYearRange]);

  const toggleCard = (index: number) => {
    const newExpanded = new Set(expandedCards);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedCards(newExpanded);
  };

  const handleYearSelect = (year: number) => {
    setSelectedYear(year);
    setSelectedYearRange("all");
    setIsYearDropdownOpen(false);
  };

  const handleRangeSelect = (range: string) => {
    setSelectedYearRange(range);
    setSelectedYear(null);
  };

  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900 relative overflow-hidden" id="experience">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-transparent to-cyan-50/50 dark:from-blue-950/20 dark:via-transparent dark:to-cyan-950/20"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <div className="p-3 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl shadow-lg shadow-blue-500/30">
              <Briefcase className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">Professional Experience</h2>
              <p className="text-slate-600 dark:text-slate-400 mt-1">14+ years in digital marketing and SEM</p>
            </div>
          </div>

          {/* Year Range Buttons - Desktop */}
          <div className="hidden md:flex flex-wrap gap-3 mb-8 justify-center">
            {yearRanges.map((range) => (
              <button
                key={range.value}
                onClick={() => handleRangeSelect(range.value)}
                className={`px-6 py-2.5 rounded-xl font-semibold transition-all ${
                  selectedYearRange === range.value && !selectedYear
                    ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/30 scale-105"
                    : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-cyan-600 hover:scale-105"
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>

          {/* Year Dropdown - Mobile */}
          <div className="md:hidden mb-8">
            <div className="relative">
              <button
                onClick={() => setIsYearDropdownOpen(!isYearDropdownOpen)}
                className={`w-full px-6 py-3 rounded-xl font-semibold transition-all flex items-center justify-between ${
                  selectedYear
                    ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg"
                    : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                }`}
              >
                <span>{selectedYear ? `Year: ${selectedYear}` : "Select Year"}</span>
                <ChevronDown className={`w-5 h-5 transition-transform ${isYearDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {isYearDropdownOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl overflow-hidden z-20 max-h-64 overflow-y-auto">
                  <button
                    onClick={() => {
                      setSelectedYear(null);
                      setIsYearDropdownOpen(false);
                    }}
                    className={`w-full px-6 py-3 text-left hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors ${
                      !selectedYear ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-cyan-400 font-semibold" : "text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    All Years
                  </button>
                  {allYears.map((year) => (
                    <button
                      key={year}
                      onClick={() => handleYearSelect(year)}
                      className={`w-full px-6 py-3 text-left hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors ${
                        selectedYear === year ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-cyan-400 font-semibold" : "text-slate-700 dark:text-slate-300"
                      }`}
                    >
                      {year}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Year Range Buttons - Mobile (smaller) */}
            <div className="flex flex-wrap gap-2 mt-4 justify-center">
              {yearRanges.slice(1).map((range) => (
                <button
                  key={range.value}
                  onClick={() => handleRangeSelect(range.value)}
                  className={`px-4 py-2 text-sm rounded-lg font-semibold transition-all ${
                    selectedYearRange === range.value && !selectedYear
                      ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg"
                      : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                  }`}
                >
                  {range.label}
                </button>
              ))}
            </div>
          </div>

          {/* Timeline - Desktop Only */}
          <div className="hidden md:block mb-12">
            <div className="relative">
              <div className="absolute left-0 right-0 top-1/2 h-1 bg-gradient-to-r from-blue-200 via-cyan-200 to-blue-200 dark:from-blue-900 dark:via-cyan-900 dark:to-blue-900 rounded-full"></div>
              <div className="relative flex justify-between items-center">
                {allYears.map((year) => (
                  <button
                    key={year}
                    onClick={() => {
                      setSelectedYear(year);
                      setSelectedYearRange("all");
                    }}
                    className={`relative transition-all duration-300 ${
                      selectedYear === year
                        ? "scale-125"
                        : "hover:scale-110"
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm transition-all shadow-lg ${
                        selectedYear === year
                          ? "bg-gradient-to-br from-blue-600 to-cyan-600 text-white shadow-blue-500/50 ring-4 ring-blue-200 dark:ring-blue-900"
                          : filteredExperiences.some(exp => exp.period.includes(year.toString()))
                          ? "bg-white dark:bg-slate-800 text-blue-600 dark:text-cyan-400 border-2 border-blue-300 dark:border-cyan-700"
                          : "bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-500"
                      }`}
                    >
                      {year}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {filteredExperiences.map((exp, index) => (
              <ExperienceCard
                key={index}
                {...exp}
                isExpanded={expandedCards.has(index)}
                onToggle={() => toggleCard(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}