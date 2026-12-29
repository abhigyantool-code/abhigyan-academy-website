export const site = {
  name: 'Abhigyan Academy',
  tagline: 'Think Defence, Think Abhigyan',
  established: 1993,
  phoneDisplay: '(+91) 95405 04779',
  phoneHref: 'tel:+919540504779',
  whatsappNumber: '919540504779',
  address: '3rd Floor, Kalpana Market, Guwahati Club, Guwahati, Assam 781003',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=Abhigyan+Academy+Kalpana+Market+Guwahati+Club+Guwahati',
  appHref: 'https://play.google.com/store/apps/details?id=co.groot.ichzy',
  socials: [
    { label: 'Facebook', href: 'https://www.facebook.com/Abhigyanacademy1/' },
    { label: 'Instagram', href: 'https://www.instagram.com/academyabhigyan/' },
    { label: 'YouTube', href: 'https://www.youtube.com/@Abhigyan_Academy' },
  ],
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Courses', href: '#courses' },
  { label: 'The Path', href: '#path' },
  { label: 'Mentors', href: '#mentors' },
  { label: 'Results', href: '#results' },
  { label: 'Reviews', href: '#reviews' },
]

export const exams = ['NDA', 'CDS', 'AFCAT', 'CAPF (AC)', 'SSB Interview', 'Sainik School (AISSEE)']

export type Course = {
  id: string
  exam: string
  name: string
  summary: string
  audience: string
  leadsTo: string
  duration?: string
}

export const courses: Course[] = [
  {
    id: 'nda-foundation',
    exam: 'NDA',
    name: 'NDA Foundation Course',
    summary: 'Best for Class 11 students preparing for NDA.',
    audience: 'Class 11 students',
    leadsTo: 'National Defence Academy, Khadakwasla — Army, Navy and Air Force wings',
    duration: '2 years',
  },
  {
    id: 'nda-target',
    exam: 'NDA',
    name: 'NDA Target Course',
    summary: 'Intensive training, both written and physical, for Class 12 aspirants.',
    audience: 'Class 12 aspirants',
    leadsTo: 'National Defence Academy, Khadakwasla — Army, Navy and Air Force wings',
  },
  {
    id: 'cds',
    exam: 'CDS',
    name: 'CDS Regular Course',
    summary: 'Tailored for graduates and final-year students.',
    audience: 'Graduates and final-year students',
    leadsTo: 'IMA Dehradun, INA Ezhimala, AFA Hyderabad and OTA Chennai',
  },
  {
    id: 'afcat',
    exam: 'AFCAT',
    name: 'AFCAT Regular Course',
    summary: 'Learn from experienced faculty to crack AFCAT.',
    audience: 'Indian Air Force aspirants',
    leadsTo: 'Flying and Ground Duty branches of the Indian Air Force',
  },
  {
    id: 'capf',
    exam: 'CAPF',
    name: 'CAPF (AC) Regular Course',
    summary: 'Dedicated preparation for the Assistant Commandant exam.',
    audience: 'Graduates aiming for the Central Armed Police Forces',
    leadsTo: 'Assistant Commandant in BSF, CRPF, CISF, ITBP and SSB',
  },
  {
    id: 'ssb',
    exam: 'SSB',
    name: 'SSB Interview Course',
    summary:
      'Expert-led SSB programme including PI, psych tests, GTO training and OLQ development.',
    audience: 'Candidates who have cleared a written exam',
    leadsTo: 'Recommendation at the Services Selection Board',
  },
]

export const courseIncludes = [
  'Weekly mock tests',
  'Offline & online batches',
  'Up-to-date study material',
  'Access to the learning app',
]

export const pathSteps = [
  {
    stage: 'Written examination',
    detail:
      'NDA, CDS, AFCAT and CAPF all begin on paper. Subject classes, up-to-date study material and weekly mock tests build the speed and accuracy the cut-off demands.',
    support: 'Classes · Study material · Weekly mock tests',
  },
  {
    stage: 'SSB interview',
    detail:
      'Screening, psychological tests, group tasks and the personal interview. Ex-army mentors train you on PI, psych tests, GTO tasks and Officer Like Qualities.',
    support: 'PI · Psych tests · GTO training · OLQ development',
  },
  {
    stage: 'Physical readiness',
    detail:
      'An officer is built outside the classroom too. Physical training sessions and competitive sport build stamina, discipline, teamwork and resilience.',
    support: 'Physical sessions · Sports · Team tournaments',
  },
  {
    stage: 'Merit list',
    detail:
      'Not every aspirant makes the list on the first attempt. Lifetime coaching till selection means you keep training with us until your name is on it.',
    support: 'Lifetime coaching till selection',
  },
  {
    stage: 'The academy gates',
    detail:
      'You report for training and begin the journey to your commission. This is the day every class, every test and every early morning was for.',
    support: 'Earn the commission. Wear the uniform.',
  },
]

export const regions = [
  'Assam',
  'Manipur',
  'Nagaland',
  'Meghalaya',
  'Mizoram',
  'Tripura',
  'Arunachal Pradesh',
]

export const mentors = [
  { name: 'Col. Jyoti Prasad Saikia', role: 'Instructor', image: '/images/mentors/saikia.jpg' },
  { name: 'Alongbar Narzary', role: 'Faculty', image: '/images/mentors/narzary.jpg' },
  { name: 'Niky Kalita', role: 'Instructor', image: '/images/mentors/niky.jpg' },
  { name: 'Pallabi Borthakur', role: 'Faculty', image: '/images/mentors/pallabi.jpg' },
  { name: 'Swapnaneel Mazumdar', role: 'Instructor', image: '/images/mentors/swapnaneel.jpg' },
]

export const reviews = [
  {
    name: 'Manish Bahety',
    text: "It's a premium academy for CDS exam preparation. I have been a student and I have realised their teachers are the best in the entire North East.",
  },
  { name: 'Pranob Das', text: 'Best in Guwahati for CDS exam preparation.' },
  {
    name: 'Jayashree Rana',
    text: 'Best NDA coaching in the entire North East. I am from Shillong and have seen myself how much extra care they take while dealing with any problems of the students. You have to put in the effort to clear the exam — you will get all the facilities.',
  },
  {
    name: 'Dayamay Biswas',
    text: 'I am a student preparing here and I can say this for sure — this is the best in the North East for CDS exam preparation and SSB guidance. Management, books and teachers are quite helpful.',
  },
  {
    name: 'Baby Paul',
    text: 'NDA preparation is good here. You can vouch for them if you are from Nagaland or Shillong.',
  },
  {
    name: 'Anurag Singh',
    text: 'Best platform for the preparation of defence examinations, both written and interview. Focuses on holistic development of the students.',
  },
]
