import mrodHealthcareImg from '../assets/images/case_mrod_healthcare_1797339628347.jpg';
import mckleenzCommerceImg from '../assets/images/case_mckleenz_commerce_1797339626042.jpg';
import agency7gImg from '../assets/images/case_7g_agency_1797339628803.jpg';

export interface KpiHighlight {
  value: string;
  label: string;
  context: string;
}

export interface HeroChannelTab {
  id: string;
  label: string;
  accent: 'cobalt' | 'emerald' | 'rose';
  headline: string;
  summary: string;
  metrics: { label: string; value: string }[];
  tools: string[];
}

export type ProjectCategory =
  | 'All'
  | 'Healthcare'
  | 'Ecommerce & Services'
  | 'B2B & Agency'
  | 'Technology';

export type StudyTheme = 'emerald' | 'cobalt' | 'rose' | 'indigo' | 'teal' | 'amber';

export interface CaseStudy {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  category: Exclude<ProjectCategory, 'All'>;
  theme: StudyTheme;
  headline: string;
  summary: string;
  primaryMetric: string;
  primaryMetricLabel: string;
  secondaryMetric?: string;
  secondaryMetricLabel?: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  challenge: string;
  execution: string[];
  outcomes: { metric: string; detail: string }[];
  platforms: string[];
}

export interface CompetencyPillar {
  number: string;
  title: string;
  description: string;
  skills: string[];
}

export interface PlatformGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  region: 'UAE' | 'India';
  period: string;
  highlights: string[];
}

export const PROFILE = {
  name: 'Kribesh GK',
  title: 'Brand, Content, Campaigns, Ecommerce & Performance Marketing Leader',
  location: 'Dubai, UAE',
  phone: '+971 56 174 7917',
  email: 'kribeshgk@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kribesh-gk/',
  portfolioUrl: 'https://kribesh-gk.dcms.site/',
  availability: 'Available for Immediate Joining',
  licence: 'UAE Driving Licence',
  experienceYears: '13+ Years Experience (4+ Years in UAE)',
  summary:
    'Strategic Digital Marketing and Performance Marketing professional with 13+ years of experience across healthcare, technology, retail, and service sectors—including 4+ years in the UAE. Proven track record in scaling full-funnel customer acquisition, paid media ROAS, organic search visibility, and conversion rate optimisation.',
};

export const KPI_HIGHLIGHTS: KpiHighlight[] = [
  {
    value: '+60%',
    label: 'Organic Website Traffic Growth',
    context: 'Integrated SEO & content strategy at McKleenz, Dubai',
  },
  {
    value: '+40%',
    label: 'Website Conversion Growth',
    context: 'Google Ads, Meta Ads & funnel optimisation at McKleenz',
  },
  {
    value: '+50%',
    label: 'Client & Campaign ROI Lift',
    context: 'Retargeting & A/B testing at 7G Media & NdimensionZ',
  },
  {
    value: '+30%',
    label: 'Lead-Generation Growth',
    context: 'Multi-location acquisition & +25% ROI at MROD Health Care',
  },
];

