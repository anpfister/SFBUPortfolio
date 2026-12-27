export interface DesignAnnotation {
  id: string;
  number: string;
  x: number;
  y: number;
  title: string;
  standard: string;
  rationale: string;
}

export interface CourseWorkSample {
  id: string;
  index: string;
  shortTitle: string;
  title: string;
  courseContext: string;
  platform: string;
  focusArea: string;
  imagePath: string;
  imageAlt: string;
  summary: string;
  outcomesImpact: string;
  annotations: DesignAnnotation[];
}

export interface CourseMapModuleRow {
  id: string;
  moduleLabel: string;
  moduleTitle: string;
  mlos: {
    code: string;
    text: string;
    clo: string;
    bloomLevel: 'Remember' | 'Understand' | 'Apply';
    verb: string;
  }[];
  assessments: string[];
  materials: string[];
  activities: string[];
  focusLabel: string;
}

export interface KnowledgeCheckQuestion {
  id: string;
  sourceLabel: string;
  mloRef: string;
  bloomLevel: 'Remember' | 'Understand' | 'Apply';
  scenario: string;
  prompt: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
    feedback: string;
  }[];
  reviewTip: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  highlights: {
    lead: string;
    detail: string;
  }[];
}

export type DocumentTabId = 'resume' | 'cover-letter';

export const CANDIDATE = {
  name: 'An Pfister',
  credentials: 'M.Ed., J.D.',
  fullName: 'An Pfister, M.Ed., J.D.',
  title: 'Senior Instructional Designer',
  targetRole: 'Instructional Designer Candidate',
  targetInstitution: 'San Francisco Bay University',
  email: 'Pfister.An@gmail.com',
  phone: '(602) 908-0206',
  linkedin: 'https://www.linkedin.com/in/anpfister',
  linkedinLabel: 'linkedin.com/in/anpfister',
  location: 'Dewey, AZ (Remote)',
  resumePdf: '/assets/aistudio/An_Pfister_Resume___SFBU_Instructional_Design_73624b36.pdf',
  coverLetterPdf: '/assets/aistudio/An_Pfister_Cover_Letter_SFBU_Instructional_Designer_d05139b4.pdf',
};

export const IMPACT_METRICS = [
  {
    value: '65+',
    label: 'Online Courses Reviewed',
    context: 'Managed departmental Quality Matters evaluations across higher education curricula',
  },
  {
    value: '45+',
    label: 'OER Courses Launched',
    context: 'Managed design and release of zero-textbook-cost courses with 16+ SMEs',
  },
  {
    value: '31',
    label: 'Graduate Programs Converted',
    context: 'Managed conversion of 16-week face-to-face curricula into 8-week online and hybrid models',
  },
  {
    value: '6',
    label: 'New Degree Pathways Built',
    context: 'Standardized Canvas and DesignPlus templates for B.S., B.A.S., B.Design, and P.E.P.',
  },
];

