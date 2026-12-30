export type ForceKey = 'army' | 'navy' | 'airforce' | 'coastguard' | 'merchant' | 'triservice'
export type QualificationKey =
  | '10th'
  | '12th'
  | '12th_pcm'
  | 'graduate'
  | 'btech'
  | 'bsc_nursing'
  | 'diploma'
export type GenderFilter = 'all' | 'men' | 'women'
export type CourseSource = 'popular' | 'women' | 'merchant'
export type ProgressStepId =
  | 'aspirant'
  | 'applicant'
  | 'written_cleared'
  | 'ssb_cleared'
  | 'commissioned'

export interface DefenceCourse {
  slug: string
  name: string
  fullName: string
  force: string
  forceKey: ForceKey
  source: CourseSource
  examType: 'written' | 'ssb-direct' | 'both'
  examLabel: string
  ageMin: number
  ageMax: number
  ageLabel: string
  minQualification: string
  acceptedQualifications: QualificationKey[]
  gender: GenderFilter
  salary: string
  examBody: string
  serviceDuration: string
  description: string
  accentHex: string
  features: string[]
  highlights: { label: string; value: string }[]
  stages: string[]
  officialUrl: string
  isWomenFriendly: boolean
  womenNote?: string
}

export const FORCE_ACCENTS: Record<ForceKey, string> = {
  army: '#6abf67',
  navy: '#5b9bd5',
  airforce: '#e6a430',
  coastguard: '#22d3ee',
  merchant: '#5b9bd5',
  triservice: '#6abf67',
}

export const QUALIFICATION_OPTIONS: { value: QualificationKey; label: string; rank: number }[] = [
  { value: '10th', label: '10th Pass (Matric)', rank: 1 },
  { value: '12th', label: '12th Pass (Arts / Commerce / Bio)', rank: 2 },
  { value: '12th_pcm', label: '12th Pass (PCM)', rank: 2 },
  { value: 'diploma', label: 'Engineering Diploma', rank: 2 },
  { value: 'graduate', label: 'Graduate (Any Stream)', rank: 3 },
  { value: 'bsc_nursing', label: 'B.Sc Nursing', rank: 3 },
  { value: 'btech', label: 'B.Tech / B.E.', rank: 3 },
]

export const PROGRESS_STEPS: { id: ProgressStepId; label: string; description: string }[] = [
  {
    id: 'aspirant',
    label: 'Aspirant',
    description: 'Shortlisted entry, reviewing eligibility, syllabus, and official cycle dates.',
  },
  {
    id: 'applicant',
    label: 'Applicant',
    description: 'Submitted application on the official recruitment portal and started mock drills.',
  },
  {
    id: 'written_cleared',
    label: 'Cleared Written',
    description: 'Passed written exam cut-off and preparing for SSB/AFSB/PFT assessments.',
  },
  {
    id: 'ssb_cleared',
    label: 'Cleared SSB',
    description: 'Recommended by the selection board and awaiting medicals and merit list.',
  },
  {
    id: 'commissioned',
    label: 'Commissioned',
    description: 'Joined training academy and earned selection / commission.',
  },
]