export const HERO_CHANNELS: HeroChannelTab[] = [
  {
    id: 'paid-media',
    label: 'Paid Media',
    accent: 'cobalt',
    headline: 'High-Intent Search & Paid Social Acquisition',
    summary:
      'Structured Google Ads and Meta Ads architectures with strict audience segmentation, geo-targeting across 15+ premium Dubai districts, and disciplined CPA/ROAS governance.',
    metrics: [
      { label: 'Client ROI Lift', value: '+50%' },
      { label: 'Lead Gen Growth', value: '+30%' },
    ],
    tools: ['Google Ads', 'Meta Ads Manager', 'UTM Attribution', 'A/B Creative Testing'],
  },
  {
    id: 'seo-organic',
    label: 'SEO & Organic',
    accent: 'emerald',
    headline: 'Compounding Search Visibility & Demand Capture',
    summary:
      'Technical indexing, competitive keyword architecture, and search-intent content systems engineered to capture high-converting organic traffic and lower blended CAC.',
    metrics: [
      { label: 'Organic Traffic', value: '+60%' },
      { label: 'Service Categories', value: '6+ Scaled' },
    ],
    tools: ['Google Search Console', 'SEO / SEM Suites', 'Competitor Audits', 'Local SEO'],
  },
  {
    id: 'cro-ecommerce',
    label: 'CRO & Ecommerce',
    accent: 'rose',
    headline: 'Full-Funnel Conversion & Journey Optimisation',
    summary:
      'End-to-end digital journey optimization from awareness and traffic acquisition to landing page testing, retargeting sequences, and lead-to-sale CRM alignment.',
    metrics: [
      { label: 'Conversion Lift', value: '+40%' },
      { label: 'ROI Improvement', value: '+25%' },
    ],
    tools: ['Google Analytics', 'Conversion Rate Opt.', 'Retargeting Funnels', 'CRM Alignment'],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'mrod-healthcare',
    company: 'MROD Health Care',
    role: 'Digital Marketing, SEO & Social Media Manager',
    location: 'Dubai, UAE',
    period: 'Nov 2025 – Apr 2026',
    category: 'Healthcare',
    theme: 'emerald',
    headline: 'Multi-Location Patient Acquisition & Omnichannel Healthcare Growth',
    summary:
      'Scaled online visibility and patient acquisition across 6+ healthcare service categories targeting 15+ premium Dubai locations while aligning digital campaigns with mall activations.',
    primaryMetric: '+30%',
    primaryMetricLabel: 'Lead-Generation Growth',
    secondaryMetric: '+25%',
    secondaryMetricLabel: 'Campaign ROI Lift',
    image: mrodHealthcareImg,
    imageAlt: 'Minimalist luxury healthcare clinic interior in Dubai with travertine stone reception',
    featured: true,
    challenge:
      'Expand patient discovery and qualified inquiries across multiple medical specialties in a highly competitive, regulated Dubai healthcare market while maintaining strict medical advertising compliance.',
    execution: [
      'Structured segmented Google Ads, Meta Ads, and local SEO campaigns across 6+ healthcare service categories.',
      'Deployed hyper-targeted geo-fencing and audience segmentation across 15+ high-intent Dubai residential and commercial districts.',
      'Aligned digital creative messaging with offline mall activations to create cohesive omnichannel patient touchpoints.',
      'Instituted continuous performance monitoring and medical advertising compliance reviews across all brand communications.',
    ],
    outcomes: [
      { metric: '+30%', detail: 'Increase in qualified patient lead generation' },
      { metric: '+25%', detail: 'Improvement in overall marketing ROI' },
      { metric: '15+ Locations', detail: 'Premium Dubai catchment zones targeted' },
      { metric: '6+ Categories', detail: 'Healthcare verticals scaled concurrently' },
    ],
    platforms: ['Google Ads', 'Meta Ads Manager', 'Google Analytics', 'SEO', 'CRM Tracking'],
  },
  {
    id: 'mckleenz-dubai',
    company: 'McKleenz',
    role: 'Digital Marketing, SEO & Social Media Manager',
    location: 'Dubai, UAE',
    period: 'Dec 2022 – Dec 2024',
    category: 'Ecommerce & Services',
    theme: 'cobalt',
    headline: 'Full-Funnel Organic Traffic Scaling & Conversion Architecture',
    summary:
      'Built and executed an integrated SEO, Google Ads, and Facebook acquisition engine over two years, transforming organic discoverability and website booking conversions across the UAE.',
    primaryMetric: '+60%',
    primaryMetricLabel: 'Organic Website Traffic',
    secondaryMetric: '+40%',
    secondaryMetricLabel: 'Conversion Growth',
    image: mckleenzCommerceImg,
    imageAlt: 'Sunlit contemporary residential interior overlooking the Dubai skyline',
    featured: true,
    challenge:
      'Reduce over-reliance on paid acquisition by establishing sustainable organic search rankings while improving on-site conversion rates for residential and commercial service bookings.',
    execution: [
      'Engineered an integrated SEO and content roadmap targeting high-intent UAE service queries and local search visibility.',
      'Planned, launched, and continuously optimised Google Ads and Meta/Facebook conversion campaigns.',
      'Led internal marketing and creative design coordination to unify ad creative, landing experience, and KPI timelines.',
      'Conducted ongoing website analytics, heat-check conversion audits, and competitor benchmarking to raise traffic quality.',
    ],
    outcomes: [
      { metric: '+60%', detail: 'Growth in organic website traffic' },
      { metric: '+40%', detail: 'Increase in overall website conversions' },
      { metric: '24 Months', detail: 'Sustained full-funnel growth governance' },
    ],
    platforms: ['SEO / SEM', 'Google Search Console', 'Google Ads', 'Meta Ads', 'Google Analytics'],
  },
  {
    id: '7g-media',
    company: '7G Media',
    role: 'Social Media, SEO & Digital Marketing Manager',
    location: 'Dubai, UAE',
    period: 'Jan 2022 – Dec 2022',
    category: 'B2B & Agency',
    theme: 'rose',
    headline: 'Multi-Client Paid Social Attribution & Retargeting Optimization',
    summary:
      'Aligned digital and social campaigns across LinkedIn, Instagram, and X with commercial sales objectives using disciplined UTM tracking, A/B creative testing, and retargeting.',
    primaryMetric: '+50%',
    primaryMetricLabel: 'Client ROI Improvement',
    secondaryMetric: 'Multi-Sector',
    secondaryMetricLabel: 'UAE Portfolio Accounts',
    image: agency7gImg,
    imageAlt: 'Modern digital marketing agency conference studio with glass partitions',
    featured: true,
    challenge:
      'Bridge the gap between brand social engagement and measurable revenue attribution across diverse B2B and B2C agency client portfolios.',
    execution: [
      'Implemented standardized UTM tracking and KPI reporting frameworks across LinkedIn, Instagram, and X campaigns.',
      'Built multi-stage retargeting funnels and systematic A/B creative/copy experiments to lower acquisition costs.',
      'Partnered directly with sales and branding stakeholders to ensure lead quality matched commercial targets.',
      'Coordinated visual communications and collateral production across multiple client industries.',
    ],
    outcomes: [
      { metric: '+50%', detail: 'Measured improvement in client campaign ROI' },
      { metric: '100% UTM', detail: 'Full attribution visibility across social & search' },
      { metric: '3 Core Channels', detail: 'LinkedIn, Instagram & X performance systems' },
    ],
    platforms: ['LinkedIn Ads', 'Instagram', 'X / Twitter', 'UTM Tracking', 'A/B Testing', 'SEO'],
  },
  {
    id: 'aa-associate',
    company: 'A&A Associate LLC',
    role: 'Digital Marketing, SEO & Social Media Manager',
    location: 'Dubai, UAE',
    period: 'Feb 2021 – Jan 2022',
    category: 'B2B & Agency',
    theme: 'indigo',
    headline: 'Corporate Advisory Brand Positioning & Media Budget Governance',
    summary:
      'Directed audience-segmented social, SEO, and paid media execution while establishing structured budget allocation, invoicing, and executive KPI reporting.',
    primaryMetric: 'B2B Scale',
    primaryMetricLabel: 'Segmented Corporate Lead Flow',
    secondaryMetric: 'Budget Ops',
    secondaryMetricLabel: 'Allocation & Reporting',
    challenge:
      'Strengthen corporate brand authority and streamline paid media financial accountability for a Dubai business advisory firm.',
    execution: [
      'Guided internal marketing specialists on SEO execution, paid search bidding, and social content calendars.',
      'Segmented B2B decision-maker audiences to improve inquiry relevance and KPI efficiency.',
      'Managed media budget allocation, vendor invoicing, and monthly executive ROI reporting.',
    ],
    outcomes: [
      { metric: 'Unified Ops', detail: 'Integrated budget governance & performance reporting' },
      { metric: 'Team Leadership', detail: 'Directed multi-channel SEO and paid execution' },
    ],
    platforms: ['Google Ads', 'LinkedIn', 'SEO', 'KPI Reporting', 'Budget Management'],
  },
  {
    id: 'ndimensionz',
    company: 'NdimensionZ Solutions Pvt Ltd',
    role: 'Digital Marketing Manager',
    location: 'Kochi, India',
    period: 'Oct 2018 – Feb 2021',
    category: 'Technology',
    theme: 'teal',
    headline: 'Technology Services Growth & Web Conversion Engineering',
    summary:
      'Partnered with web designers and software developers to launch high-converting digital experiences and paid advertising campaigns for enterprise technology clients.',
    primaryMetric: '+50%',
    primaryMetricLabel: 'Reported ROI Increase',
    secondaryMetric: '2.5 Years',
    secondaryMetricLabel: 'Cross-Functional Leadership',
    challenge:
      'Improve digital discoverability and conversion performance for technology product and IT service initiatives through closer engineering-marketing collaboration.',
    execution: [
      'Collaborated directly with UI designers and web developers to optimize landing page architecture and page-level engagement.',
      'Monitored campaign analytics continuously to reallocate spend toward highest-yielding acquisition cohorts.',
      'Coordinated cross-functional delivery schedules and client stakeholder communications.',
    ],
    outcomes: [
      { metric: '+50%', detail: 'Reported ROI increase across optimised campaigns' },
      { metric: 'Web + Paid', detail: 'Tightly coupled UX and advertising execution' },
    ],
    platforms: ['Google Analytics', 'Google Ads', 'SEO', 'Web UX Coordination', 'CRM'],
  },
  {
    id: 'colormean-acodez',
    company: 'ColorMean Studio & Acodez',
    role: 'Digital Marketing Head / SEO Lead',
    location: 'Dubai, UAE & Calicut, India',
    period: 'Oct 2014 – May 2018',
    category: 'Ecommerce & Services',
    theme: 'amber',
    headline: 'Marketing Automation, Influencer Partnerships & Technical SEO Foundations',
    summary:
      'Spearheaded marketing automation and partnership campaigns in Dubai after leading technical SEO, indexing, and competitive search strategy at Acodez.',
    primaryMetric: '4+ Years',
    primaryMetricLabel: 'Automation & Search Leadership',
    secondaryMetric: 'Dual Market',
    secondaryMetricLabel: 'UAE & India Execution',
    challenge:
      'Build repeatable organic ranking systems and automated customer engagement journeys across retail, agency, and creative brand clients.',
    execution: [
      'Architected marketing automation workflows, influencer outreach, and commercial proposals at ColorMean Creative Studio (Dubai).',
      'Directed technical SEO audits, indexing fixes, keyword research, and competitor analysis at Acodez.',
      'Managed multi-channel search, social, and email engagement campaigns across early leadership roles.',
    ],
    outcomes: [
      { metric: 'Top Rankings', detail: 'Measurable organic search lift across client portfolios' },
      { metric: 'Automation', detail: 'Lifecycle email & influencer acquisition programs' },
    ],
    platforms: ['Marketing Automation', 'Technical SEO', 'Google Search Console', 'Email Marketing'],
  },
];