export const COURSE_WORK_SAMPLES: CourseWorkSample[] = [
  {
    id: 'home-page',
    index: '01',
    shortTitle: 'Course Home Page',
    title: 'Course Mapping 101: Standardized Canvas Home Page',
    courseContext: 'Faculty Development Workshop · 16-Week to 8-Week Conversion',
    platform: 'Canvas LMS · Cidi Labs DesignPlus',
    focusArea: 'Information Architecture, Orientation & WCAG 2.1 AA',
    imagePath: '/assets/aistudio/2026-12-26_14-47-21_d5749fdf.png',
    imageAlt:
      'Canvas LMS course home page for Course Mapping 101 built with DesignPlus, featuring an institutional header banner, vintage road map photograph, course format overview, accessible support hours table, and clear Start Modules cue.',
    summary:
      'Built as a reusable Canvas primary template using DesignPlus, this landing page creates immediate clarity for adult faculty learners. Each section reduces navigation friction by pairing a route-mapping visual metaphor with explicit time commitments, semantic accessibility markup, and one clear starting action.',
    outcomesImpact:
      'Adopted as a standardized blueprint across faculty training and new baccalaureate programs to accelerate build timelines and keep navigation consistent for learners.',
    annotations: [
      {
        id: 'hp-1',
        number: '1',
        x: 18,
        y: 14,
        title: 'Consistent DesignPlus Brand Header',
        standard: 'Visual Hierarchy',
        rationale:
          'A high-contrast institutional banner establishes clear page hierarchy and meets WCAG 2.1 AA contrast ratios without decorative clutter.',
      },
      {
        id: 'hp-2',
        number: '2',
        x: 34,
        y: 55,
        title: 'Upfront Modality & Time Transparency',
        standard: 'Adult Learner Clarity',
        rationale:
          'Stating "Online, asynchronous, unfacilitated, self-paced" and "Estimated Time: 2-3 hours" respects adult learners’ schedules and sets realistic expectations immediately.',
      },
      {
        id: 'hp-3',
        number: '3',
        x: 26,
        y: 80,
        title: 'Semantic Accessible Support Table',
        standard: 'WCAG 2.1 AA · Learner Support',
        rationale:
          'Contact channels and multi-campus hours are organized in a clean, screen-reader-friendly HTML table with proper headers, passing UDOIT and Canvas Accessibility Checker reviews.',
      },
      {
        id: 'hp-4',
        number: '4',
        x: 24,
        y: 95,
        title: 'Unambiguous Next-Step Cue',
        standard: 'Orientation & Wayfinding',
        rationale:
          'One clear instruction ("Select Modules from the course navigation to start") removes first-click hesitation and guides learners straight into orientation.',
      },
    ],
  },
  {
    id: 'module-architecture',
    index: '02',
    shortTitle: 'Module Scaffolding',
    title: 'Module Architecture, Prerequisite Gating & Digital Badges',
    courseContext: 'Self-Paced Asynchronous Architecture · Canvas Modules',
    platform: 'Canvas LMS · Parchment Digital Badges',
    focusArea: 'Sequencing, Diagnostic Entry & Mastery Flow',
    imagePath: '/assets/aistudio/2026-12-26_14-48-51_6de85325.png',
    imageAlt:
      'Canvas Modules structure showing Welcome Start Here with Complete All Items requirement, Parchment Digital Badges guide, Pre-Course Survey, and prerequisite-locked Modules 1 through 3 with ungraded Knowledge Checks.',
    summary:
      'Instead of presenting an unstructured list of files, this module layout sequences adult learning with intentional Canvas completion rules. Learners review Tools for Success (including a custom Course Map Coach AI bot), complete a Pre-Course Survey, and progress through three aligned modules toward a 20-question Final Assessment.',
    outcomesImpact:
      'Establishes a repeatable modular rhythm where naming conventions, sub-headers, ungraded practice checks, and digital badge criteria stay predictable from start to finish.',
    annotations: [
      {
        id: 'ma-1',
        number: '1',
        x: 89,
        y: 5,
        title: 'Orientation Completion Gate',
        standard: 'Guided Sequencing',
        rationale:
          'Requiring "Complete All Items" in Welcome! Start Here ensures learners inspect the course map template, Course Map Coach bot, badge criteria, and diagnostic survey before Module 1 unlocks.',
      },
      {
        id: 'ma-2',
        number: '2',
        x: 26,
        y: 24,
        title: 'Parchment Digital Badge Guidance',
        standard: 'Andragogy · Visible Outcomes',
        rationale:
          'Explaining the 85% badge criteria and stackable microcredential value upfront connects course completion to shareable professional recognition.',
      },
      {
        id: 'ma-3',
        number: '3',
        x: 17,
        y: 31,
        title: 'Pre-Course Diagnostic Survey',
        standard: 'Assessment Design · Baseline',
        rationale:
          'Captures entering confidence with course planning and alignment (ungraded) so instructional designers can evaluate growth alongside the End-of-Course Survey.',
      },
      {
        id: 'ma-4',
        number: '4',
        x: 86,
        y: 46,
        title: 'Prerequisite Unlocking & Clean Naming',
        standard: 'Cognitive Wayfinding',
        rationale:
          'Consistent pipe-delimited module titles ("Module 1 | Why Map a Course?") and Canvas prerequisites keep learners oriented across all three modules.',
      },
      {
        id: 'ma-5',
        number: '5',
        x: 18,
        y: 67,
        title: 'Low-Stakes Formative Knowledge Checks',
        standard: 'Formative Practice Bank',
        rationale:
          'Each module separates its ungraded Knowledge Check (0 pts) under a clean text header; items from these practice checks directly populate the 20-question Final Assessment.',
      },
    ],
  },
  {
    id: 'module-overview',
    index: '03',
    shortTitle: 'Module Overview & Tabs',
    title: 'Module 1 Overview: Tabbed Content & Backward Alignment',
    courseContext: 'Module 1 | Why Map a Course? · Instructional Page',
    platform: 'Canvas LMS · DesignPlus Tabs & Progress Bar',
    focusArea: 'Chunking, CLO-MLO Mapping & Adult Learner Autonomy',
    imagePath: '/assets/aistudio/2026-12-26_14-49-40_2d9f005b.png',
    imageAlt:
      'Module 1 Overview page in Canvas using DesignPlus, featuring a 1 of 2 progress bar, winding road aerial banner, five interactive content tabs, five numbered Module Learning Objectives mapped to CLO 1, a readings and assignment task list, and an adult-learner skip-ahead callout.',
    summary:
      'This module landing page brings together clean visual hierarchy and adult learning principles. DesignPlus tabs prevent scrolling fatigue by grouping four concise readings inside one anchored page, while every learning objective maps transparently to Course Learning Outcome 1.',
    outcomesImpact:
      'Pairs transparent CLO-to-MLO alignment with Knowles’ andragogical principles by allowing experienced faculty to test their knowledge first and revisit readings selectively.',
    annotations: [
      {
        id: 'mo-1',
        number: '1',
        x: 50,
        y: 7,
        title: 'Visual Module Progress Bar',
        standard: 'UDL · Executive Function',
        rationale:
          'The "1 of 2" DesignPlus progress bar orients learners within the module immediately, lowering cognitive load and clarifying scope.',
      },
      {
        id: 'mo-2',
        number: '2',
        x: 42,
        y: 35,
        title: 'DesignPlus Tabbed Micro-Chunking',
        standard: 'Mayer’s Segmenting Principle',
        rationale:
          'Five keyboard-accessible tabs consolidate all required readings on a single Canvas page, eliminating excessive Next-button clicking and long-page scroll fatigue.',
      },
      {
        id: 'mo-3',
        number: '3',
        x: 36,
        y: 54,
        title: 'Measurable MLOs Mapped to CLO 1',
        standard: 'Bloom’s Taxonomy · Alignment',
        rationale:
          'Each objective leads with an observable verb (Define, Identify, Describe, Select) and cites (CLO 1), making alignment visible to both learners and reviewers.',
      },
      {
        id: 'mo-4',
        number: '4',
        x: 20,
        y: 73,
        title: '1-to-1 Readings & Tasks Alignment',
        standard: 'Instructional Clarity',
        rationale:
          'Each bullet under Readings mirrors the exact tab titles above, paired clearly with the Knowledge Check so learners never guess what is required.',
      },
      {
        id: 'mo-5',
        number: '5',
        x: 48,
        y: 89,
        title: 'Andragogical Self-Pacing Note',
        standard: 'Knowles’ Andragogy · Autonomy',
        rationale:
          'Inviting experienced faculty to jump ahead to the Knowledge Check and return to instructional materials only where needed honors adult learners’ prior expertise.',
      },
    ],
  },
];