export const DEFENCE_COURSES: DefenceCourse[] = [
  {
    slug: 'nda',
    name: 'NDA',
    fullName: 'National Defence Academy & Naval Academy',
    force: 'Army / Navy / Air Force',
    forceKey: 'triservice',
    source: 'popular',
    examType: 'both',
    examLabel: 'Written + SSB',
    ageMin: 16.5,
    ageMax: 19.5,
    ageLabel: '16.5–19.5 yrs',
    minQualification: '12th Pass',
    acceptedQualifications: ['12th', '12th_pcm', 'diploma', 'graduate', 'btech', 'bsc_nursing'],
    gender: 'all',
    salary: '₹56,100–₹1,77,500 / mo (Level 10 after training)',
    examBody: 'UPSC',
    serviceDuration: 'Permanent Commission (20+ yrs)',
    description:
      'Premier tri-service officer entry immediately after Class 12. Train at NDA Khadakwasla before specializing at IMA, INA, or AFA. Open to both men and women.',
    accentHex: FORCE_ACCENTS.army,
    features: [
      'Mathematics (300 marks) + GAT (600 marks) written coaching',
      'Weekly OMR mock tests modeled on UPSC difficulty',
      'Full 5-day SSB preparation (PPDT, Psych, GTO, PI)',
      'Physical fitness & morning obstacle drills in Guwahati',
    ],
    highlights: [
      { label: 'Frequency', value: 'Twice a year (NDA I & II)' },
      { label: 'Training', value: '3 yrs NDA + 1 yr Service Academy' },
      { label: 'Stipend', value: '₹56,100 / mo during service academy' },
      { label: 'Wings', value: 'Army (any 12th), Navy & AF (12th PCM)' },
    ],
    stages: ['UPSC Written Exam', '5-Day SSB Interview', 'Medical Board', 'All-India Merit List'],
    officialUrl: 'https://upsc.gov.in',
    isWomenFriendly: true,
    womenNote: 'Open to unmarried female candidates across Army, Navy, and Air Force wings.',
  },
  {
    slug: 'cds',
    name: 'CDS',
    fullName: 'Combined Defence Services Examination',
    force: 'Army / Navy / Air Force',
    forceKey: 'navy',
    source: 'popular',
    examType: 'both',
    examLabel: 'Written + SSB',
    ageMin: 19,
    ageMax: 25,
    ageLabel: '19–25 yrs',
    minQualification: 'Graduate',
    acceptedQualifications: ['graduate', 'btech', 'bsc_nursing'],
    gender: 'all',
    salary: '₹56,100–₹1,77,500 / mo + MSP ₹15,500',
    examBody: 'UPSC',
    serviceDuration: 'Permanent (IMA/INA/AFA) or Short Service 10+4 yrs (OTA)',
    description:
      'Direct officer entry for graduates and final-year students into IMA Dehradun, INA Ezhimala, AFA Hyderabad, and OTA Chennai (men & women).',
    accentHex: FORCE_ACCENTS.navy,
    features: [
      'Targeted prep for English, General Knowledge & Elementary Maths',
      'OTA-focused track (no Mathematics paper required)',
      'Ex-army officer mentorship for Personal Interview & Psych tests',
      'Lifetime coaching till selection for enrolled cadets',
    ],
    highlights: [
      { label: 'Frequency', value: 'Twice a year (CDS I & II)' },
      { label: 'Academies', value: 'IMA, INA, AFA & OTA Chennai' },
      { label: 'Women Entry', value: 'OTA Chennai (SSC Non-Tech)' },
      { label: 'Maths Paper', value: 'Not required for OTA' },
    ],
    stages: ['UPSC Written Exam', '5-Day SSB Interview', 'Medical Board', 'Academy Merit List'],
    officialUrl: 'https://upsc.gov.in',
    isWomenFriendly: true,
    womenNote: 'Female graduates can apply for Officers Training Academy (OTA), Chennai.',
  },
  {
    slug: 'afcat',
    name: 'AFCAT',
    fullName: 'Air Force Common Admission Test',
    force: 'Indian Air Force',
    forceKey: 'airforce',
    source: 'popular',
    examType: 'both',
    examLabel: 'Written + AFSB',
    ageMin: 20,
    ageMax: 26,
    ageLabel: '20–26 yrs',
    minQualification: 'Graduate / B.Tech',
    acceptedQualifications: ['graduate', 'btech'],
    gender: 'all',
    salary: '₹56,100–₹1,77,500 / mo + Flying Allowance ₹25,000',
    examBody: 'Indian Air Force (CDAC)',
    serviceDuration: '14 yrs (Flying) / 10+4 yrs (Ground Duty)',
    description:
      'Fast-track gateway to Flying and Ground Duty (Technical & Non-Technical) branches of the Indian Air Force with computer-based testing and AFSB.',
    accentHex: FORCE_ACCENTS.airforce,
    features: [
      'CBT speed drills for Verbal, Numerical, Reasoning & Military Aptitude',
      'Separate EKT technical module prep for B.Tech aspirants',
      'Dedicated AFSB & PABT/CPSS guidance sessions',
      'Current affairs capsule focused on aviation & defence',
    ],
    highlights: [
      { label: 'Frequency', value: 'Twice a year (Feb & Aug)' },
      { label: 'Flying Age', value: '20–24 yrs (26 w/ CPL)' },
      { label: 'Ground Duty Age', value: '20–26 yrs' },
      { label: 'Exam Mode', value: 'Computer-Based Test (CBT)' },
    ],
    stages: ['AFCAT CBT (+EKT if Tech)', 'AFSB Interview', 'CPSS (Flying)', 'Medical & Merit'],
    officialUrl: 'https://afcat.cdac.in',
    isWomenFriendly: true,
    womenNote: 'Open to women in both Flying Branch and Ground Duty (Tech & Non-Tech).',
  },
  {
    slug: 'ssb-gd',
    name: 'SSB GD',
    fullName: 'General Duty Soldier & Constable Entry (SSB GD)',
    force: 'Indian Army',
    forceKey: 'army',
    source: 'popular',
    examType: 'written',
    examLabel: 'Agniveer GD',
    ageMin: 17.5,
    ageMax: 23,
    ageLabel: '17.5–23 yrs',
    minQualification: '10th Pass',
    acceptedQualifications: ['10th', '12th', '12th_pcm', 'diploma', 'graduate', 'btech', 'bsc_nursing'],
    gender: 'all',
    salary: '₹30,000–₹40,000 / mo + Seva Nidhi package (~₹11.7L)',
    examBody: 'Indian Army / Recruitment Rally',
    serviceDuration: '4 yrs (up to 25% retained for permanent service)',
    description:
      'Structured foundation programme for General Duty (GD) aspirants covering online CEE exam prep, 1.6 km run conditioning, and document verification.',
    accentHex: FORCE_ACCENTS.army,
    features: [
      'Complete General Science, GK & Basic Maths syllabus',
      'Timed 1.6 km running & push-up/pull-up physical sessions',
      'Daily practice sets tailored for CEE computer tests',
      'Bilingual classroom guidance (English / Hindi / Assamese support)',
    ],
    highlights: [
      { label: 'Physical Run', value: '1.6 km (5m 30s Group I)' },
      { label: 'Selection', value: 'Online CEE + Rally PFT + Medical' },
      { label: 'Seva Nidhi', value: 'Tax-free exit corpus after 4 yrs' },
      { label: 'Eligibility', value: '10th Pass with min 45% aggregate' },
    ],
    stages: ['Online CEE', 'Physical Fitness Test', 'Physical Measurement', 'Medical Exam'],
    officialUrl: 'https://joinindianarmy.nic.in',
    isWomenFriendly: true,
    womenNote: 'Includes guidance for Women Military Police (WMP) General Duty intake.',
  },
  {
    slug: 'ssb-bd',
    name: 'SSB BD',
    fullName: 'Technical & Tradesman / Basic Duty Entry (SSB BD)',
    force: 'Indian Army',
    forceKey: 'coastguard',
    source: 'popular',
    examType: 'written',
    examLabel: 'Agniveer BD',
    ageMin: 17.5,
    ageMax: 23,
    ageLabel: '17.5–23 yrs',
    minQualification: '10th Pass',
    acceptedQualifications: ['10th', '12th', '12th_pcm', 'diploma', 'graduate', 'btech', 'bsc_nursing'],
    gender: 'all',
    salary: '₹30,000–₹40,000 / mo + Seva Nidhi package',
    examBody: 'Indian Army / Recruitment Rally',
    serviceDuration: '4 yrs (with permanent retention pathway)',
    description:
      'Focused coaching track for Basic Duty / Tradesman and support entries combining core written aptitude with rally physical standards and medical readiness.',
    accentHex: FORCE_ACCENTS.coastguard,
    features: [
      'Logical Reasoning, GK & Quantitative Aptitude foundations',
      'Structured endurance and agility training on the ground',
      'Trade-specific interview and documentation checklist',
      'Weekly progress evaluation and remedial doubt sessions',
    ],
    highlights: [
      { label: 'Written Focus', value: 'GK, Reasoning & Basic Maths' },
      { label: 'Physical Drill', value: '1.6 km run, beam, ditch & zig-zag' },
      { label: 'Support', value: 'Hostel & PG guidance in Guwahati' },
      { label: 'Eligibility', value: '10th Pass (stream-flexible)' },
    ],
    stages: ['Online Written CEE', 'Rally PFT & PMT', 'Trade Screening', 'Medical & Merit'],
    officialUrl: 'https://joinindianarmy.nic.in',
    isWomenFriendly: false,
  },
  {
    slug: 'agniveer',
    name: 'Agniveer',
    fullName: 'Agnipath Scheme — Army, Navy & Air Force',
    force: 'Army / Navy / Air Force',
    forceKey: 'army',
    source: 'women',
    examType: 'written',
    examLabel: 'Written + PFT',
    ageMin: 17.5,
    ageMax: 23,
    ageLabel: '17.5–23 yrs',
    minQualification: '10th / 12th',
    acceptedQualifications: ['10th', '12th', '12th_pcm', 'diploma', 'graduate', 'btech', 'bsc_nursing'],
    gender: 'all',
    salary: '₹30,000 (Yr 1) → ₹40,000 (Yr 4) + ₹10.04L Seva Nidhi',
    examBody: 'Army / Navy / IAF Recruitment Boards',
    serviceDuration: '4 yrs (25% absorbed permanently)',
    description:
      'Unified coaching for Agniveer Vayu (Air Force), Agniveer SSR/MR (Navy), and Agniveer Army GD/Tech/Clerk entries across both written and physical tests.',
    accentHex: FORCE_ACCENTS.army,
    features: [
      'Parallel tracks for X/Y Group (Air Force), SSR/MR (Navy), Army',
      'Adaptive readiness tests matching official CBT interface',
      'Morning ground PFT conditioning + height/weight monitoring',
      'Open batches for both male and female Agniveer aspirants',
    ],
    highlights: [
      { label: 'Air Force', value: 'Agniveer Vayu (Science & Non-Science)' },
      { label: 'Navy', value: 'SSR (12th PCM) & MR (10th Pass)' },
      { label: 'Army', value: 'GD, Technical, Clerk/SKT & WMP' },
      { label: 'Retention', value: 'Up to 25% regular cadre opportunity' },
    ],
    stages: ['CBT Written Test', 'Adaptability / PFT', 'Medical Examination', 'Final Enrolment List'],
    officialUrl: 'https://agnipathvayu.cdac.in',
    isWomenFriendly: true,
    womenNote: 'Includes Agniveer Vayu (Women), Navy SSR/MR (Women), and Army WMP preparation.',
  },
  {
    slug: 'merchant-navy',
    name: 'Merchant Navy',
    fullName: 'Merchant Navy Deck & Marine Engineering (IMU-CET)',
    force: 'Merchant Navy',
    forceKey: 'merchant',
    source: 'merchant',
    examType: 'both',
    examLabel: 'IMU-CET / Sponsorship',
    ageMin: 17,
    ageMax: 25,
    ageLabel: '17–25 yrs',
    minQualification: '12th PCM / Diploma',
    acceptedQualifications: ['12th_pcm', 'diploma', 'btech'],
    gender: 'all',
    salary: '₹60,000–₹2,50,000+ / mo (tax-free at sea, rank-based)',
    examBody: 'Indian Maritime University / Shipping Companies',
    serviceDuration: 'Contractual sea voyages (global commercial fleet)',
    description:
      'High-growth maritime career preparation covering IMU-CET entrance, shipping company sponsorship interviews, DNS/B.Sc Nautical Science, and B.Tech Marine pathways.',
    accentHex: FORCE_ACCENTS.navy,
    features: [
      'Physics, Chemistry, Mathematics & English mastery for IMU-CET',
      'Mock company sponsorship interviews & psychometric prep',
      'Guidance for DNS, B.Sc Nautical Science, Marine Engg & GME',
      'DG Shipping approved college selection & medical briefing',
    ],
    highlights: [
      { label: 'Primary Exam', value: 'IMU-CET (200 MCQs, 3 hrs)' },
      { label: 'Key Pathway', value: 'DNS (1 yr) / B.Sc Nautical (3 yrs)' },
      { label: 'Starting Pay', value: 'Cadet stipend → Officer tax-free pay' },
      { label: 'Medical', value: '6/6 vision (Deck), DG Shipping standards' },
    ],
    stages: ['IMU-CET Written Exam', 'Company Sponsorship Test', 'Interview & Psych', 'DG Shipping Medical'],
    officialUrl: 'https://www.imu.edu.in',
    isWomenFriendly: true,
    womenNote: 'Leading global shipping companies actively recruit women Deck & Engine officers.',
  },
]

