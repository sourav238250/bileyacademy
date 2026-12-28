import { FacultyMember, Testimonial } from '../types';
import souravDindaImg from '../assets/images/sourav_dinda_director_official.jpg';

export const FOUNDER_INFO = {
  name: "Mr. Sourav Dinda",
  title: "Founder & Academic Director",
  shortTitle: "Founder & Academic Director, Biley Academy",
  imageUrl: souravDindaImg,
  qualifications: [
    "Master of Philosophy in Computer Science (M.Phil)",
    "Master of Computer Science (M.C.S.)",
    "B.Sc. (Computer Science) with Math and Physics as Minor Paper"
  ],
  experience: "20 Years (Academic & Industry)",
  metrics: [
    { label: "Total Experience", value: "20 Years", detail: "Academic & Industry Leadership" },
    { label: "Research Publications", value: "6", detail: "International Journals & Conferences" },
    { label: "Project Guidance", value: "100+", detail: "Graduate Level Mentorship" },
    { label: "Workshops & FDPs", value: "8+", detail: "2 FDPs & 6 National Workshops" },
    { label: "Conferences Organized", value: "1", detail: "Lead Academic Convener" }
  ],
  academicDistinctions: [
    { title: "M.Phil in Computer Science", desc: "Advanced research in computational algorithms and computer science systems." },
    { title: "Master of Computer Science (M.C.S.)", desc: "Post-graduate specialization in software architectures, data structures, and advanced computing." },
    { title: "B.Sc. (Computer Science)", desc: "Graduated with Mathematics and Physics as minor papers, bridging pure sciences and computational logic." }
  ],
  scholasticProfile: {
    researchPublications: 6,
    fdpAttended: 2,
    conferenceOrganized: 1,
    workshopParticipation: 6,
    projectGuidanceGraduate: 100
  },
  quote: "“Education is not the amount of information that is put into your brain and runs riot there, undigested all your life. We must have life-building, man-making, character-making assimilation of ideas.”",
  tagline: "Inspired by the fearless spirit of Swami Vivekananda (fondly called 'Biley' in his childhood)",
  messageParagraphs: [
    "Welcome to Biley Academy. When we laid the cornerstone of this institution, we had one singular conviction: every child is born with an innate spark of genius, waiting to be ignited by the right catalyst of conceptual clarity, compassionate mentorship, and rigorous practice.",
    "Named in reverence to the childhood name of Swami Vivekananda—'Biley'—our academy embodies the values of fearless inquiry, unshakeable self-confidence, and a relentless pursuit of knowledge. We do not believe in superficial rote memorization. Whether a student is in Class 2 discovering the joy of numbers, science, and languages, or in Class 11–12 mastering Computer Science, Mathematics, and Physical Sciences for board exams and engineering/higher secondary pathways, our pedagogy focuses on building bedrock foundations.",
    "With two decades of blended experience across academia and the technology industry, I believe that modern education must combine timeless human values with analytical and computational problem-solving. At Biley Academy, we equip every learner with state-of-the-art computer labs, hands-on science practicals, intimate batch attention, and dedicated 1-on-1 doubt clearing clinics.",
    "I invite parents and aspiring scholars to experience the Biley difference. Let us join hands to shape not just board toppers and future innovators, but confident, compassionate, and visionary leaders for tomorrow."
  ]
};