export const COMPETENCY_PILLARS: CompetencyPillar[] = [
  {
    number: '01',
    title: 'Paid Media & Performance Acquisition',
    description:
      'End-to-end management of Google Ads and Meta Ads ecosystems with disciplined budget allocation, audience segmentation, retargeting, and ROAS/CPA accountability.',
    skills: [
      'Google Ads & PPC',
      'Meta / Facebook Ads',
      'Audience Segmentation',
      'Retargeting Funnels',
      'Budget Allocation',
      'ROAS / ROI / CPA',
    ],
  },
  {
    number: '02',
    title: 'Ecommerce Growth & Conversion Rate Optimisation',
    description:
      'Optimizing the complete digital commerce journey from traffic capture to checkout and lead submission through structured A/B testing and funnel diagnostics.',
    skills: [
      'Ecommerce Marketing',
      'Conversion Rate Optimisation',
      'A/B Testing',
      'Digital Sales Funnel',
      'Landing Page Alignment',
      'Lead Quality Lift',
    ],
  },
  {
    number: '03',
    title: 'SEO, Organic Reach & Attribution Analytics',
    description:
      'Compounding organic traffic systems paired with clean UTM tracking, Google Analytics, and Search Console reporting that tie marketing spend to commercial revenue.',
    skills: [
      'Technical & On-Page SEO',
      'Google Analytics & GSC',
      'UTM Tracking',
      'Competitor Benchmarking',
      'KPI Performance Insights',
      'Keyword Architecture',
    ],
  },
  {
    number: '04',
    title: 'Cross-Functional Leadership & Sales Alignment',
    description:
      'Guiding creative, design, and web teams while aligning campaign calendars, brand positioning, and CRM handoffs directly with commercial sales targets.',
    skills: [
      'Sales & Marketing Alignment',
      'Team Guidance',
      'Creative Coordination',
      'Campaign Calendars',
      'Stakeholder Management',
      'Brand Positioning',
    ],
  },
];