export function getCourseBySlug(slug: string): DefenceCourse | undefined {
  return DEFENCE_COURSES.find((c) => c.slug === slug)
}

export function filterCourses(filter?: string | null): DefenceCourse[] {
  const f = (filter ?? '').trim().toLowerCase()
  if (!f || f === 'all') return DEFENCE_COURSES
  if (f === 'women') return DEFENCE_COURSES.filter((c) => c.isWomenFriendly)
  if (f === 'army') {
    return DEFENCE_COURSES.filter((c) => c.force.toLowerCase().includes('army'))
  }
  if (f === 'navy') {
    return DEFENCE_COURSES.filter((c) => c.force.toLowerCase().includes('navy'))
  }
  if (f === 'airforce') {
    return DEFENCE_COURSES.filter((c) => c.force.toLowerCase().includes('air force'))
  }
  return DEFENCE_COURSES.filter((c) => c.slug === f)
}

export interface EligibilityInput {
  dateOfBirth: string
  qualification: QualificationKey
  gender: GenderFilter
  preferredForce: 'all' | 'army' | 'navy' | 'airforce' | 'coastguard' | 'merchant'
}

export interface EligibilityEvaluation {
  course: DefenceCourse
  eligible: boolean
  reasons: string[]
}

export function calculateAgeYears(dobIso: string): number {
  const dob = new Date(dobIso)
  if (Number.isNaN(dob.getTime())) return -1
  const now = new Date()
  const diffMs = now.getTime() - dob.getTime()
  return diffMs / (1000 * 60 * 60 * 24 * 365.2425)
}