export const COURSE_LEARNING_OUTCOMES = [
  {
    code: 'CLO 1',
    statement: 'Define the purpose and benefits of course mapping and backward design.',
  },
  {
    code: 'CLO 2',
    statement: 'Describe the stages of backward design and their relationship to course planning.',
  },
];

export const ASSESSMENT_PILLARS = [
  {
    step: '01',
    stage: 'Diagnostic Baseline',
    artifact: 'Pre-Course Survey (Ungraded)',
    purpose:
      'Measures entering familiarity and confidence with course planning and instructional alignment before learners unlock Module 1.',
    principle: 'Learner Readiness',
  },
  {
    step: '02',
    stage: 'Embedded & Module Practice',
    artifact: 'Quick Checks & 0-Pt Knowledge Checks',
    purpose:
      'In-page Quick Checks and ungraded module Knowledge Checks deliver immediate feedback and form the exact item bank for the Final Assessment.',
    principle: 'Active Practice',
  },
  {
    step: '03',
    stage: 'Andragogical Test-Out Loop',
    artifact: 'Self-Directed Review Path',
    purpose:
      'Experienced adult learners may skip straight to each module’s Knowledge Check and return to tabbed instructional materials only to address gaps.',
    principle: 'Knowles’ Andragogy',
  },
  {
    step: '04',
    stage: 'Summative Mastery & Badge',
    artifact: '20-Question Final Assessment (85%)',
    purpose:
      'Unlocked by the End-of-Course Survey, learners complete 20 randomized questions from the Knowledge Checks at 85% or higher to earn the Parchment Digital Badge.',
    principle: 'Transparent Criteria',
  },
];

