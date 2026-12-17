import mrodHealthcareImg from '../assets/images/case_mrod_healthcare_1797339628347.jpg';
import mckleenzCommerceImg from '../assets/images/case_mckleenz_commerce_1797339626042.jpg';
import agency7gImg from '../assets/images/case_7g_agency_1797339628803.jpg';
import foodBeverageImg from '../assets/images/case_food_beverage_1797430704419.jpg';
import realEstateImg from '../assets/images/case_real_estate_1797430702755.jpg';
import travelTourismImg from '../assets/images/case_travel_tourism_1797430701178.jpg';
import bankingGovImg from '../assets/images/case_banking_gov_1797430704607.jpg';
import hotelsRestaurantsImg from '../assets/images/case_hotels_restaurants_1797431386634.jpg';
import educationCampusImg from '../assets/images/case_education_campus_1797431384672.jpg';
import beautyFashionImg from '../assets/images/case_beauty_fashion_1797431384030.jpg';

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
  | 'Food & Beverage'
  | 'Real Estate'
  | 'Travel & Tourism'
  | 'Government & Banks'
  | 'Hotels & Restaurants'
  | 'Education'
  | 'Beauty & Fashion'
  | 'Ecommerce & Services'
  | 'B2B & Agency'
  | 'Technology';

export type StudyTheme = 'emerald' | 'cobalt' | 'rose' | 'indigo' | 'teal' | 'amber';

export interface GoogleAdsReportData {
  accountName: string;
  dateRange: string;
  campaignsCount: string;
  clicks: string;
  conversions: string;
  costPerConversion: string;
  totalSpend: string;
  conversionRate: string;
  avgCpc: string;
  reportImage: string;
  reportImageAlt: string;
  conversionPillars: {
    title: string;
    metric: string;
    detail: string;
  }[];
}

export interface CaseStudy {
  id: string;
  company: string;
  clients?: string[];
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
  adReport?: GoogleAdsReportData;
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
  photo: './assets/aistudio/kribesh-gurukkan_d3746fd7.webp',
  photoAlt:
    'Kribesh GK — Brand, Content, Campaigns, Ecommerce & Performance Marketing Leader in Dubai, UAE',
  availability: 'Available for Immediate Joining',
  licence: 'UAE Driving Licence',
  experienceYears: '13+ Years Experience (5+ Years in UAE)',
  summary:
    'Strategic Digital Marketing and Performance Marketing professional with 13+ years of experience across healthcare, FMCG food & beverage, real estate, travel & tourism, banking, technology, and retail—including 5+ years in the UAE. Proven track record in scaling full-funnel customer acquisition, paid media ROAS, organic search visibility, and conversion rate optimisation.',
};

export const KPI_HIGHLIGHTS: KpiHighlight[] = [
  {
    value: '7.14K',
    label: 'Verified Google Ads Conversions',
    context: 'AED 325K managed across 46 campaigns at AED 45.56 CPA (19.4% CVR)',
  },
  {
    value: '+60%',
    label: 'Organic Website Traffic Growth',
    context: 'Integrated SEO & content strategy at McKleenz, Dubai',
  },
  {
    value: '+50%',
    label: 'Client & Campaign ROI Lift',
    context: 'Retargeting & A/B testing at 7G Media & NdimensionZ',
  },
  {
    value: '+40%',
    label: 'Website Conversion Growth',
    context: 'Google Ads, Meta Ads & funnel optimisation across UAE campaigns',
  },
];