export function evaluateEligibility(input: EligibilityInput): {
  age: number
  eligible: EligibilityEvaluation[]
  ineligible: EligibilityEvaluation[]
} {
  const age = calculateAgeYears(input.dateOfBirth)
  const eligible: EligibilityEvaluation[] = []
  const ineligible: EligibilityEvaluation[] = []

  for (const course of DEFENCE_COURSES) {
    const reasons: string[] = []

    if (age < course.ageMin) {
      reasons.push(
        `Below minimum age (${course.ageMin} yrs required; current age is ${age.toFixed(1)} yrs).`,
      )
    } else if (age > course.ageMax) {
      reasons.push(
        `Above maximum age (${course.ageMax} yrs limit; current age is ${age.toFixed(1)} yrs).`,
      )
    }

    if (!course.acceptedQualifications.includes(input.qualification)) {
      reasons.push(`Requires ${course.minQualification} or higher matching stream.`)
    }

    if (input.gender === 'women' && !course.isWomenFriendly) {
      reasons.push('Currently male-only intake for this specific entry track.')
    }

    if (input.preferredForce !== 'all') {
      const forceLower = course.force.toLowerCase()
      const matchesForce =
        (input.preferredForce === 'army' && forceLower.includes('army')) ||
        (input.preferredForce === 'navy' &&
          forceLower.includes('navy') &&
          !forceLower.includes('merchant navy')) ||
        (input.preferredForce === 'airforce' && forceLower.includes('air force')) ||
        (input.preferredForce === 'merchant' && forceLower.includes('merchant navy')) ||
        (input.preferredForce === 'coastguard' && course.forceKey === 'coastguard')

      if (!matchesForce) {
        reasons.push(`Outside your selected force preference (${input.preferredForce}).`)
      }
    }

    const result: EligibilityEvaluation = {
      course,
      eligible: reasons.length === 0,
      reasons,
    }
    if (result.eligible) {
      eligible.push(result)
    } else {
      ineligible.push(result)
    }
  }

  return { age, eligible, ineligible }
}

