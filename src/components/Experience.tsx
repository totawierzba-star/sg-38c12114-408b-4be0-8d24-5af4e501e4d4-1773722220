import { Briefcase, Calendar } from "lucide-react";
import { useState, useMemo } from "react";

interface ExperienceItemProps {
  title: string;
  company: string;
  location: string;
  period: string;
  responsibilities?: string[];
  highlights?: string[];
  startYear: number;
  endYear: number;
}

function ExperienceItem({ title, company, location, period, responsibilities, highlights }: ExperienceItemProps) {
  const items = responsibilities || highlights || [];
  
  return (
    <div className="group relative bg-white rounded-2xl p-8 shadow-lg border border-slate-200 hover:shadow-2xl hover:border-blue-400 transition-all duration-300 hover:-translate-y-1">
      <div className="absolute -left-4 top-8 w-8 h-8 bg-blue-600 rounded-full border-4 border-white shadow-lg group-hover:scale-110 transition-transform"></div>
      
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
            {title}
          </h3>
          <p className="text-lg text-blue-600 font-semibold mb-1">{company}</p>
          <p className="text-slate-600">{location}</p>
        </div>
        
        <div className="flex items-center gap-2 text-slate-600 bg-slate-50 px-4 py-2 rounded-lg">
          <Calendar className="w-4 h-4" />
          <span className="font-medium">{period}</span>
        </div>
      </div>

      <div className="space-y-3">
        {items.map((item, index) => (
          <div key={index} className="flex items-start gap-3 group/item">
            <div className="flex-shrink-0 w-2 h-2 bg-blue-600 rounded-full mt-2 group-hover/item:scale-150 transition-transform"></div>
            <p className="text-slate-700 leading-relaxed">{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

interface TimelineFilterProps {
  years: number[];
  selectedRange: [number, number];
  onRangeChange: (range: [number, number]) => void;
  totalPositions: number;
  filteredCount: number;
}

function TimelineFilter({ years, selectedRange, onRangeChange, totalPositions, filteredCount }: TimelineFilterProps) {
  const [startYear, endYear] = selectedRange;
  
  const timeRanges = [
    { label: "All Time", range: [years[0], years[years.length - 1]] as [number, number] },
    { label: "2022-2024", range: [2022, 2024] as [number, number] },
    { label: "2019-2021", range: [2019, 2021] as [number, number] },
    { label: "2016-2018", range: [2016, 2018] as [number, number] },
  ];

  return (
    <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 rounded-2xl p-8 mb-12 shadow-xl">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="flex-1">
          <h3 className="text-white text-2xl font-bold mb-2">Filter by Timeline</h3>
          <p className="text-blue-200">
            Showing {filteredCount} of {totalPositions} positions
          </p>
        </div>

        <div className="flex flex-wrap gap-3 justify-center lg:justify-end">
          {timeRanges.map((range) => {
            const isActive = startYear === range.range[0] && endYear === range.range[1];
            return (
              <button
                key={range.label}
                onClick={() => onRangeChange(range.range)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-500/50 scale-105"
                    : "bg-white/10 text-white hover:bg-white/20 hover:scale-105"
                }`}
              >
                {range.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 relative">
        <div className="flex items-center justify-between mb-4">
          {years.map((year, index) => {
            const isInRange = year >= startYear && year <= endYear;
            return (
              <div key={year} className="flex flex-col items-center">
                <button
                  onClick={() => {
                    if (year < startYear) {
                      onRangeChange([year, endYear]);
                    } else if (year > endYear) {
                      onRangeChange([startYear, year]);
                    }
                  }}
                  className={`w-4 h-4 rounded-full transition-all duration-300 cursor-pointer hover:scale-150 ${
                    isInRange ? "bg-blue-400 shadow-lg shadow-blue-400/50" : "bg-white/30"
                  }`}
                />
                <span className={`mt-2 text-sm font-medium transition-colors ${
                  isInRange ? "text-white" : "text-blue-200"
                }`}>
                  {year}
                </span>
              </div>
            );
          })}
        </div>
        
        <div className="relative h-1 bg-white/20 rounded-full overflow-hidden">
          <div
            className="absolute h-full bg-gradient-to-r from-blue-400 to-blue-600 transition-all duration-500 shadow-lg"
            style={{
              left: `${((startYear - years[0]) / (years[years.length - 1] - years[0])) * 100}%`,
              width: `${((endYear - startYear) / (years[years.length - 1] - years[0])) * 100}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
}

export function Experience() {
  const experiences: ExperienceItemProps[] = [
    {
      title: "Analityk SEM",
      company: "RTB House",
      location: "Warsaw, Poland",
      period: "Jan 2024 - Present",
      startYear: 2024,
      endYear: 2026,
      responsibilities: [
        "Leading cross-functional initiatives to design scalable SEM strategies that align with global business objectives.",
        "Analyzing complex datasets to identify trends and opportunities, driving strategic decisions that improve campaign performance.",
        "Collaborating with international teams to ensure consistent execution of paid search campaigns across multiple markets.",
        "Championing best practices in SEM, fostering knowledge sharing and continuous improvement within the organization.",
        "Partnering with product and analytics teams to integrate advanced tracking and attribution models, enhancing measurement accuracy.",
        "Mentoring team members on advanced SEM techniques, contributing to a culture of innovation and professional growth."
      ]
    },
    {
      title: "SEM Team Lead",
      company: "dentsu",
      location: "Warsaw, Poland",
      period: "Sep 2022 - Dec 2023",
      startYear: 2022,
      endYear: 2023,
      responsibilities: [
        "Led a team of SEM specialists, fostering collaboration and driving exceptional campaign results for diverse clients.",
        "Developed comprehensive SEM strategies that balanced performance goals with brand positioning, ensuring alignment with client objectives.",
        "Analyzed campaign data to uncover insights, guiding strategic pivots that enhanced ROI and client satisfaction.",
        "Cultivated strong client relationships through transparent communication and proactive problem-solving.",
        "Implemented training programs to elevate team capabilities, resulting in improved campaign quality and efficiency.",
        "Collaborated with cross-functional teams to integrate SEM efforts with broader marketing initiatives, creating cohesive customer experiences.",
        "Spearheaded the adoption of new tools and technologies, streamlining workflows and enhancing team productivity."
      ]
    },
    {
      title: "Performance Marketing Manager",
      company: "Nationale-Nederlanden",
      location: "Warsaw, Poland",
      period: "Sep 2021 - Sep 2022",
      startYear: 2021,
      endYear: 2022,
      responsibilities: [
        "Strategized and executed comprehensive performance marketing campaigns, achieving measurable improvements in customer acquisition and retention.",
        "Managed substantial budgets, optimizing spend allocation to maximize ROI across paid search, display, and social channels.",
        "Conducted in-depth analysis of marketing data, translating insights into actionable strategies that drove business growth.",
        "Collaborated with product and sales teams to align marketing initiatives with business priorities, enhancing cross-functional synergy.",
        "Fostered relationships with external partners and agencies, ensuring seamless campaign execution and alignment with brand standards.",
        "Pioneered the integration of advanced analytics tools, improving attribution modeling and campaign measurement accuracy.",
        "Mentored junior marketers, sharing best practices and fostering a culture of continuous learning and innovation."
      ]
    },
    {
      title: "SEM & Social Specialist",
      company: "Havas Media Group",
      location: "Warsaw, Poland",
      period: "May 2019 - Sep 2021",
      startYear: 2019,
      endYear: 2021,
      responsibilities: [
        "Designed and implemented integrated SEM and social media campaigns that delivered significant lifts in engagement and conversions.",
        "Analyzed performance metrics to refine targeting and bidding strategies, achieving cost efficiencies and improved ROI.",
        "Collaborated with creative teams to develop compelling ad content that resonated with target audiences.",
        "Managed client relationships, ensuring alignment on campaign goals and delivering transparent performance reporting.",
        "Spearheaded A/B testing initiatives to identify high-performing creatives and audience segments, driving continuous improvement.",
        "Optimized campaign structures and settings to enhance ad delivery and maximize budget efficiency.",
        "Provided strategic recommendations based on market trends and competitive analysis, guiding clients toward data-driven decisions."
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
        "Engineered SEA and social media strategies that significantly boosted client engagement and ROI.",
        "Conducted detailed data analysis, driving strategic adjustments.",
        "Evaluated campaign performance metrics to identify trends, resulting in targeted adjustments that enhanced client satisfaction and engagement.",
        "Implemented innovative SEM strategies, achieving substantial improvements in click-through rates and overall campaign effectiveness.",
        "Partnered with creative teams to develop compelling content, fostering alignment that strengthened brand messaging and audience connection.",
        "Maintained a proactive approach to client communication, ensuring transparency and fostering strong relationships throughout project lifecycles.",
        "Spearheaded comprehensive social media audits, uncovering actionable insights that led to measurable improvements in audience targeting and engagement."
      ]
    },
    {
      title: "Response SEM&Social Specialist",
      company: "MediaCom",
      location: "Warsaw, Poland",
      period: "Jul 2018 - Oct 2018",
      startYear: 2018,
      endYear: 2018,
      responsibilities: [
        "Planned and executed SEA and paid social campaigns delivering measurable lifts in engagement and conversions.",
        "Prepared weekly performance reports that clarified campaign trends and informed budget adjustments.",
        "Optimized bidding and targeting to improve cost efficiency and campaign reach.",
        "Coordinated cross-channel testing to identify high-performing creative and audience segments.",
        "Implemented advanced analytics to refine targeting strategies, resulting in substantial improvements in conversion rates and campaign effectiveness.",
        "Conducted in-depth A/B testing on ad creatives, enabling data-driven decisions that enhanced user engagement and optimized overall campaign performance.",
        "Fostered strong relationships with creative teams to streamline content production, ensuring timely delivery of high-quality assets for campaigns.",
        "Crafted compelling ad copy and visuals that resonated with target audiences, driving noticeable results in click-through rates and customer acquisition.",
        "Trained junior team members on SEM best practices, fostering a collaborative environment and enhancing overall team capabilities.",
        "Enhanced campaign performance through targeted optimizations, achieving measurable improvements in ROI and overall engagement."
      ]
    },
    {
      title: "Specjalista ds. SEM",
      company: "MBridge - Marketing Experts",
      location: "Warsaw",
      period: "Jan 2018 - Jul 2018",
      startYear: 2018,
      endYear: 2018,
      responsibilities: [
        "Set up and structured SEA and GDN campaigns to improve ad delivery efficiency for multiple e-commerce clients.",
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

  const allYears = useMemo(() => {
    const years = new Set<number>();
    experiences.forEach(exp => {
      for (let year = exp.startYear; year <= exp.endYear; year++) {
        years.add(year);
      }
    });
    return Array.from(years).sort((a, b) => a - b);
  }, []);

  const [selectedRange, setSelectedRange] = useState<[number, number]>([
    allYears[0],
    allYears[allYears.length - 1]
  ]);

  const filteredExperiences = useMemo(() => {
    return experiences.filter(exp => {
      // Show experience if it overlaps with selected range
      return exp.startYear <= selectedRange[1] && exp.endYear >= selectedRange[0];
    });
  }, [selectedRange, experiences, allYears]);

  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <div className="p-3 bg-blue-600 rounded-xl">
              <Briefcase className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl font-bold text-slate-900">Professional Experience</h2>
          </div>

          <TimelineFilter
            years={allYears}
            selectedRange={selectedRange}
            onRangeChange={setSelectedRange}
            totalPositions={experiences.length}
            filteredCount={filteredExperiences.length}
          />

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 via-blue-400 to-blue-600"></div>
            
            <div className="space-y-12 ml-12">
              {filteredExperiences.map((exp, index) => (
                <div
                  key={index}
                  className="animate-in fade-in slide-in-from-left-4 duration-500"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <ExperienceItem {...exp} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}