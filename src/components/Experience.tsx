import { Briefcase, Calendar } from "lucide-react";

interface ExperienceItemProps {
  title: string;
  company: string;
  location: string;
  period: string;
  responsibilities?: string[];
  highlights?: string[];
}

function ExperienceItem({ title, company, location, period, responsibilities, highlights }: ExperienceItemProps) {
  const items = responsibilities || highlights || [];
  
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
          {items.map((item, index) => (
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
      title: "Chief Marketing Officer",
      company: "Skycop.com",
      location: "Vilnius, Lithuania (remotely)",
      period: "Aug 2024 - Feb 2025",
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
      responsibilities: [
        "Coordinated digital campaigns for Shell and Coca-Cola improving campaign efficiency with measurable results.",
        "Developed targeted SEM and social strategies that increased client engagement and conversion rates.",
        "Prepared persuasive client presentations that secured new business wins and strengthened client relationships.",
        "Optimized campaign setups and bidding tactics to reduce wasted spend and improve ROI.",
        "Collaborated with cross-functional teams to resolve campaign performance issues and enhance reporting accuracy.",
        "Analyzed campaign data to extract actionable insights, leading to optimized performance and substantial improvements in client KPIs.",
        "Fostered strong partnerships with clients, enhancing communication and ensuring alignment on project goals for successful outcomes.",
        "Mentored junior team members, cultivating a collaborative environment that nurtured their professional growth and skill development.",
        "Streamlined digital campaign processes to enhance efficiency, resulting in marked gains in client satisfaction and increased retention."
      ]
    },
    {
      title: "Digital Specialist, SEM&Social Consultant",
      company: "MediaCom",
      location: "Warsaw, Poland",
      period: "Oct 2018 - May 2019",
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
      location: "Warsaw, Poland",
      period: "Jan 2018 - Jul 2018",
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
      highlights: [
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
      highlights: [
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