export const THREE_MODULE_COURSE_MAP: CourseMapModuleRow[] = [
  {
    id: 'module-1',
    moduleLabel: 'Module 1',
    moduleTitle: 'Why Map a Course?',
    mlos: [
      {
        code: 'MLO 1.1',
        text: 'Define course mapping',
        clo: 'CLO 1',
        bloomLevel: 'Remember',
        verb: 'Define',
      },
      {
        code: 'MLO 1.2',
        text: 'Identify benefits of alignment',
        clo: 'CLO 1',
        bloomLevel: 'Remember',
        verb: 'Identify',
      },
      {
        code: 'MLO 1.3',
        text: 'Describe common challenges in course planning',
        clo: 'CLO 1',
        bloomLevel: 'Understand',
        verb: 'Describe',
      },
      {
        code: 'MLO 1.4',
        text: 'Identify the levels of Bloom’s Taxonomy and the types of cognitive work at each level',
        clo: 'CLO 1',
        bloomLevel: 'Remember',
        verb: 'Identify',
      },
      {
        code: 'MLO 1.5',
        text: 'Select appropriate action verbs to write measurable MLOs aligned with CLOs',
        clo: 'CLO 1',
        bloomLevel: 'Apply',
        verb: 'Select',
      },
    ],
    assessments: [
      'Module 1 Knowledge Check (ungraded practice quiz; items feed Final Assessment)',
      'Embedded in-page Quick Check on course mapping and alignment',
    ],
    materials: [
      'What is course mapping? (Alignment Triangle visual)',
      'Why map a course? (Interlocking cogs analogy)',
      'Common challenges in course planning (Week 3 research paper example)',
      'Writing clear MLOs with Bloom’s Taxonomy & Course Map Template (.docx)',
    ],
    activities: [
      'Work through the embedded Quick Check on course mapping and alignment',
      'Reflect on planning challenges in a course you teach or design',
      'Explore Tools for Success: Course Map Template, Taxonomies of Learning, and Course Map Coach AI bot',
    ],
    focusLabel: 'Alignment · Bloom’s Taxonomy',
  },
  {
    id: 'module-2',
    moduleLabel: 'Module 2',
    moduleTitle: 'The Stages of Backward Design',
    mlos: [
      {
        code: 'MLO 2.1',
        text: 'Define backward design',
        clo: 'CLO 1',
        bloomLevel: 'Remember',
        verb: 'Define',
      },
      {
        code: 'MLO 2.2',
        text: 'Describe each stage of the backward design process',
        clo: 'CLO 2',
        bloomLevel: 'Understand',
        verb: 'Describe',
      },
      {
        code: 'MLO 2.3',
        text: 'Identify backward design stages from examples',
        clo: 'CLO 2',
        bloomLevel: 'Remember',
        verb: 'Identify',
      },
      {
        code: 'MLO 2.4',
        text: 'Recall the rationale for "starting with the end in mind"',
        clo: 'CLO 2',
        bloomLevel: 'Remember',
        verb: 'Recall',
      },
    ],
    assessments: [
      'Module 2 Knowledge Check (ungraded practice quiz; items feed Final Assessment)',
    ],
    materials: [
      'What is backward design? (Overview diagram & 5:16 video)',
      'Stage 1: Identify desired results (Outcomes & Objectives)',
      'Stage 2: Determine acceptable evidence (Assessments matched to cognitive demand)',
      'Stage 3: Plan learning experiences and instruction',
      'Why start with the end in mind? (Clarity, Efficiency, Alignment)',
    ],
    activities: [
      'Review worked examples (Project Charter, Great Depression essay, Marketing Campaign prototype, Modern American Poetry analysis)',
      'Trace how a desired result leads to an aligned assessment and then to scaffolded learning activities',
    ],
    focusLabel: 'Backward Design · Stages 1-3',
  },
  {
    id: 'module-3',
    moduleLabel: 'Module 3',
    moduleTitle: 'Course Wrap-Up and Next Steps',
    mlos: [
      {
        code: 'CLO 1',
        text: 'Define the purpose and benefits of course mapping and backward design',
        clo: 'CLO 1',
        bloomLevel: 'Understand',
        verb: 'Define',
      },
      {
        code: 'CLO 2',
        text: 'Describe the stages of backward design and their relationship to course planning',
        clo: 'CLO 2',
        bloomLevel: 'Understand',
        verb: 'Describe',
      },
    ],
    assessments: [
      'End of Course Survey (required completion gate to open Final Assessment)',
      'Final Assessment: 20 random questions drawn from Module 1 & 2 Knowledge Checks (85% minimum to earn Parchment digital badge)',
    ],
    materials: [
      'Module 3 Overview',
      'Next steps and additional course design resources',
      'Parchment Digital Badge claiming, backpack collections, and LinkedIn sharing guidance',
    ],
    activities: [
      'Review module Knowledge Checks prior to attempting the Final Assessment',
      'Complete End of Course Survey to provide feedback for continuous improvement',
      'Explore follow-on workshops for 16-week to 8-week course redesign',
    ],
    focusLabel: 'Summative Mastery · Digital Badge',
  },
];