export const CLIENT_BRAND_ROSTER = [
  { sector: 'Healthcare', brands: ['MROD Health Care'] },
  {
    sector: 'Food & Beverage',
    brands: ['Nestlé', 'Sadia', 'Saha', 'Aqua de Fonte', 'Horlicks', 'Dairy for Life'],
  },
  {
    sector: 'Real Estate',
    brands: ['Shapoorji Pallonji', 'TBPL Builders', 'Hilite Builders'],
  },
  {
    sector: 'Travel & Tourism',
    brands: ['Tours in India', 'Tours to Kerala'],
  },
  {
    sector: 'Government & Banking',
    brands: ['ADCB (Abu Dhabi Commercial Bank)'],
  },
  {
    sector: 'Beauty & Fashion',
    brands: ['The Watch House', 'Beauty Salons & Luxury Retail'],
  },
  {
    sector: 'Hotels & Restaurants',
    brands: ['Boutique Hotels', 'Fine Dining & Hospitality Groups'],
  },
  {
    sector: 'Education',
    brands: ['Higher Education', 'Training & Academic Institutions'],
  },
  {
    sector: 'Services, Tech & Agency',
    brands: ['McKleenz', '7G Media', 'A&A Associate LLC', 'NdimensionZ', 'ColorMean', 'Acodez'],
  },
];

export const MROD_GOOGLE_ADS_REPORT: GoogleAdsReportData = {
  accountName: 'MROD Health Care — Google Ads Account Overview',
  dateRange: 'Jan 6, 2023 – Dec 20, 2025',
  campaignsCount: '46 Campaigns',
  clicks: '36.8K',
  conversions: '7.14K',
  costPerConversion: 'AED 45.56',
  totalSpend: 'AED 325K',
  conversionRate: '19.4%',
  avgCpc: 'AED 8.83',
  reportImage: './assets/aistudio/google-ads-325k-aed_d820e661.png',
  reportImageAlt:
    'Google Ads performance overview showing 46 campaigns, 36.8K clicks, 7.14K conversions, AED 45.56 cost per conversion, and AED 325K total spend',
  conversionPillars: [
    {
      title: 'High-Intent Patient Search & Specialty Campaigns',
      metric: '46 Campaigns',
      detail:
        'Segmented Search and Performance Max campaigns across 6+ medical categories, routing high-intent patient queries to dedicated treatment landing pages.',
    },
    {
      title: 'Conversion Rate Efficiency & CPA Control',
      metric: '19.4% CVR · AED 45.56 CPA',
      detail:
        'Converted 36.8K paid clicks into 7.14K tracked patient actions (call clicks, WhatsApp inquiries, and consultation forms) while maintaining an AED 8.83 average CPC.',
    },
    {
      title: 'Geo-Fenced Dubai Catchment Optimization',
      metric: '15+ Prime Dubai Zones',
      detail:
        'Continuous bid adjustments, negative keyword pruning, and radius targeting across premium Dubai communities to maximise qualified bookings within AED 325K spend.',
    },
  ],
};