export const PLATFORM_GROUPS: PlatformGroup[] = [
  {
    category: 'Paid Acquisition & Social',
    items: [
      'Google Ads',
      'Meta Ads Manager',
      'Facebook Ads Manager',
      'LinkedIn Campaign Manager',
      'Instagram',
      'X / Twitter',
    ],
  },
  {
    category: 'Analytics, SEO & Attribution',
    items: [
      'Google Analytics',
      'Google Search Console',
      'SEO / SEM Suites',
      'UTM Tracking Frameworks',
      'A/B Testing Tools',
    ],
  },
  {
    category: 'CRM, Automation & Productivity',
    items: [
      'CRM Systems',
      'Marketing Automation',
      'Social Scheduling Platforms',
      'Microsoft Excel (Reporting)',
      'Word & PowerPoint',
    ],
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'mrod',
    company: 'MROD Health Care',
    role: 'Digital Marketing, SEO & Social Media Manager',
    location: 'Dubai, UAE',
    region: 'UAE',
    period: 'Nov 2025 – Apr 2026',
    highlights: [
      'Promoted 6+ healthcare service categories through Google Ads, Meta Ads, and SEO across 15+ premium Dubai locations.',
      'Contributed to 30% lead-generation growth and 25% ROI improvement via audience segmentation and continuous campaign optimisation.',
      'Coordinated digital campaigns with offline mall activations while maintaining medical advertising compliance.',
    ],
  },
  {
    id: 'mckleenz',
    company: 'McKleenz',
    role: 'Digital Marketing, SEO & Social Media Manager',
    location: 'Dubai, UAE',
    region: 'UAE',
    period: 'Dec 2022 – Dec 2024',
    highlights: [
      'Increased organic website traffic by 60% through integrated SEO strategy and technical content execution.',
      'Delivered 40% conversion growth by launching and optimising SEO, Google Ads, and Facebook campaigns.',
      'Led design and internal marketing coordination while analysing competitor and funnel data to elevate traffic quality.',
    ],
  },
  {
    id: '7g-media',
    company: '7G Media',
    role: 'Social Media, SEO & Digital Marketing Manager',
    location: 'Dubai, UAE',
    region: 'UAE',
    period: 'Jan 2022 – Dec 2022',
    highlights: [
      'Improved client ROI by 50% through structured retargeting, A/B testing, and ongoing optimisation.',
      'Managed LinkedIn, Instagram, and X campaigns with disciplined UTM tracking and KPI analysis.',
      'Aligned digital acquisition campaigns with sales and branding stakeholders across multiple client sectors.',
    ],
  },
  {
    id: 'aa-associate',
    company: 'A&A Associate LLC',
    role: 'Digital Marketing, SEO & Social Media Manager',
    location: 'Dubai, UAE',
    region: 'UAE',
    period: 'Feb 2021 – Jan 2022',
    highlights: [
      'Planned audience-segmented social campaigns and strengthened corporate brand visibility through KPI analysis.',
      'Guided marketing team members across SEO, paid media, and social execution.',
      'Supported budget allocation, invoicing, and client reporting for clear financial visibility.',
    ],
  },
  {
    id: 'ndimensionz',
    company: 'NdimensionZ Solutions Pvt Ltd',
    role: 'Digital Marketing Manager',
    location: 'Kochi, India',
    region: 'India',
    period: 'Oct 2018 – Feb 2021',
    highlights: [
      'Collaborated with web designers and developers to launch digital advertising and website initiatives.',
      'Monitored analytics and optimised media performance, achieving a reported 50% ROI increase.',
      'Coordinated project teams and stakeholder relationships to hit commercial marketing objectives.',
    ],
  },
  {
    id: 'colormean',
    company: 'ColorMean Creative Studio',
    role: 'Digital Marketing Head',
    location: 'Dubai, UAE',
    region: 'UAE',
    period: 'Apr 2017 – May 2018',
    highlights: [
      'Led marketing automation, creative development, brand visibility, and customer engagement programs.',
      'Prepared commercial marketing proposals and supported partnership and influencer initiatives.',
    ],
  },
  {
    id: 'acodez',
    company: 'Acodez',
    role: 'Digital Marketing / SEO Lead',
    location: 'Calicut, India',
    region: 'India',
    period: 'Oct 2014 – Apr 2017',
    highlights: [
      'Improved search rankings and organic visibility through SEO strategy, indexing, keyword research, and competitor analysis.',
      'Planned campaign execution and managed written and verbal stakeholder communications.',
    ],
  },
  {
    id: 'ipix',
    company: 'Ipix Solutions',
    role: 'Social Media Manager',
    location: 'Calicut, India',
    region: 'India',
    period: 'May 2014 – Sep 2014',
    highlights: [
      'Developed targeted promotional campaigns for clinics, beauty salons, and retail brands.',
    ],
  },
  {
    id: 'webnamaste',
    company: 'Webnamaste',
    role: 'Digital Marketing Head',
    location: 'Calicut, India',
    region: 'India',
    period: 'Jan 2013 – Apr 2014',
    highlights: [
      'Managed social, search, and email marketing focused on audience engagement and conversion improvement.',
    ],
  },
  {
    id: 'ioss',
    company: 'IOSS',
    role: 'Digital Marketing Head',
    location: 'Calicut, India',
    region: 'India',
    period: 'Nov 2012 – Jan 2013',
    highlights: [
      'Created platform-specific social content with editorial quality and proofreading governance.',
    ],
  },
];

export const CREDENTIALS = {
  education: {
    degree: 'Bachelor of Technology (B.Tech), Information Technology',
    institution: 'Calicut University, India',
    year: '2012',
  },
  certifications: [
    'Google Analytics Certification',
    'Google AdWords Certification',
    'HubSpot Certification',
  ],
};