export const KNOWLEDGE_CHECK_DEMO: KnowledgeCheckQuestion[] = [
  {
    id: 'kc-1',
    sourceLabel: 'Actual Quick Check Q1 · Module 1',
    mloRef: 'MLO 1.1 · CLO 1',
    bloomLevel: 'Remember',
    scenario:
      'Excerpted directly from the embedded Quick Check inside Module 1 ("Why map a course?") of Course Mapping 101.',
    prompt: 'What is a course map?',
    options: [
      {
        id: 'a',
        label: 'A week-by-week schedule of due dates.',
        isCorrect: false,
        feedback:
          'Not quite. A course map focuses on alignment, not just dates, policies, detailed instructions, or reading lists.',
      },
      {
        id: 'b',
        label:
          'A visual or structured plan that aligns outcomes, objectives, assessments, learning activities, and instructional materials.',
        isCorrect: true,
        feedback:
          'Correct. Course maps show alignment across outcomes, assessments, and activities so every course component fits together intentionally.',
      },
      {
        id: 'c',
        label: 'A very detailed set of instructions for how the course will run.',
        isCorrect: false,
        feedback:
          'Not quite. A course map focuses on alignment, not just dates, policies, detailed instructions, or reading lists.',
      },
      {
        id: 'd',
        label: 'A list of required readings and videos.',
        isCorrect: false,
        feedback:
          'Not quite. A course map focuses on alignment, not just dates, policies, detailed instructions, or reading lists.',
      },
    ],
    reviewTip: 'Course Content Reference: Module 1 · "What is course mapping?"',
  },
  {
    id: 'kc-2',
    sourceLabel: 'Actual Quick Check Q2 · Module 1',
    mloRef: 'MLO 1.2 · CLO 1',
    bloomLevel: 'Understand',
    scenario:
      'Excerpted directly from the embedded Quick Check inside Module 1 ("Why map a course?") of Course Mapping 101.',
    prompt: "What's a primary benefit of course alignment?",
    options: [
      {
        id: 'a',
        label: 'Automated assignment grading',
        isCorrect: false,
        feedback: 'Alignment improves clarity and coherence for students rather than automating grading.',
      },
      {
        id: 'b',
        label: 'Shorter modules',
        isCorrect: false,
        feedback: 'Alignment improves clarity and coherence for students rather than simply shortening modules.',
      },
      {
        id: 'c',
        label: 'Clearer pathway for students to meet learning outcomes',
        isCorrect: true,
        feedback:
          'Correct. Alignment clarifies how students succeed by showing how each reading, practice activity, and assessment connects to module and course goals.',
      },
      {
        id: 'd',
        label: 'Students will better understand accreditation',
        isCorrect: false,
        feedback:
          'While course maps help faculty during accreditation reviews, the primary student benefit is clarity and coherence.',
      },
    ],
    reviewTip: 'Course Content Reference: Module 1 · "Why map a course?"',
  },
  {
    id: 'kc-3',
    sourceLabel: 'Module 1 Scenario · Common Challenges',
    mloRef: 'MLO 1.3 · CLO 1',
    bloomLevel: 'Understand',
    scenario:
      'Based on the Real-World Example in Module 1 ("Common Challenges in Course Planning"): An instructor assigns a complex research paper in Week 3 before students have learned research skills, and the module MLOs do not include research skills.',
    prompt: 'What course planning pitfall does this example illustrate?',
    options: [
      {
        id: 'a',
        label: 'Misaligned assessment requiring unstated, unscaffolded skills',
        isCorrect: true,
        feedback:
          'Correct. When an assessment requires skills not reflected in the MLOs or practiced in prior learning activities, students experience misalignment and unnecessary friction.',
      },
      {
        id: 'b',
        label: 'Too few instructional tabs on the Canvas overview page',
        isCorrect: false,
        feedback:
          'Page layout is not the issue here. The breakdown occurs because the assessment demands skills absent from the stated MLOs and module scaffolding.',
      },
      {
        id: 'c',
        label: 'Using measurable Bloom’s Taxonomy verbs in the syllabus',
        isCorrect: false,
        feedback:
          'Measurable Bloom’s verbs actually help prevent this pitfall by clarifying exactly what skills must be taught and assessed.',
      },
    ],
    reviewTip: 'Course Content Reference: Module 1 · "Common challenges in course planning"',
  },
  {
    id: 'kc-4',
    sourceLabel: 'Module 2 Scenario · Stage 2 Evidence',
    mloRef: 'MLO 2.2 & 2.3 · CLO 2',
    bloomLevel: 'Apply',
    scenario:
      'Based on Stage 2 ("Determine Acceptable Evidence | Assessments") in Module 2: A Module Learning Objective states, "Design a marketing campaign."',
    prompt:
      'Which assessment choice aligns with the cognitive demand of this MLO under Stage 2 of backward design?',
    options: [
      {
        id: 'a',
        label: 'A 15-question multiple-choice quiz on marketing vocabulary',
        isCorrect: false,
        feedback:
          'A multiple-choice quiz measures recall (Remember), which falls short of the Create-level cognitive demand stated by the verb "Design."',
      },
      {
        id: 'b',
        label: 'An applied campaign project or prototype evaluated against clear criteria',
        isCorrect: true,
        feedback:
          'Correct. Stage 2 matches the assessment format to the cognitive demand of the MLO: "Design" calls for a project or prototype, not a recall quiz.',
      },
      {
        id: 'c',
        label: 'A reading reflection summarizing chapter definitions',
        isCorrect: false,
        feedback:
          'Summarizing definitions checks comprehension (Understand), not the creation of a campaign.',
      },
    ],
    reviewTip: 'Course Content Reference: Module 2 · "Stage 2: Determine acceptable evidence"',
  },
];