export const MISSION_VISION = {
  mission: {
    title: "Our Mission",
    subtitle: "Empowering Minds Through Conceptual Mastery & Character",
    points: [
      "Deliver rigorous, concept-centric classroom coaching tailored to the developmental stages from Class 2 through Class 12.",
      "Demystify complex subjects—Mathematics, Physical Sciences, Biological Sciences, Computer Programming, and English—through active visualization and lab practicals.",
      "Nurture analytical thinking and problem-solving resilience so students thrive in school board exams, Olympiads, and national competitive benchmarks (JEE / WBJEE / CUET).",
      "Maintain accessible, transparent mentorship where every student receives tailored attention regardless of their starting academic proficiency."
    ]
  },
  vision: {
    title: "Our Vision",
    subtitle: "A Benchmark of Pedagogical Excellence in Eastern India & Beyond",
    points: [
      "To be recognized as the most trusted educational ecosystem that bridges foundational schooling with high-stakes competitive entrance readiness.",
      "To foster an environment where intellectual curiosity is celebrated, scientific temper is cultivated, and moral integrity is seamlessly woven into education.",
      "To empower every young scholar to realize their fullest cognitive potential and emerge as innovative problem-solvers in science, technology, engineering, and humanistic fields."
    ]
  },
  coreValues: [
    {
      title: "Conceptual Clarity First",
      desc: "We prioritize understanding the 'why' and 'how' before applying formulas. No rote learning.",
      icon: "Lightbulb"
    },
    {
      title: "Individual Mentorship",
      desc: "Small batch sizes with personalized tracking, 1-on-1 doubt resolution, and parent-teacher synergy.",
      icon: "Users"
    },
    {
      title: "Hands-on Practical Labs",
      desc: "Fully equipped Physics, Chemistry, Biology, and Computer Labs for real experiential mastery.",
      icon: "FlaskConical"
    },
    {
      title: "Character & Discipline",
      desc: "Instilling punctuality, scientific temper, ethical leadership, and resilience inspired by Swami Vivekananda.",
      icon: "Award"
    }
  ]
};

