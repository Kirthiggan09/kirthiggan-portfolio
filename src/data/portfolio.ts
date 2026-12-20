export type AmbientThemeKey = 'default' | 'cropshield' | 'truecost' | 'rockmelon';

export interface AmbientPalette {
  primary: string;
  secondary: string;
  glowRgba: string;
  softRgba: string;
  label: string;
}

export interface KineticProject {
  id: string;
  themeKey: Exclude<AmbientThemeKey, 'default'>;
  number: string;
  title: string;
  badge: string;
  summary: string;
  tech: string[];
  image: string;
  imageAlt: string;
  frameStyle: 'studio' | 'browser' | 'bezel';
  browserUrl?: string;
  liveUrl?: string;
  githubUrl: string;
  posterUrl?: string;
  accentHex: string;
  story: {
    role: string;
    year: string;
    challenge: string;
    solution: string;
    impact: string;
    metrics: Array<{ label: string; value: string }>;
  };
}

export interface SkillPillSpec {
  id: string;
  label: string;
  accent: string;
  tint: string;
  border: string;
}

export interface HonorRow {
  number: string;
  award: string;
  event: string;
  project: string;
  accentHex: string;
}

export const AMBIENT_PALETTES: Record<AmbientThemeKey, AmbientPalette> = {
  default: {
    primary: '#6366F1',
    secondary: '#22D3EE',
    glowRgba: 'rgba(99, 102, 241, 0.22)',
    softRgba: 'rgba(34, 211, 238, 0.14)',
    label: 'SPATIAL // DEFAULT',
  },
  cropshield: {
    primary: '#10B981',
    secondary: '#34D399',
    glowRgba: 'rgba(16, 185, 129, 0.24)',
    softRgba: 'rgba(52, 211, 153, 0.12)',
    label: 'CROPSHIELD // EMERALD',
  },
  truecost: {
    primary: '#3B82F6',
    secondary: '#60A5FA',
    glowRgba: 'rgba(59, 130, 246, 0.24)',
    softRgba: 'rgba(96, 165, 250, 0.14)',
    label: 'TRUECOST // COBALT',
  },
  rockmelon: {
    primary: '#14B8A6',
    secondary: '#F59E0B',
    glowRgba: 'rgba(20, 184, 166, 0.24)',
    softRgba: 'rgba(245, 158, 11, 0.12)',
    label: 'ROCKMELON // AMBER-TEAL',
  },
};