export const SFBU_ALIGNMENT = [
  {
    pillar: 'Transferable Canvas & DesignPlus Architecture',
    sfbuContext:
      'Applying to support San Francisco Bay University’s online and hybrid curricula, including scalable templates that can support programs such as MBA Pro+.',
    evidence:
      'Built primary DesignPlus Canvas templates across six new degree programs (B.S. Computer Science, B.S. Nursing, reduced-credit B.A.S. Business, B.Design, B.A.S. Public Safety Administration, and P.E.P.) to speed up development and standardize navigation for adult learners.',
  },
  {
    pillar: 'Practical Generative AI Integration',
    sfbuContext:
      'Ready to collaborate with SFBU faculty on practical, ethical AI workflows tailored to career-focused programs.',
    evidence:
      'Served on Yavapai College’s Institutional AI Task Force shaping andragogical AI guidelines, co-created the Course Map Coach custom AI bot for faculty, co-authored a 2026 DOERS OER + GenAI case study, and led workshops on custom bots and AI course mapping.',
  },
  {
    pillar: 'Quality Matters & Backward-Design Alignment',
    sfbuContext:
      'Bringing structured course mapping, measurable outcomes, and aligned assessment practices to faculty partnerships.',
    evidence:
      'Quality Matters Certified Peer Reviewer, Facilitator, and former QM Coordinator who managed departmental evaluations for 65+ online courses and built an integrative ID-SME coaching workflow.',
  },
  {
    pillar: 'WCAG 2.1 AA Federal Accessibility Workflows',
    sfbuContext:
      'Committed to proactive digital accessibility auditing, course remediation, and practical faculty coaching.',
    evidence:
      'Embedded Federal Final Rule accessibility standards into the course build lifecycle using UDOIT and Canvas Accessibility Checker, both building accessible templates and training faculty on remediation.',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Senior Instructional Designer',
    organization: 'Yavapai College',
    location: 'Prescott, AZ (Hybrid / Remote Operations)',
    period: 'September 2022 - Present',
    highlights: [
      {
        lead: 'Academic Program Design & Quality Management',
        detail:
          'Managed end-to-end design and development of new degree programs including B.S. Computer Science, B.S. Nursing, reduced-credit B.A.S. Business, B.Design in Visual Design, B.A.S. Public Safety Administration, and the Prison Education Program (P.E.P.).',
      },
      {
        lead: 'DesignPlus Template Architecture',
        detail:
          'Built and deployed Canvas primary templates using DesignPlus across new degree programs, accelerating course build timelines and standardizing student navigation.',
      },
      {
        lead: 'AI Task Force Leadership & Faculty Training',
        detail:
          'Shaped institutional generative AI policy and andragogical guidelines; facilitated college-wide workshops on AI-driven course mapping, custom course bot development (including Course Map Coach), and AI writing strategies.',
      },
      {
        lead: 'Integrative QM, Accessibility & OER Management',
        detail:
          'Designed and managed an integrative Quality Matters development process, trained instructional designers in ID-SME coaching, embedded Federal Final Rule (WCAG 2.1 AA) workflows, and managed the release of 45+ OER courses with 16+ SMEs.',
      },
    ],
  },
  {
    role: 'Instructional Designer & Quality Matters Coordinator',
    organization: 'Yavapai College',
    location: 'Prescott, AZ',
    period: 'November 2020 - September 2022',
    highlights: [
      {
        lead: 'Bachelor’s Degree Process Architecture',
        detail:
          'Built and implemented the instructional design and course development process for Yavapai College’s inaugural bachelor’s degree program, leading to promotion to Senior Instructional Designer.',
      },
      {
        lead: 'QM Peer Review Management & Faculty Development',
        detail:
          'Managed departmental evaluations for 65+ online courses, facilitated "Improving Your Online Course" workshops for 40+ faculty, and built continuous learning resources including podcasts, book clubs, and asynchronous modules.',
      },
    ],
  },
  {
    role: 'Instructional Designer',
    organization: 'Prescott College',
    location: 'Prescott, AZ',
    period: 'October 2019 - November 2020',
    highlights: [
      {
        lead: 'Graduate Program Modality Conversion',
        detail:
          'Managed the strategic conversion of 31 graduate-level programs from 16-week face-to-face formats to 8-week online and hybrid models in Moodle alongside 15 SMEs.',
      },
      {
        lead: 'Institutional Design Standards',
        detail:
          'Authored institutional online course design standards and delivered campus-wide faculty professional development workshops.',
      },
    ],
  },
  {
    role: 'Instructional Design Assistant',
    organization: 'Williamsburg Academy',
    location: 'Online',
    period: 'May 2015 - December 2016',
    highlights: [
      {
        lead: 'Canvas Master Shell Architecture',
        detail:
          'Redesigned course shell templates and supported curriculum leadership in building master course shells in Canvas LMS.',
      },
    ],
  },
];