export const FACULTY_MEMBERS: FacultyMember[] = [
  {
    id: "fac-0",
    name: "Respected Amarendra Nath Santra",
    role: "Retired Govt. Teacher",
    subjects: ["Physics", "Mechanics & Electrodynamics", "Board & Foundation"],
    qualification: "M.Sc. (Physics), B.Ed.",
    experience: "",
    bio: "Specializing in Mechanics, Electrodynamics, and Concept Clarity for Board & Foundation.",
    avatarUrl: "",
    achievement: "Retired Govt. Teacher • Physics Concept Clarity Mentor"
  },
  {
    id: "fac-1",
    name: "Mr. Sourav Dinda",
    role: "Founder & Academic Director (Computer Science & Science Lead)",
    subjects: ["Computer Science (Class 6-12)", "Python, Java & AI", "Physics & Mathematics (Minor Foundations)"],
    qualification: "M.Phil (Comp. Sc.), M.C.S., B.Sc. (Comp. Sc. with Math & Physics)",
    experience: "20 Years (Academic & Industry)",
    bio: "Visionary educator with 20 years of blended academic and industry leadership, 6 research publications, and 100+ project mentorships.",
    avatarUrl: souravDindaImg,
    achievement: "6 Research Papers, 100+ Projects Guided & 20 Yrs Academic Leadership"
  },
  {
    id: "fac-2",
    name: "Mr Buddhadeb Chakraborty",
    role: "Senior Faculty - Mathematics",
    subjects: ["Mathematics (Class 8-12)"],
    qualification: "M.Sc. Pure Mathematics, B.Ed",
    experience: "10+ Years",
    bio: "Master of Calculus, Trigonometry and Coordinate Geometry; famous for his rapid mental shortcuts and Olympiad problem sets.",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80",
    achievement: "Olympiad Math Specialist & Mental Shortcuts Master"
  },
  {
    id: "fac-3",
    name: "Miss Soumi Bhattacharya",
    role: "Assistant Faculty - Biology",
    subjects: ["Biology (Class 5-12)", "Speciality in Human Physiology"],
    qualification: "M.Sc ongoing (Vidyasagar University), B.Sc. Human Physiology (RNLKWC)",
    experience: "2+ Years",
    bio: "Speciality in Human Physiology; brings cell biology, organ systems, and genetics alive through detailed diagrams and line-by-line NCERT mastery.",
    avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80",
    achievement: "Specialist in Human Physiology & Biology Foundations"
  },
  {
    id: "fac-4",
    name: "Mr Soumyadip Dinda",
    role: "Assistant Faculty - Chemistry",
    subjects: ["Chemistry (Class 9-12)", "Organic Reaction Mechanisms"],
    qualification: "M.Sc. (Chemistry), B.Ed. (Final Year)",
    experience: "3+ Years",
    bio: "Makes complex organic mechanisms and inorganic crystal fields crystal clear with visual electron flow models.",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80",
    achievement: "Over 90% students score 90+ in Board Chemistry"
  },
  {
    id: "fac-5",
    name: "Mr. Tanay Mondal",
    role: "Senior Faculty - Computer Science",
    subjects: ["Computer Science (Class 6-12)", "Python, Java & Web Design", "Online Mode Only"],
    qualification: "M.Tech (CSE), B.Tech (CSE) (Calcutta University)",
    experience: "16+ Years",
    bio: "Passionate technologist teaching programming from visual algorithmic problem solving to OOPs, SQL and DSA in Class 12.",
    avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&auto=format&fit=crop&q=80",
    achievement: "Available in Online Mode only"
  },
  {
    id: "fac-6",
    name: "Mr Sanjay Dinda",
    role: "Senior Faculty - English Language & Literature",
    subjects: ["English (Class 5-12)", "Grammar, Comprehension & Public Speaking"],
    qualification: "M.A. English",
    experience: "6+ Years",
    bio: "Specialist in transforming students' expressive writing, grammar precision, and confident English elocution.",
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80",
    achievement: "Average English Board score of 92.6% across batches"
  },
  {
    id: "fac-7",
    name: "Mr. Sumantra Paul",
    role: "Senior Faculty - Computer Science",
    subjects: ["Computer Science (Class 6-12)", "Python, Java & Web Design, AI", "Online Mode Only"],
    qualification: "M.Tech (IT), M.Sc.(Physics) in Visva-Bharati University",
    experience: "7+ Years",
    bio: "Passionate technologist teaching programming from visual algorithmic problem solving to OOPs, SQL and DSA in Class 12.",
    avatarUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80",
    achievement: "Available in Online Mode only"
  },
  {
    id: "fac-8",
    name: "Mrs. Aritree Das Mukherjee",
    role: "Senior Faculty - English Language & Mass-Communication",
    subjects: ["English (Class 5-12)", "Grammar, Comprehension & Public Speaking"],
    qualification: "M.A. in Mass-Communication (English Medium), B.Ed. in English Major",
    experience: "10+ Years Exp in ICSE affiliated School",
    bio: "Specialist in transforming students' expressive writing, grammar precision, and confident English elocution.",
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=80",
    achievement: "Average English Board score of 92.6% across batches"
  },
  {
    id: "fac-9",
    name: "Mr. Ayan Dinda",
    role: "Assistant Faculty - Pure Science",
    subjects: ["Mathematics (Class 5-10)", "Physical/Life Science (Class 5-10)"],
    qualification: "B.Sc. (Pass)",
    experience: "7+ Years Exp in Teaching",
    bio: "Highly dedicated and motivated for students in Math, Physical/Life Science subjects (Class 5-10).",
    avatarUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop&q=80",
    achievement: "Average W.B./ English Board score of 94.6% across batches"
  },
  {
    id: "fac-10",
    name: "Mr. Subhadip Dinda",
    role: "Assistant Faculty",
    subjects: ["All Subjects (Class 1-5)"],
    qualification: "H.S. and Diploma in Elementary Education (D.El.Ed.)",
    experience: "7+ Years Exp in Teaching",
    bio: "Highly dedicated and motivated for students in All Subjects (Class 1-5).",
    avatarUrl: "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=400&auto=format&fit=crop&q=80",
    achievement: "Average W.B./ English Board score of 90.6% across batches"
  },
  {
    id: "fac-11",
    name: "Mrs. Purbasha Samanta",
    role: "Assistant Faculty",
    subjects: ["English, Bengali, Science & Math (Class 1-5)"],
    qualification: "M.A. (English), B.Ed.",
    experience: "3+ Years Exp in affiliated School",
    bio: "Specialist in transforming students' confidence in English, Bengali, Science and Math (Class 1-5).",
    avatarUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=80",
    achievement: "Average English Board score of 92.6% across batches"
  }
];