export interface ExamNotificationItem {
  id: string
  examSlug: string
  title: string
  force: string
  accentHex: string
  cycle: string
  expectedWindow: string
  status: 'Upcoming' | 'Rolling Intake' | 'Open Cycle'
  summary: string
  officialUrl: string
}

export const EXAM_NOTIFICATIONS: ExamNotificationItem[] = [
  {
    id: 'nda-cycle',
    examSlug: 'nda',
    title: 'NDA & NA Examination Cycle',
    force: 'Army / Navy / Air Force',
    accentHex: FORCE_ACCENTS.army,
    cycle: 'Twice Yearly (NDA I & II)',
    expectedWindow: 'Notifications in Dec & May',
    status: 'Upcoming',
    summary:
      'UPSC publishes NDA & NA notifications for 12th appearing and passed candidates across Army, Navy, and Air Force wings.',
    officialUrl: 'https://upsc.gov.in',
  },
  {
    id: 'cds-cycle',
    examSlug: 'cds',
    title: 'CDS Examination Cycle',
    force: 'Army / Navy / Air Force',
    accentHex: FORCE_ACCENTS.navy,
    cycle: 'Twice Yearly (CDS I & II)',
    expectedWindow: 'Notifications in Dec & May',
    status: 'Upcoming',
    summary:
      'Graduate entry cycle for IMA Dehradun, INA Ezhimala, AFA Hyderabad, and OTA Chennai (men and women).',
    officialUrl: 'https://upsc.gov.in',
  },
  {
    id: 'afcat-cycle',
    examSlug: 'afcat',
    title: 'AFCAT Flying & Ground Duty',
    force: 'Indian Air Force',
    accentHex: FORCE_ACCENTS.airforce,
    cycle: 'Twice Yearly (Feb & Aug exams)',
    expectedWindow: 'Registrations in Dec & Jun',
    status: 'Open Cycle',
    summary:
      'Indian Air Force officer recruitment for Flying Branch and Technical / Non-Technical Ground Duty posts.',
    officialUrl: 'https://afcat.cdac.in',
  },
  {
    id: 'agniveer-rally',
    examSlug: 'agniveer',
    title: 'Agniveer CEE & Northeast Rally',
    force: 'Army / Navy / Air Force',
    accentHex: FORCE_ACCENTS.army,
    cycle: 'Annual ARO & Online CEE Schedule',
    expectedWindow: 'ARO Guwahati / Jorhat / Shillong updates',
    status: 'Rolling Intake',
    summary:
      'Check ARO-wise rally windows for Agniveer GD, Technical, Clerk/SKT, Navy SSR/MR, and Air Force Vayu.',
    officialUrl: 'https://joinindianarmy.nic.in',
  },
  {
    id: 'imu-cet-cycle',
    examSlug: 'merchant-navy',
    title: 'IMU-CET & Shipping Sponsorships',
    force: 'Merchant Navy',
    accentHex: FORCE_ACCENTS.coastguard,
    cycle: 'August & February Batches',
    expectedWindow: 'Sponsorship tests run 4–6 months prior',
    status: 'Rolling Intake',
    summary:
      'Apply early for top shipping company DNS sponsorships before the IMU-CET entrance test.',
    officialUrl: 'https://www.imu.edu.in',
  },
]