export const ADJUNCT_TEACHING = [
  {
    institution: 'Yavapai College',
    role: 'Adjunct Professor: ENG 101, 101A, 102',
    period: 'July 2019 - Present',
  },
  {
    institution: 'Northern Arizona University',
    role: 'Adjunct Professor: ETC447, Technology Integration into the Classroom',
    period: 'August 2022',
  },
  {
    institution: 'Prescott College',
    role: 'Adjunct Professor: GRA53150, Fundamentals of Teaching & Learning Online',
    period: 'July 2020',
  },
];

export const EDUCATION = [
  {
    degree: 'Master of Education in Educational Technology',
    emphasis: 'Emphasis in Adult Learning & Training',
    institution: 'Northern Arizona University',
    date: 'May 2019',
  },
  {
    degree: 'Juris Doctor (J.D.)',
    emphasis: 'Analytical reasoning, regulatory compliance & clear communication',
    institution: 'University of St. Thomas School of Law',
    date: 'May 2010',
  },
  {
    degree: 'Graduate Certificate in Rhetoric, Writing, & Digital Media',
    emphasis: 'Digital composition & instructional clarity',
    institution: 'Northern Arizona University',
    date: 'May 2019',
  },
  {
    degree: 'Bachelor of Arts in Psychology',
    emphasis: 'Foundations of human cognition & learning behavior',
    institution: 'University of Arizona',
    date: 'May 2001',
  },
];