export const ACADEMY_STATS = [
  { label: "Years of Academic Heritage", value: "15+", sub: "Since 2011" },
  { label: "Students Mentored", value: "4,500+", sub: "Class 2 to 12" },
  { label: "Board Exam 90%+ Scorers", value: "96.4%", sub: "CBSE • WBBSE / WBCHSE" },
  { label: "Olympiad & Entrance Selections", value: "850+", sub: "JEE, WBJEE, NTSE" }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-1",
    studentName: "Sneha Chatterjee",
    gradeOrAchievement: "Class 12 Board Topper (98.2%) & JEE Ranker",
    year: "Batch 2025",
    quote: "Biley Academy transformed my approach to Computer Science, Math, and Physics. Mr. Sourav Dinda sir's conceptual derivations and mentorship made even the toughest problems effortless during board exams and entrances.",
    scoreOrRank: "98.2% Board | JEE Adv Rank 1420",
    rating: 5
  },
  {
    id: "t-2",
    studentName: "Aditya Bhattacharya",
    parentName: "Sanjib Bhattacharya (Parent)",
    gradeOrAchievement: "Class 10 Board (97.6%)",
    year: "Batch 2025",
    quote: "My son joined Biley Academy in Class 6. The foundational training in Science, Biology, and Computer Science built immense confidence. The regular parent-teacher reports kept us completely informed.",
    scoreOrRank: "97.6% CBSE Board",
    rating: 5
  },
  {
    id: "t-3",
    studentName: "Riya Roychowdhury",
    gradeOrAchievement: "Class 12 Pure Science Topper (98.4%) & WBJEE Ranker",
    year: "Batch 2024",
    quote: "The Biology line-by-line NCERT workshops by Miss Soumi ma'am and weekly science mock drills gave me the conceptual precision needed to secure 98.4% in Board exams and top ranks in WBJEE.",
    scoreOrRank: "98.4% Board | WBJEE Rank 420",
    rating: 5
  },
  {
    id: "t-4",
    studentName: "Prithwiraj Saha",
    gradeOrAchievement: "Class 4 Primary Math & Science Olympiad Gold",
    year: "Batch 2025",
    quote: "I love the fun math games and science activities at Biley Academy! The teachers make every lesson engaging.",
    scoreOrRank: "Olympiad Gold Medalist",
    rating: 5
  }
];

export const FAQS = [
  {
    q: "What makes Biley Academy unique compared to other coaching institutes?",
    a: "Unlike typical commercial coaching centers with crowded 100+ student batches, Biley Academy maintains small, focused batches (maximum 15-20 students). We provide individual attention, dedicated hands-on science and computer labs, weekly mock test analytics, and personalized 1-on-1 doubt clearing sessions inspired by the holistic mentorship of Swami Vivekananda."
  },
  {
    q: "Do you teach students from all major education boards?",
    a: "Yes! Our curriculum is tailored for CBSE and West Bengal State Boards — WBBPE (Primary Class 2-4), WBBSE (Secondary Class 5-10 / Madhyamik), and WBCHSE (Higher Secondary Class 11-12) syllabi, alongside foundation programs for competitive benchmarks like Science/Math Olympiads, NTSE, WBJEE, and JEE Main & Advanced."
  },
  {
    q: "How are classes structured for primary grades (Class 2 to 4)?",
    a: "Primary classes focus on joyous, interactive learning without overwhelming pressure. We combine phonics, mental math techniques, hands-on environmental discovery, and curiosity-driven science activities."
  },
  {
    q: "Are laboratory practicals included in the coaching?",
    a: "Absolutely. We have full-fledged in-house laboratories for Physics, Chemistry, Biology, and Computer Science/Application. Every student from Class 6 upwards participates in hands-on experiments, microscope slide preparations, and live coding sessions."
  },
  {
    q: "How can I enroll or book a free trial demo class?",
    a: "You can use our online Admission / Demo Booking form on this website, call or WhatsApp our admissions helpline (+91 89188 07082), or visit our campus directly between 10:00 AM and 8:00 PM Monday through Saturday."
  }
];