export interface ResourceItem {
  category: string
  title: string
  exam: string
  detail: string
  url: string
}

export const STUDY_RESOURCES: ResourceItem[] = [
  {
    category: 'Previous Year Papers',
    title: 'UPSC NDA & CDS Official Question Archive',
    exam: 'NDA / CDS',
    detail: 'Official PDF booklets for Mathematics, English, and General Ability Test from past 5 years.',
    url: 'https://upsc.gov.in/examinations/previous-question-papers',
  },
  {
    category: 'Practice Sets',
    title: 'AFCAT Model Papers & Syllabus Guide',
    exam: 'AFCAT',
    detail: 'Computer-based test mock pattern, EKT guidelines, and AFSB reporting checklists.',
    url: 'https://afcat.cdac.in',
  },
  {
    category: 'Standard Books',
    title: 'RS Aggarwal Quantitative Aptitude & Pathfinder NDA',
    exam: 'NDA / CDS / AFCAT',
    detail: 'Core classroom reference books used in Abhigyan Academy written preparation batches.',
    url: '/courses',
  },
  {
    category: 'SSB Preparation',
    title: 'PPDT, TAT, WAT, SRT & GTO Workbook',
    exam: 'SSB / AFSB',
    detail: 'Daily timed psychology writing drills and Officer Like Qualities (OLQ) reflection exercises.',
    url: '/courses/nda',
  },
  {
    category: 'Maritime Entrance',
    title: 'IMU-CET Syllabus & Sample Papers',
    exam: 'Merchant Navy',
    detail: 'PCM concept checklist, DG Shipping medical vision requirements, and DNS sponsorship prep.',
    url: 'https://www.imu.edu.in',
  },
  {
    category: 'Physical Readiness',
    title: '1.6 km Timed Run & PFT Conditioning Plan',
    exam: 'Agniveer / SSB GD',
    detail: '8-week progressive endurance, beam pull-up, push-up, and mobility schedule for rally readiness.',
    url: '/courses/agniveer',
  },
]