export const portfolioData = {
  brand: {
    wordmark: 'KIRTHIGGAN.',
    statusBadge: 'AI ENGINEER & WEB BUILDER • UTM • MAYBANK SCHOLAR',
    firstName: 'KIRTHIGGAN',
    lastName: 'SARAVANAN',
    subtitle:
      'Crafting intelligent AI systems and interactive web experiences that actually ship.',
    portraitUrl: '/images/portrait.jpg',
    portraitAlt: 'Kirthiggan Saravanan',
    resumeUrl: '/resume.pdf',
  },

  navLinks: [
    { label: 'Work', href: '#work' },
    { label: 'Playground', href: '#playground' },
    { label: 'Contact', href: '#contact' },
  ],

  projects: [
    {
      id: 'cropshield-agromadani',
      themeKey: 'cropshield',
      number: '01',
      title: 'CropShield AI & AGROMADANI',
      badge: 'Gold Medal, Malaysia Techlympics 2026 • 1st Prize, UTM AI Showcase',
      summary:
        'Smart agriculture ecosystem combining AI leaf pathology, Sentinel Mini IoT monitoring, and an autonomous field-inspection rover.',
      tech: ['Python', 'Computer Vision', 'IoT', 'Autonomous Robotics'],
      image: '/images/cropshield.jpg',
      imageAlt: 'Autonomous Agromadani rover hardware with live chilli plants',
      frameStyle: 'studio',
      githubUrl: 'https://github.com/Kirthiggan09',
      posterUrl: '/cropshield-poster.pdf',
      accentHex: '#10B981',
      story: {
        role: 'AI & Systems Lead — Team ELIZA',
        year: '2026',
        challenge:
          'Chilli farms suffer cascading yield losses when foliar infections like leaf spot, chlorosis, and fungal outbreaks spread unnoticed across blocks before manual inspection arrives.',
        solution:
          'Architected a unified three-part smart farming platform linking the CropShield AI mobile leaf pathology scanner, weather-resistant Sentinel Mini IoT sensors, and an autonomous 4WD field-inspection rover orchestrated by an environmental risk response engine.',
        impact:
          'Won Gold Medal at Malaysia Techlympics 2026 (Category 6.4B, KL Zonal), took 1st Prize at the UTM AI Showcase (Faculty of AI), and earned Intellectual Property (IP) recognition granted by UTM.',
        metrics: [
          { label: 'Award', value: 'Gold Medal' },
          { label: 'UTM Showcase', value: '1st Prize' },
          { label: 'Recognition', value: 'UTM IP Granted' },
        ],
      },
    },
    {
      id: 'truecost-ai',
      themeKey: 'truecost',
      number: '02',
      title: 'TrueCost AI',
      badge: 'Financial AI Co-Pilot',
      summary:
        'Predictive car affordability platform uncovering hidden Total Cost of Ownership (fuel, maintenance, insurance, depreciation) beyond monthly installments.',
      tech: ['Web App', 'Predictive Modeling', 'Financial AI'],
      image: '/images/truecost.jpg',
      imageAlt: 'TrueCost AI car affordability landing page',
      frameStyle: 'browser',
      browserUrl: 'true-cost-main.vercel.app',
      liveUrl: 'https://true-cost-main.vercel.app',
      githubUrl: 'https://github.com/Kirthiggan09',
      accentHex: '#3B82F6',
      story: {
        role: 'AI Engineer',
        year: '2026',
        challenge:
          'Car buyers routinely judge affordability purely by headline monthly loan installments while missing recurring fuel burn, maintenance, insurance, road tax, and steep 5-year resale depreciation.',
        solution:
          'Built a predictive Total Cost of Ownership engine and Resale Value Predictor paired with an AI Financial Co-Pilot delivering a frictionless 3-minute affordability reality check with zero signup.',
        impact:
          'Live in production on Vercel, helping everyday buyers visualize true monthly financial impact and avoid long-term automotive overextension.',
        metrics: [
          { label: 'Deployment', value: 'Live on Vercel' },
          { label: 'Experience', value: '3-Min Check' },
          { label: 'Core Engine', value: 'TCO + Resale ML' },
        ],
      },
    },
    {
      id: 'rockmelon-vision',
      themeKey: 'rockmelon',
      number: '03',
      title: 'Rockmelon Vision & AgroAssist',
      badge: 'Field-Deployed Prototype',
      summary:
        'Real-time greenhouse computer vision for rockmelon leaf disease detection paired with an AI farming copilot chatbot.',
      tech: ['Python', 'Computer Vision', 'CNNs', 'AI Chatbot'],
      image: '/images/rockmelon.jpg',
      imageAlt: 'Rockmelon greenhouse live camera feed with CV detections and AgroAssist AI Copilot',
      frameStyle: 'bezel',
      githubUrl: 'https://github.com/Kirthiggan09',
      accentHex: '#14B8A6',
      story: {
        role: 'Computer Vision Engineer',
        year: '2025 – 2026',
        challenge:
          'Lab-trained foliar disease classifiers break down under natural greenhouse glare and occlusion—and raw bounding boxes alone rarely translate into concrete agronomy action for growers.',
        solution:
          'Trained and field-validated a low-latency CNN computer vision pipeline (~14ms inference) for live rockmelon greenhouse streams, paired directly with the AgroAssist AI Copilot for actionable spray and irrigation guidance.',
        impact:
          'Successfully deployed and tested in a real-world agricultural greenhouse setting, delivering practical row-level accuracy and immediate decision support.',
        metrics: [
          { label: 'Latency', value: '14ms / Frame' },
          { label: 'Environment', value: 'Live Greenhouse' },
          { label: 'Copilot', value: 'AgroAssist AI' },
        ],
      },
    },
  ] as KineticProject[],

  playgroundSkills: [
    {
      id: 'react',
      label: 'React & Next.js',
      accent: '#60A5FA',
      tint: 'rgba(59, 130, 246, 0.14)',
      border: 'rgba(96, 165, 250, 0.42)',
    },
    {
      id: 'tailwind',
      label: 'Tailwind CSS',
      accent: '#38BDF8',
      tint: 'rgba(56, 189, 248, 0.14)',
      border: 'rgba(56, 189, 248, 0.42)',
    },
    {
      id: 'framer',
      label: 'Framer Motion',
      accent: '#C084FC',
      tint: 'rgba(192, 132, 252, 0.15)',
      border: 'rgba(192, 132, 252, 0.42)',
    },
    {
      id: 'python',
      label: 'Python',
      accent: '#FBBF24',
      tint: 'rgba(251, 191, 36, 0.14)',
      border: 'rgba(251, 191, 36, 0.42)',
    },
    {
      id: 'cv',
      label: 'Computer Vision',
      accent: '#34D399',
      tint: 'rgba(16, 185, 129, 0.15)',
      border: 'rgba(52, 211, 153, 0.45)',
    },
    {
      id: 'ml',
      label: 'Machine Learning',
      accent: '#818CF8',
      tint: 'rgba(129, 140, 248, 0.15)',
      border: 'rgba(129, 140, 248, 0.45)',
    },
    {
      id: 'rag',
      label: 'RAG Chatbots',
      accent: '#2DD4BF',
      tint: 'rgba(20, 184, 166, 0.15)',
      border: 'rgba(45, 212, 191, 0.45)',
    },
    {
      id: 'iot',
      label: 'IoT & Robotics',
      accent: '#FB923C',
      tint: 'rgba(251, 146, 60, 0.14)',
      border: 'rgba(251, 146, 60, 0.42)',
    },
    {
      id: 'predictive',
      label: 'Predictive AI',
      accent: '#A78BFA',
      tint: 'rgba(167, 139, 250, 0.15)',
      border: 'rgba(167, 139, 250, 0.42)',
    },
    {
      id: 'ui',
      label: 'UI Engineering',
      accent: '#F472B6',
      tint: 'rgba(244, 114, 182, 0.14)',
      border: 'rgba(244, 114, 182, 0.42)',
    },
  ] as SkillPillSpec[],

  honors: [
    {
      number: '01',
      award: 'Gold Medal',
      event: 'Malaysia Techlympics 2026',
      project: 'CropShield AI',
      accentHex: '#10B981',
    },
    {
      number: '02',
      award: '1st Prize',
      event: 'UTM AI Showcase',
      project: 'AGROMADANI',
      accentHex: '#3B82F6',
    },
    {
      number: '03',
      award: '2nd Place (RM2,000)',
      event: 'Cisco AI Hackathon',
      project: 'TapTrivia',
      accentHex: '#14B8A6',
    },
    {
      number: '04',
      award: 'Scholar',
      event: 'Maybank Group Scholarship',
      project: 'BSc AI Hons, UTM',
      accentHex: '#F59E0B',
    },
  ] as HonorRow[],

  contact: {
    cta: "LET'S BUILD SOMETHING UNREAL.",
    email: 'svkirthiggan@gmail.com',
    phone: '+60102093916',
    githubUrl: 'https://github.com/Kirthiggan09',
    linkedinUrl: 'https://www.linkedin.com/in/kirthiggan-saravanan',
    resumeUrl: '/resume.pdf',
  },
} as const;