export interface RoutineSlot {
  board: 'WBBPE' | 'WBBSE' | 'WBCHSE' | 'CBSE';
  classLevel: string;
  days: string;
  timeSlot: string;
  timingType: 'Morning' | 'Afternoon';
  note: string;
}

export interface BatchTimingItem {
  category: string;
  categoryBn?: string;
  schedule: string;
  scheduleBn?: string;
  timings: string;
  timingsBn?: string;
  subjects: string;
  subjectsBn?: string;
  batchSize: string;
  batchSizeBn?: string;
  routinePdfUrl?: string;
  routinePdfName?: string;
  routinePdfSize?: string;
  routineTitle?: string;
  routineTitleBn?: string;
  routineSubtitle?: string;
  routineTableLabel?: string;
  routineSlots?: RoutineSlot[];
}

export const BATCH_TIMINGS: BatchTimingItem[] = [
  {
    category: "Primary Foundation (Class 2 - 4)",
    categoryBn: "প্রাথমিক ভিত্তি (ক্লাস ২ - ৪)",
    schedule: "WBBPE: Mon, Tue, Wed, Sat, Sun | CBSE: Mon, Tue, Wed, Thu, Fri, Sun",
    scheduleBn: "WBBPE: সোম, মঙ্গল, বুধ, শনি, রবি | CBSE: সোম, মঙ্গল, বুধ, বৃহস্পতি, শুক্র, রবি",
    timings: "Morning (6:30 AM – 11:00 AM) & Afternoon/Evening (4:00 PM – 8:30 PM)",
    timingsBn: "সকাল (৬:৩০ – ১১:০০) এবং বিকাল/সন্ধ্যা (৪:০০ – ৮:৩০)",
    subjects: "Bengali, English, Mathematics, Science & EVS",
    subjectsBn: "বাংলা, ইংরেজি, গণিত, পরিবেশ ও বিজ্ঞান",
    batchSize: "Max 12-15 students per batch",
    batchSizeBn: "প্রতি ব্যাচে ১২-১৫ জন শিক্ষার্থী",
    routinePdfUrl: "/assets/aistudio/BA_Routine_Class_2_to_4_WB_CBSE_2027_ca117f3d.pdf",
    routinePdfName: "BA_Routine_Class_2_to_4_WB_CBSE_2027.pdf",
    routinePdfSize: "217 KB PDF",
    routineTitle: "Provisional Time Table-2027 (Class 2 to 4 WBBPE / CBSE)",
    routineTitleBn: "প্রোভিশনাল সময়সূচি-২০২৭ (ক্লাস ২ থেকে ৪ WBBPE / CBSE)",
    routineSubtitle: "Jamna • Pingla • WBBPE / CBSE",
    routineTableLabel: "View Provisional Routine Table (Class 2 to 4)",
    routineSlots: [
      {
        board: "WBBPE",
        classLevel: "WB/CLASS-2",
        days: "Tuesday & Saturday",
        timeSlot: "6:30 AM – 9:30 AM",
        timingType: "Morning",
        note: "All Subjects (1 hr./per subject)"
      },
      {
        board: "WBBPE",
        classLevel: "WB/CLASS-3",
        days: "Monday & Wednesday",
        timeSlot: "6:30 AM – 9:30 AM",
        timingType: "Morning",
        note: "All Subjects (1 hr./per subject)"
      },
      {
        board: "WBBPE",
        classLevel: "WB/CLASS-4",
        days: "Saturday & Sunday",
        timeSlot: "4:00 PM – 8:30 PM",
        timingType: "Afternoon",
        note: "All Subjects (1 hr./per subject)"
      },
      {
        board: "CBSE",
        classLevel: "CBSE/CLASS-2",
        days: "Tuesday & Wednesday",
        timeSlot: "4:00 PM – 5:30 PM",
        timingType: "Afternoon",
        note: "All Subjects (1 hr./per subject)"
      },
      {
        board: "CBSE",
        classLevel: "CBSE/CLASS-3",
        days: "Thursday & Friday",
        timeSlot: "4:00 PM – 5:30 PM",
        timingType: "Afternoon",
        note: "All Subjects (1 hr./per subject)"
      },
      {
        board: "CBSE",
        classLevel: "CBSE/CLASS-4",
        days: "Monday (4:00–8:30 PM) & Sunday (6:30–11:00 AM)",
        timeSlot: "Morning & Evening Slots",
        timingType: "Morning",
        note: "All Subjects (1 hr./per subject)"
      }
    ]
  },
  {
    category: "Upper Primary (Class 5 - 8)",
    categoryBn: "উচ্চ প্রাথমিক (ক্লাস ৫ - ৮)",
    schedule: "WBBSE & CBSE: Mon to Sun (Class & Subject-wise Slots)",
    scheduleBn: "WBBSE ও CBSE: সোম থেকে রবি (শ্রেণি ও বিষয়ভিত্তিক স্লট)",
    timings: "Morning (6:30 AM – 11:00 AM) & Afternoon/Evening (3:00 PM – 9:30 PM)",
    timingsBn: "সকাল (৬:৩০ – ১১:০০) এবং বিকাল/সন্ধ্যা (৩:০০ – ৯:৩০)",
    subjects: "Math, Science, Biology, English, Computer Science (Cl 6-8)",
    subjectsBn: "গণিত, বিজ্ঞান, জীববিজ্ঞান, ইংরেজি, কম্পিউটার সায়েন্স (৬ষ্ঠ-৮ম)",
    batchSize: "Max 16 students per batch",
    batchSizeBn: "প্রতি ব্যাচে ১৬ জন শিক্ষার্থী",
    routinePdfUrl: "/assets/aistudio/BA_Routine_Class_5_to_8_WB_CBSE_2027_a628221c.pdf",
    routinePdfName: "BA_Routine_Class_5_to_8_WB_CBSE_2027.pdf",
    routinePdfSize: "200 KB PDF",
    routineTitle: "Provisional Time Table-2027 (Class 5 to 8 WBBSE / CBSE)",
    routineTitleBn: "প্রোভিশনাল সময়সূচি-২০২৭ (ক্লাস ৫ থেকে ৮ WBBSE / CBSE)",
    routineSubtitle: "Jamna • Pingla • WBBSE / CBSE",
    routineTableLabel: "View Provisional Routine Table (Class 5 to 8)",
    routineSlots: [
      {
        board: "WBBSE",
        classLevel: "WB/CLASS-5",
        days: "Wed, Fri (AM) • Sat, Sun (PM)",
        timeSlot: "6:30–9:30 AM / 3:00–8:30 PM",
        timingType: "Morning",
        note: "Prakriti Parichay, Amar Ganit, Amader Poribesh, English"
      },
      {
        board: "CBSE",
        classLevel: "CBSE/CLASS-5",
        days: "Mon, Tue & Thu",
        timeSlot: "3:00 PM – 8:30 PM",
        timingType: "Afternoon",
        note: "Life Science, Mathematics, EVS & Science, English"
      },
      {
        board: "WBBSE",
        classLevel: "WB/CLASS-6",
        days: "Mon, Tue & Thu",
        timeSlot: "6:30–9:30 AM & 5:30–8:30 PM",
        timingType: "Morning",
        note: "Ganit Prabha, Poribesh o Bigyan (Phy/Life), English, ICT Computer"
      },
      {
        board: "CBSE",
        classLevel: "CBSE/CLASS-6",
        days: "Mon, Tue, Thu & Fri",
        timeSlot: "4:00 PM – 9:30 PM",
        timingType: "Afternoon",
        note: "Math, Physical & Bio Science, English, Computer (Online)"
      },
      {
        board: "WBBSE",
        classLevel: "WB/CLASS-7",
        days: "Thu, Fri, Sat & Sun",
        timeSlot: "4:00 PM – 9:30 PM",
        timingType: "Afternoon",
        note: "Ganit Prabha, Physical & Life Science, English, ICT Computer"
      },
      {
        board: "CBSE",
        classLevel: "CBSE/CLASS-7",
        days: "Tue to Sun",
        timeSlot: "4:00 PM – 8:30 PM",
        timingType: "Afternoon",
        note: "Physical Science, Biology & EVS, Math, English, Computer"
      },
      {
        board: "WBBSE",
        classLevel: "WB/CLASS-8",
        days: "Sat, Sun (AM) • Mon–Wed, Sun (PM)",
        timeSlot: "6:30–9:30 AM / 5:30–9:30 PM",
        timingType: "Morning",
        note: "Ganit Prabha, Physical & Life Science, English, Computer"
      },
      {
        board: "CBSE",
        classLevel: "CBSE/CLASS-8",
        days: "Sun (AM) • Mon, Tue, Thu, Sat, Sun (PM)",
        timeSlot: "6:30–11:00 AM / 4:00–8:30 PM",
        timingType: "Afternoon",
        note: "Math, Phy/Chem, Biology, English, Computer Applications"
      }
    ]
  },
  {
    category: "Secondary (Class 9 & 10 Board Special)",
    categoryBn: "মাধ্যমিক স্তর (ক্লাস ৯ ও ১০ বোর্ড স্পেশাল)",
    schedule: "WBBSE & CBSE: Mon to Sun (Morning & Evening Board Batches)",
    scheduleBn: "WBBSE ও CBSE: সোম থেকে রবি (সকাল ও সন্ধ্যার বোর্ড ব্যাচ)",
    timings: "Morning (6:30 AM – 11:00 AM) & Evening (4:00 PM – 8:30 PM)",
    timingsBn: "সকাল (৬:৩০ – ১১:০০) এবং বিকাল/সন্ধ্যা (৪:০০ – ৮:৩০)",
    subjects: "Math, Physics-Chemistry, Biology, English, Computer Applications",
    subjectsBn: "গণিত, ভৌতবিজ্ঞান/পদার্থ-রসায়ন, জীবনবিজ্ঞান, ইংরেজি, কম্পিউটার অ্যাপ্লিকেশন",
    batchSize: "Max 18 students per batch + Sunday Mock Tests",
    batchSizeBn: "প্রতি ব্যাচে সর্বোচ্চ ১৮ জন + সানডে মক টেস্ট",
    routinePdfUrl: "/assets/aistudio/BA_Routine_Class_9_to_10_WB_CBSE_2027_60faf289.pdf",
    routinePdfName: "BA_Routine_Class_9_to_10_WB_CBSE_2027.pdf",
    routinePdfSize: "176 KB PDF",
    routineTitle: "Provisional Time Table-2027 (Class 9 to 10 WBBSE / CBSE)",
    routineTitleBn: "প্রোভিশনাল সময়সূচি-২০২৭ (ক্লাস ৯ ও ১০ WBBSE / CBSE)",
    routineSubtitle: "Jamna • Pingla • WBBSE / CBSE",
    routineTableLabel: "View Provisional Routine Table (Class 9 & 10)",
    routineSlots: [
      {
        board: "WBBSE",
        classLevel: "WB/CLASS-9",
        days: "Mon, Tue, Sat, Sun (AM) • Tue, Wed, Sat, Sun (PM)",
        timeSlot: "6:30–9:30 AM / 4:00–8:30 PM",
        timingType: "Morning",
        note: "Ganit Prakash (Buddhadev Sir), Bhouta Bigyan (Soumyadip Sir), Jibon Bigyan (Ayan Sir), English (Sanjay Sir), Computer"
      },
      {
        board: "CBSE",
        classLevel: "CBSE/CLASS-9",
        days: "Sun (AM) • Mon, Sat, Sun (PM)",
        timeSlot: "9:30–11:00 AM / 4:00–8:30 PM",
        timingType: "Afternoon",
        note: "Math (041), Science Phy/Chem (086), Bio (086), English (184), Computer Applications"
      },
      {
        board: "WBBSE",
        classLevel: "WB/CLASS-10",
        days: "Mon, Tue (AM) • Mon, Wed, Thu, Fri (PM)",
        timeSlot: "6:30–9:30 AM / 5:30–8:30 PM",
        timingType: "Morning",
        note: "Ganit Prakash (Buddhadev Sir), Bhouta Bigyan (PKB), Jibon Bigyan (Ayan Sir), English (Sanjay Sir), Computer"
      },
      {
        board: "CBSE",
        classLevel: "CBSE/CLASS-10",
        days: "Sun (AM) • Mon, Tue, Wed, Sat, Sun (PM)",
        timeSlot: "8:00–11:00 AM / 4:00–8:30 PM",
        timingType: "Afternoon",
        note: "Math Std/Basic (041/241), Phy/Chem (PKB), Biology (Ayan Sir), English (184), Computer"
      }
    ]
  },
  {
    category: "Higher Secondary (Class 11 & 12 Board + Entrance)",
    categoryBn: "উচ্চ মাধ্যমিক (ক্লাস ১১ ও ১২ বোর্ড + এন্ট্রান্স)",
    schedule: "WBCHSE / CBSE: Mon to Sun (Offline + 8:30 PM Online Slots)",
    scheduleBn: "WBCHSE / CBSE: সোম থেকে রবি (অফলাইন ও রাত ৮:৩০ অনলাইন স্লট)",
    timings: "Morning (6:30 AM – 11:00 AM), Afternoon (4:00–7:00 PM) & Online (8:30–9:30 PM)",
    timingsBn: "সকাল (৬:৩০ – ১১:০০), বিকাল (৪:০০–৭:০০) এবং অনলাইন (৮:৩০–৯:৩০)",
    subjects: "Math, Physics, Chemistry, Biology, English, COMS / COMA",
    subjectsBn: "গণিত, পদার্থবিদ্যা, রসায়ন, জীববিজ্ঞান, ইংরেজি, COMS / COMA",
    batchSize: "Max 20 students + Weekly All-India Level Diagnostic Tests",
    batchSizeBn: "সর্বোচ্চ ২০ জন শিক্ষার্থী + সাপ্তাহিক ডায়াগনস্টিক টেস্ট",
    routinePdfUrl: "/assets/aistudio/BA_Routine_Class_11_to_12_WB_CBSE_2027_df4effb7.pdf",
    routinePdfName: "BA_Routine_Class_11_to_12_WB_CBSE_2027.pdf",
    routinePdfSize: "160 KB PDF",
    routineTitle: "Provisional Time Table-2027 (Class 11 to 12 WBCHSE / CBSE)",
    routineTitleBn: "প্রোভিশনাল সময়সূচি-২০২৭ (ক্লাস ১১ ও ১২ WBCHSE / CBSE)",
    routineSubtitle: "Jamna • Pingla • WBCHSE / CBSE",
    routineTableLabel: "View Provisional Routine Table (Class 11 & 12)",
    routineSlots: [
      {
        board: "WBCHSE",
        classLevel: "WB/CLASS-11",
        days: "Thu, Fri, Sun (AM) • Wed–Fri (PM) • Mon–Thu (8:30 PM Online)",
        timeSlot: "6:30–9:30 AM / 4:00–7:00 PM / 8:30–9:30 PM",
        timingType: "Morning",
        note: "Physics, Math (Buddhadev Sir), Chem (Soumyadip Sir - Online), Bio, English (Sanjay Sir), COMS/COMA (Sourav Sir - Online)"
      },
      {
        board: "WBCHSE",
        classLevel: "WB/CLASS-12",
        days: "Tue, Thu, Fri, Sun (AM) • Wed, Fri (PM) • Mon, Wed–Fri (8:30 PM Online)",
        timeSlot: "6:30–11:00 AM / 4:00–7:00 PM / 8:30–9:30 PM",
        timingType: "Afternoon",
        note: "Math (Buddhadev Sir), Physics, Chem (Soumyadip Sir), Bio, English B (Sanjay Sir), COMS/COMA (Sourav Sir - Online)"
      }
    ]
  }
];