export const HERO_CHANNELS: HeroChannelTab[] = [
  {
    id: 'paid-media',
    label: 'Paid Media',
    accent: 'cobalt',
    headline: 'High-Intent Search & Paid Social Acquisition',
    summary:
      'Structured Google Ads and Meta Ads architectures with AED 325K+ managed ad spend, 46 active campaigns, geo-targeting across 15+ premium Dubai districts, and disciplined CPA/ROAS governance.',
    metrics: [
      { label: 'Tracked Conversions', value: '7.14K' },
      { label: 'Cost / Conversion', value: 'AED 45.56' },
    ],
    tools: ['Google Ads', 'Meta Ads Manager', 'UTM Attribution', 'A/B Creative Testing'],
  },
  {
    id: 'seo-organic',
    label: 'SEO & Organic',
    accent: 'emerald',
    headline: 'Compounding Search Visibility & Demand Capture',
    summary:
      'Technical indexing, competitive keyword architecture, and search-intent content systems engineered to capture high-converting organic traffic across healthcare, travel, real estate, and FMCG.',
    metrics: [
      { label: 'Organic Traffic', value: '+60%' },
      { label: 'Industries Scaled', value: '8+ Sectors' },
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
      { label: 'Click-to-Conv. Rate', value: '19.4%' },
    ],
    tools: ['Google Analytics', 'Conversion Rate Opt.', 'Retargeting Funnels', 'CRM Alignment'],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'mrod-healthcare',
    company: 'MROD Health Care',
    clients: ['MROD Health Care (6+ Specialties · 15+ Dubai Locations)'],
    role: 'Digital Marketing, SEO & Social Media Manager',
    location: 'Dubai, UAE',
    period: 'Nov 2025 – Apr 2026 · Google Ads 2023–2025',
    category: 'Healthcare',
    theme: 'emerald',
    headline: 'Multi-Location Patient Acquisition & 7.14K Verified Google Ads Conversions',
    summary:
      'Scaled online visibility and patient acquisition across 6+ healthcare service categories targeting 15+ premium Dubai locations—delivering 7.14K Google Ads conversions from 36.8K clicks at AED 45.56 CPA across AED 325K spend.',
    primaryMetric: '7.14K',
    primaryMetricLabel: 'Google Ads Conversions (AED 45.56 CPA)',
    secondaryMetric: '+30% Leads',
    secondaryMetricLabel: '+25% ROI Lift · AED 325K Spend',
    image: mrodHealthcareImg,
    imageAlt: 'Minimalist luxury healthcare clinic interior in Dubai with travertine stone reception',
    featured: true,
    challenge:
      'Scale high-intent patient acquisition across 46 concurrent campaigns and multiple medical specialties in Dubai while maintaining strict medical advertising compliance and keeping cost per patient inquiry below AED 50.',
    execution: [
      'Managed AED 325K in Google Ads investment across 46 campaigns (Jan 2023 – Dec 2025), generating 36.8K targeted clicks at AED 8.83 average CPC.',
      'Converted 19.4% of paid search clicks into 7.14K tracked patient conversions (consultation forms, direct call extensions, and WhatsApp bookings) at AED 45.56 cost per conversion.',
      'Deployed hyper-targeted geo-fencing and audience segmentation across 15+ premium Dubai residential and commercial catchment zones.',
      'Aligned digital creative messaging with offline mall activations and continuous medical advertising compliance governance.',
    ],
    outcomes: [
      { metric: '7.14K', detail: 'Verified Google Ads conversions across 46 campaigns' },
      { metric: 'AED 45.56', detail: 'Cost per conversion on AED 325K total ad spend (19.4% CVR)' },
      { metric: '36.8K Clicks', detail: 'High-intent patient traffic at AED 8.83 avg. CPC' },
      { metric: '+30% / +25%', detail: 'Lead-generation growth & overall campaign ROI lift' },
    ],
    platforms: ['Google Ads (46 Campaigns)', 'Meta Ads Manager', 'Google Analytics', 'Local SEO', 'CRM Tracking'],
    adReport: MROD_GOOGLE_ADS_REPORT,
  },
  {
    id: 'food-beverage-fmcg',
    company: 'Global & Regional FMCG Portfolio',
    clients: ['Nestlé', 'Sadia', 'Saha', 'Aqua de Fonte', 'Horlicks', 'Dairy for Life'],
    role: 'Brand, Content & Performance Campaigns',
    location: 'UAE & India',
    period: 'Multi-Brand Campaign Portfolio',
    category: 'Food & Beverage',
    theme: 'amber',
    headline: 'High-Reach Consumer Campaigns for Iconic Food & Beverage Brands',
    summary:
      'Executed consumer engagement, seasonal product launches, and full-funnel digital visibility initiatives across leading nutrition, dairy, poultry, and hydration brands including Nestlé, Sadia, Saha, Aqua de Fonte, Horlicks, and Dairy for Life.',
    primaryMetric: '6 Brands',
    primaryMetricLabel: 'Nestlé · Sadia · Horlicks · Saha · Aqua de Fonte · Dairy for Life',
    secondaryMetric: 'FMCG Scale',
    secondaryMetricLabel: 'Social, Search & Retail Activations',
    image: foodBeverageImg,
    imageAlt: 'Commercial studio photography of mineral water, dairy milk, and malted beverage products',
    featured: true,
    challenge:
      'Drive household brand affinity, seasonal purchase consideration, and repeat retail velocity across competitive grocery, nutrition, and beverage categories.',
    execution: [
      'Crafted platform-native social storytelling and high-frequency video/carousel formats tailored to family shoppers and daily nutrition buyers.',
      'Segmented audiences by household life stage and regional dietary preferences across Meta, Instagram, and YouTube placements.',
      'Coordinated promotional calendars around Ramadan, back-to-school, and summer hydration peaks with clear creative-to-shelf messaging.',
      'Tracked engagement efficiency, reach frequency, and promotional click-through rates across multi-SKU brand portfolios.',
    ],
    outcomes: [
      { metric: '6 Iconic Brands', detail: 'Nestlé, Sadia, Saha, Aqua de Fonte, Horlicks & Dairy for Life' },
      { metric: 'Omnichannel', detail: 'Aligned digital creative with retail & seasonal promotions' },
      { metric: 'Full-Funnel', detail: 'Awareness, engagement, and retail consideration campaigns' },
    ],
    platforms: ['Meta Ads Manager', 'Instagram', 'Google Ads', 'Content Strategy', 'Creative Coordination'],
  },
  {
    id: 'real-estate-developers',
    company: 'Premier Real Estate Developers',
    clients: ['Shapoorji Pallonji', 'TBPL Builders', 'Hilite Builders'],
    role: 'Lead Generation, Paid Media & Digital Strategy',
    location: 'UAE & India',
    period: 'Property & Commercial Launches',
    category: 'Real Estate',
    theme: 'indigo',
    headline: 'High-Ticket Residential & Commercial Property Lead Generation',
    summary:
      'Engineered performance search, NRI/GCC investor targeting, and CRM-integrated lead funnels for flagship developers including Shapoorji Pallonji, TBPL Builders, and Hilite Builders.',
    primaryMetric: '3 Developers',
    primaryMetricLabel: 'Shapoorji Pallonji · TBPL · Hilite Builders',
    secondaryMetric: 'NRI & Local',
    secondaryMetricLabel: 'High-Intent Site Visit Funnels',
    image: realEstateImg,
    imageAlt: 'Luxury residential tower and landscaped courtyard at golden hour',
    featured: true,
    challenge:
      'Capture verified, high-intent property buyers and NRI investors while filtering out low-quality curiosity leads in crowded residential and commercial property markets.',
    execution: [
      'Built high-intent Google Search campaigns segmented by micro-market, unit configuration, and investment vs. end-user buyer intent.',
      'Launched Meta Lead Ads and retargeting sequences targeting expat/NRI diaspora cohorts in the UAE and domestic homebuyers.',
      'Connected landing page inquiries directly to sales CRM pipelines with UTM source tracking to optimize toward site visits and bookings.',
      'Tested brochure-download vs. direct callback offers through systematic A/B creative and landing page experimentation.',
    ],
    outcomes: [
      { metric: '3 Flagships', detail: 'Shapoorji Pallonji, TBPL Builders & Hilite Builders' },
      { metric: 'CRM-Aligned', detail: 'Lead quality scoring tied to sales site-visit conversion' },
      { metric: 'Geo-Targeted', detail: 'GCC/NRI investor and local buyer acquisition funnels' },
    ],
    platforms: ['Google Ads', 'Meta Lead Forms', 'CRM Integration', 'UTM Tracking', 'Landing Page CRO'],
  },
  {
    id: 'travel-tourism-portals',
    company: 'Inbound Travel & Destination Portals',
    clients: ['Tours in India', 'Tours to Kerala'],
    role: 'Digital Marketing, SEO & Booking Growth Lead',
    location: 'India & Global Inbound',
    period: 'Destination Search & Performance',
    category: 'Travel & Tourism',
    theme: 'teal',
    headline: 'Global Inbound Travel SEO & Seasonal Holiday Booking Campaigns',
    summary:
      'Drove international tourist discovery, itinerary inquiries, and seasonal booking growth for Tours in India and Tours to Kerala through technical SEO, destination content, and paid search.',
    primaryMetric: '2 Portals',
    primaryMetricLabel: 'Tours in India · Tours to Kerala',
    secondaryMetric: 'Global Inbound',
    secondaryMetricLabel: 'UK, EU, US & GCC Travelers',
    image: travelTourismImg,
    imageAlt: 'Traditional wooden houseboat gliding across Kerala backwaters at golden sunrise',
    featured: true,
    challenge:
      'Compete against major OTAs for high-margin custom itinerary bookings by ranking organically for long-tail destination queries and capturing seasonal travel demand profitably.',
    execution: [
      'Architected destination-cluster SEO strategies targeting high-intent international searches (backwaters, heritage circuits, honeymoon & wellness packages).',
      'Ran seasonal Google Ads campaigns aligned with peak inbound travel windows from Europe, North America, and the Middle East.',
      'Optimised itinerary inquiry forms and multi-day package landing pages to lift inquiry-to-quote conversion rates.',
      'Analysed search query performance and competitor positioning in Google Search Console to expand non-branded organic reach.',
    ],
    outcomes: [
      { metric: '2 Portals', detail: 'Tours in India & Tours to Kerala destination engines' },
      { metric: 'Inbound SEO', detail: 'Strong organic rankings for high-intent holiday packages' },
      { metric: 'Lead Quality', detail: 'Higher inquiry volume for custom multi-day itineraries' },
    ],
    platforms: ['SEO / SEM', 'Google Search Console', 'Google Ads', 'Google Analytics', 'Email Follow-Up'],
  },
  {
    id: 'government-banking-adcb',
    company: 'ADCB — Abu Dhabi Commercial Bank',
    clients: ['ADCB (Abu Dhabi Commercial Bank)'],
    role: 'Digital & Performance Campaign Execution',
    location: 'UAE',
    period: 'Banking & Institutional Campaigns',
    category: 'Government & Banks',
    theme: 'rose',
    headline: 'Enterprise Financial Services & Compliant UAE Digital Acquisition',
    summary:
      'Supported institutional-grade digital marketing and performance campaigns for ADCB, balancing high-precision audience segmentation with strict UAE banking regulatory and brand compliance.',
    primaryMetric: 'Tier-1 Bank',
    primaryMetricLabel: 'ADCB · UAE Banking & Institutional',
    secondaryMetric: '100% Compliant',
    secondaryMetricLabel: 'Enterprise Brand Governance',
    image: bankingGovImg,
    imageAlt: 'Modern corporate banking tower headquarters in Abu Dhabi at twilight',
    featured: true,
    challenge:
      'Deliver measurable digital engagement and product consideration in the highly regulated UAE banking sector where brand trust, accuracy, and compliance approvals are paramount.',
    execution: [
      'Executed segmented digital campaigns tailored to UAE banking customer cohorts across retail and commercial touchpoints.',
      'Ensured zero-defect adherence to financial advertising guidelines, disclosure rules, and institutional brand standards.',
      'Coordinated campaign calendars, creative assets, and KPI reporting across cross-functional agency and client stakeholders.',
      'Monitored campaign analytics and audience engagement signals to refine media efficiency.',
    ],
    outcomes: [
      { metric: 'ADCB UAE', detail: 'Flagship banking & government-linked enterprise experience' },
      { metric: 'Zero-Defect', detail: 'Strict regulatory & brand compliance across deliverables' },
      { metric: 'Precision', detail: 'Data-backed KPI reporting and audience segmentation' },
    ],
    platforms: ['Google Ads', 'Meta & LinkedIn', 'KPI Reporting', 'Brand Governance', 'Analytics'],
  },
  {
    id: 'beauty-fashion-watch-house',
    company: 'The Watch House & Luxury Retail',
    clients: ['The Watch House'],
    role: 'Ecommerce, Performance & Brand Marketing',
    location: 'UAE & India',
    period: 'Luxury Retail & Fashion Campaigns',
    category: 'Beauty & Fashion',
    theme: 'rose',
    headline: 'Luxury Timepiece Ecommerce & Beauty Retail Growth — The Watch House',
    summary:
      'Drove high-AOV luxury timepiece sales, seasonal gifting demand, and retail footfall for The Watch House alongside targeted promotional campaigns for beauty salons and fashion retail brands.',
    primaryMetric: 'The Watch House',
    primaryMetricLabel: 'Luxury Watches · Beauty & Fashion Retail',
    secondaryMetric: 'High-AOV CRO',
    secondaryMetricLabel: 'Search, Meta Shopping & Retargeting',
    image: beautyFashionImg,
    imageAlt: 'Studio product photograph of a precision steel chronograph wristwatch on dark slate and travertine stone',
    featured: true,
    challenge:
      'Capture affluent shoppers and seasonal gift buyers for high-ticket luxury watches while maintaining premium brand aesthetics and profitable ROAS across online and retail channels.',
    execution: [
      'Launched high-intent Google Search and Shopping campaigns targeting luxury watch collectors, gifting occasions, and flagship timepiece models.',
      'Built dynamic Meta & Instagram retargeting funnels with high-craft product creatives to convert product viewers into store visits and online orders.',
      'Executed seasonal Ramadan, Eid, and festive gifting promotions alongside beauty salon and retail fashion acquisition campaigns.',
      'Optimised product detail journeys and UTM attribution to track multi-touch customer conversion paths.',
    ],
    outcomes: [
      { metric: 'The Watch House', detail: 'Flagship luxury timepiece ecommerce & retail growth' },
      { metric: 'High-AOV ROAS', detail: 'Disciplined paid search and dynamic product retargeting' },
      { metric: 'Omnichannel', detail: 'Unified online checkout & boutique footfall campaigns' },
    ],
    platforms: ['Google Ads', 'Meta Ads Manager', 'Instagram', 'Ecommerce CRO', 'UTM Tracking'],
  },
  {
    id: 'hotels-restaurants-hospitality',
    company: 'Hotels, Fine Dining & Hospitality',
    clients: ['Boutique Hotels & Fine-Dining Restaurants'],
    role: 'Digital Acquisition, Local SEO & Social Growth',
    location: 'UAE & India',
    period: 'Hospitality & Dining Campaigns',
    category: 'Hotels & Restaurants',
    theme: 'amber',
    headline: 'Direct Hospitality Bookings, Dining Reservations & Local Search Discovery',
    summary:
      'Scaled direct room inquiries, restaurant table reservations, and seasonal dining activations through hyper-local Google Search, Maps SEO, and high-appeal visual social campaigns.',
    primaryMetric: 'Direct Bookings',
    primaryMetricLabel: 'Hotels · Fine Dining · Hospitality',
    secondaryMetric: 'Local SEO + Paid',
    secondaryMetricLabel: 'Geo-Targeted Guest Acquisition',
    image: hotelsRestaurantsImg,
    imageAlt: 'Upscale boutique hotel lounge and contemporary fine-dining restaurant in Dubai at twilight',
    featured: true,
    challenge:
      'Reduce commission leakage to third-party dining and hotel aggregators by driving high-intent guests directly to venue websites and reservation desks.',
    execution: [
      'Optimised Google Business Profiles and local search keywords to capture high-intent "near me" dining and staycation queries.',
      'Ran geo-fenced Meta & Instagram visual campaigns targeting residents, business travelers, and weekend diners within key catchment zones.',
      'Promoted seasonal menus, festive brunches, and corporate hospitality packages with direct booking call-to-actions.',
      'Tracked reservation clicks, call extensions, and campaign ROI to prioritise highest-performing dining concepts.',
    ],
    outcomes: [
      { metric: 'Direct Share', detail: 'Increased direct table & stay reservations vs. aggregators' },
      { metric: 'Local Discovery', detail: 'Top Maps & local search visibility across key districts' },
      { metric: 'Peak Fill', detail: 'Stronger weekend and seasonal F&B campaign turnout' },
    ],
    platforms: ['Google Ads', 'Local SEO & Maps', 'Instagram', 'Meta Ads Manager', 'Analytics'],
  },
  {
    id: 'education-admissions',
    company: 'Higher Education & Training Institutes',
    clients: ['Academic Campuses & Executive Training Programs'],
    role: 'Admissions Lead Generation & Digital Strategy',
    location: 'UAE & India',
    period: 'Enrollment & Intake Campaigns',
    category: 'Education',
    theme: 'cobalt',
    headline: 'Student Enrollment Funnels & Academic Program Discovery',
    summary:
      'Engineered intake-aligned Google Search, Meta Lead Ads, and course SEO pipelines to boost qualified student applications, open-day registrations, and counselor conversions.',
    primaryMetric: 'Intake Scale',
    primaryMetricLabel: 'Admissions & Student Enrollment Funnels',
    secondaryMetric: 'CRM Nurturing',
    secondaryMetricLabel: 'Search, Lead Forms & Open Days',
    image: educationCampusImg,
    imageAlt: 'Bright modern international university campus atrium with oak tiered seating and sunlit glass walls',
    featured: true,
    challenge:
      'Maintain steady, high-quality student inquiry pipelines ahead of tight academic intake deadlines while lowering cost per enrolled student.',
    execution: [
      'Structured program-specific Google Search campaigns capturing high-intent prospective students and parent decision-makers.',
      'Deployed Meta Lead Form campaigns and retargeting sequences driving campus open-day RSVPs and prospectus downloads.',
      'Aligned lead capture fields directly with admissions CRM workflows to improve counselor response speed and qualification rates.',
      'Built organic course-guide SEO content to capture early-stage student research throughout the academic calendar.',
    ],
    outcomes: [
      { metric: 'Qualified Leads', detail: 'Higher counselor-verified application conversion rate' },
      { metric: 'Intake Pacing', detail: 'Consistent enrollment velocity across seasonal admissions cycles' },
      { metric: 'Full-Funnel', detail: 'Combined Search intent, social retargeting & CRM follow-up' },
    ],
    platforms: ['Google Ads', 'Meta Lead Ads', 'SEO', 'CRM Automation', 'Google Analytics'],
  },
  {
    id: 'mckleenz-dubai',
    company: 'McKleenz',
    clients: ['McKleenz UAE'],
    role: 'Digital Marketing, SEO & Social Media Manager',
    location: 'Dubai, UAE',
    period: 'Dec 2022 – Dec 2024',
    category: 'Ecommerce & Services',
    theme: 'cobalt',
    headline: 'Full-Funnel Organic Traffic Scaling & Conversion Architecture',
    summary:
      'Built and executed an integrated SEO, Google Ads, and Facebook acquisition engine over two years, lifting organic website traffic by 60% and conversions by 40% across the UAE.',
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
    clients: ['Multi-Sector UAE Client Portfolio'],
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
    clients: ['A&A Associate LLC Dubai'],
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
    clients: ['NdimensionZ Enterprise Tech Clients'],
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
    clients: ['ColorMean Dubai', 'Acodez Portfolio Brands'],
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
      'Managed 46 Google Ads campaigns (AED 325K spend), generating 36.8K clicks and 7.14K conversions at AED 45.56 cost per conversion (19.4% CVR).',
      'Promoted 6+ healthcare service categories through Google Ads, Meta Ads, and SEO across 15+ premium Dubai locations.',
      'Contributed to 30% lead-generation growth and 25% ROI improvement while coordinating offline mall activations and medical compliance.',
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