export const CERTIFICATIONS = [
  'Quality Matters Certified Peer Reviewer, Facilitator, & QM Coordinator',
  'Open Education Network Certificate in Open Educational Practices',
  'QM Workshops: Applying the QM Rubric, Improving Your Online Course, Active Learning Strategies, Remote Teaching',
  'Online Learning Consortium (OLC) Accelerate Training',
];

export const PUBLICATIONS = [
  {
    year: '2026',
    citation:
      'Pfister, A. (2026). Wrangling complexity: What academic leaders need to know about managing large-scale program development.',
    venue: 'Arizona Community College Administrators Conference',
  },
  {
    year: '2026',
    citation:
      'Crossfield, M., Farnsworth, C. M., & Pfister, A. (2026). Scaffolding OER course design with generative AI: A case study in faculty support and innovation.',
    venue: 'A DOERS Project (Publication)',
  },
  {
    year: '2026',
    citation: 'Pfister, A. (2026). Tips for creating a customized bot for your course.',
    venue: 'Yavapai College Summer Institute',
  },
  {
    year: '2026',
    citation: 'Pfister, A. (2026). Writing in the age of AI: Strategies for every discipline.',
    venue: 'Yavapai College Summer Institute',
  },
  {
    year: '2026',
    citation: 'Pfister, A. (2026). Multi-lens instant expert: AI course analysis.',
    venue: 'YC Research Symposium',
  },
  {
    year: '2026',
    citation:
      'Farmsworth, C. M., Goldsmith, C., & Pfister, A. (2026). Showcase, share, inspire: Open andragogy in action.',
    venue: 'OERizona Community Sessions',
  },
];
