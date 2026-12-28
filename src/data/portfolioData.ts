export interface DesignAnnotation {
  id: string;
  number: string;
  x: number;
  y: number;
  title: string;
  principle: string;
  rationale: string;
}

export interface CaseStudy {
  id: 'course-page-design' | 'course-map-architecture' | 'assessment-design';
  index: string;
  shortTitle: string;
  deliverableType: string;
  title: string;
  sector: string;
  role: string;
  executiveSummary: string;
  methodologySummary: string;
  imagePath: string;
  imageAlt: string;
  imageCaption: string;
  // Standardized 8-Field Case Study Schema
  problemNeed: string;
  targetAudience: string;
  frameworks: string[];
  tools: string[];
  processSteps: {
    step: string;
    heading: string;
    detail: string;
  }[];
  deliverablesSummary: string;
  evaluationOutcomes: {
    metricOrMethod: string;
    detail: string;
  }[];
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

export type PageId = 'home' | 'case-studies' | 'about' | 'contact';

export const CANDIDATE = {
  name: 'An Pfister',
  credentials: 'M.Ed., J.D.',
  fullName: 'An Pfister, M.Ed., J.D.',
  title: 'Senior Instructional Designer',
  email: 'Pfister.An@gmail.com',
  phone: '(602) 908-0206',
  linkedin: 'https://www.linkedin.com/in/anpfister',
  linkedinLabel: 'linkedin.com/in/anpfister',
  location: 'Dewey, AZ (Remote)',
  resumePreviewUrl:
    'https://docs.google.com/document/d/1WrJ7cop0Ff_EI6xz5A1lbyeQ4UrqNuseeNBZRB7kHeQ/preview',
  resumePdfDownloadUrl:
    'https://docs.google.com/document/d/1WrJ7cop0Ff_EI6xz5A1lbyeQ4UrqNuseeNBZRB7kHeQ/export?format=pdf',
  resumeViewUrl:
    'https://docs.google.com/document/d/1WrJ7cop0Ff_EI6xz5A1lbyeQ4UrqNuseeNBZRB7kHeQ/view',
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

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'course-page-design',
    index: '01',
    shortTitle: 'Course Page Design',
    deliverableType: 'LMS Course Build · Visual Layout',
    title: 'Course Mapping 101: Standardized Canvas & DesignPlus Home Page',
    sector: 'Higher Education · Faculty Professional Development',
    role: 'Lead Instructional Designer & Subject Matter Expert',
    executiveSummary:
      'Designed a reusable, WCAG 2.1 AA compliant Canvas home page template in DesignPlus that orients busy faculty within seconds and eliminates navigation guesswork in an asynchronous self-paced workshop.',
    methodologySummary: 'Canvas & DesignPlus · Andragogy · WCAG 2.1 AA · Visual Hierarchy',
    imagePath: '/assets/aistudio/2026-12-26_14-47-21_d5749fdf.png',
    imageAlt:
      'Canvas LMS course home page for Course Mapping 101 built with DesignPlus, featuring an institutional header banner, road map photograph, course format overview, accessible support hours table, and clear Start Modules cue.',
    imageCaption: 'Canvas LMS Home Page built with DesignPlus (institutional contact info redacted)',
    problemNeed:
      'Faculty transitioning courses from 16-week face-to-face schedules into accelerated 8-week online formats often lacked consistent course orientation pages. Inconsistent layouts created immediate navigation friction for both instructors and adult learners, increasing support requests during Week 1.',
    targetAudience:
      'Full-time and adjunct college faculty with varied Canvas experience, balancing teaching loads and needing a 2-to-3-hour self-paced, unfacilitated online workshop accessible across desktop and assistive technologies.',
    frameworks: [
      'Knowles’ Andragogy (respecting adult schedules and upfront clarity)',
      'Universal Design for Learning (UDL) and cognitive load reduction',
      'Federal Final Rule digital accessibility (WCAG 2.1 AA)',
      'Standardized institutional template architecture',
    ],
    tools: [
      'Canvas LMS',
      'Cidi Labs DesignPlus',
      'UDOIT Accessibility Checker',
      'Canvas Accessibility Checker',
    ],
    processSteps: [
      {
        step: '01',
        heading: 'Define Orientation Essentials First',
        detail:
          'Audited recurring Week 1 learner questions to ensure modality, time commitment (2-3 hours), support contacts, and the exact first click appear above the fold without unnecessary clutter.',
      },
      {
        step: '02',
        heading: 'Build Reusable DesignPlus Layout Blocks',
        detail:
          'Constructed a clean visual hierarchy using a high-contrast institutional header, an intentional road-map visual metaphor reinforcing the course topic, and restrained typography that faculty can replicate in their own courses.',
      },
      {
        step: '03',
        heading: 'Verify Semantic Accessibility Before Release',
        detail:
          'Structured multi-campus office hours in a semantic HTML table with proper headers, verified heading order and color contrast, and cleared all UDOIT and Canvas Accessibility Checker flags.',
      },
    ],
    deliverablesSummary:
      'Interactive annotated inspection of the live Course Mapping 101 Canvas home page showing four intentional orientation and accessibility decisions.',
    evaluationOutcomes: [
      {
        metricOrMethod: 'Template Scalability',
        detail:
          'Served as a standardized Canvas primary template model deployed across institutional workshops and six newly launched baccalaureate and reduced-credit degree pathways.',
      },
      {
        metricOrMethod: 'Accessibility Compliance',
        detail:
          'Verified against WCAG 2.1 AA standards using UDOIT and the Canvas Accessibility Checker with zero semantic table or contrast errors.',
      },
      {
        metricOrMethod: 'Learner Clarity',
        detail:
          'Pre- and End-of-Course Survey feedback confirmed clear navigation expectations and faster onboarding for self-paced faculty participants.',
      },
    ],
    annotations: [
      {
        id: 'hp-1',
        number: '1',
        x: 18,
        y: 14,
        title: 'Consistent DesignPlus Brand Header',
        principle: 'Visual Hierarchy',
        rationale:
          'A high-contrast banner anchors institutional identity and establishes clear page structure while meeting WCAG 2.1 AA contrast ratios without decorative clutter.',
      },
      {
        id: 'hp-2',
        number: '2',
        x: 34,
        y: 55,
        title: 'Upfront Modality & Time Transparency',
        principle: 'Adult Learner Clarity',
        rationale:
          'Stating "Online, asynchronous, unfacilitated, self-paced" and "Estimated Time: 2-3 hours" respects adult learners’ schedules and sets realistic expectations right away.',
      },
      {
        id: 'hp-3',
        number: '3',
        x: 26,
        y: 80,
        title: 'Semantic Accessible Support Table',
        principle: 'WCAG 2.1 AA · Support Access',
        rationale:
          'Contact channels and multi-campus hours are structured in a screen-reader-friendly table with proper headers, passing UDOIT and Canvas Accessibility Checker checks.',
      },
      {
        id: 'hp-4',
        number: '4',
        x: 24,
        y: 95,
        title: 'Unambiguous Next-Step Cue',
        principle: 'Orientation & Wayfinding',
        rationale:
          'One clear action line ("Select Modules from the course navigation to start") removes first-click hesitation and guides learners straight into the course sequence.',
      },
    ],
  },
  {
    id: 'course-map-architecture',
    index: '02',
    shortTitle: 'Course Map & Scaffolding',
    deliverableType: 'Course Blueprint · Module Architecture',
    title: 'Three-Module Backward-Design Architecture & Prerequisite Flow',
    sector: 'Higher Education · Curriculum Alignment & Microcredentials',
    role: 'Lead Instructional Designer & Subject Matter Expert',
    executiveSummary:
      'Architected an aligned three-module course blueprint and Canvas prerequisite sequence connecting Course Learning Outcomes, measurable Module Learning Objectives, practical tools (including a custom Course Map Coach AI bot), and a stackable Parchment digital badge.',
    methodologySummary: 'Backward Design · Bloom’s Taxonomy · AI Course Coach · Microcredentials',
    imagePath: '/assets/aistudio/2026-12-26_14-48-51_6de85325.png',
    imageAlt:
      'Canvas Modules structure showing Welcome Start Here with Complete All Items requirement, Parchment Digital Badges guide, Pre-Course Survey, and prerequisite-locked Modules 1 through 3 with ungraded Knowledge Checks.',
    imageCaption: 'Canvas Modules sequence with prerequisite gating and microcredential pathway',
    problemNeed:
      'When faculty redesign 16-week courses into 8-week online models, starting with slide decks or textbook chapters leads to content overload and disconnected assignments. Faculty needed a clear, repeatable blueprint showing how outcomes drive assessments and learning activities.',
    targetAudience:
      'Higher education instructors and Subject Matter Experts building new courses or converting existing courses to accelerated online formats, who benefit from seeing backward design modeled in the very course they are taking.',
    frameworks: [
      'Wiggins & McTighe Backward Design (Stages 1, 2, and 3)',
      'Revised Bloom’s Taxonomy (Anderson & Krathwohl) for measurable MLOs',
      'Competency-based stackable microcredentialing',
      'Cognitive wayfinding through consistent module naming and gating',
    ],
    tools: [
      'Canvas Modules & Prerequisite Rules',
      'Parchment Digital Badges',
      'Course Map Coach (Custom Generative AI Bot)',
      'Institutional Course Map Template (.docx)',
    ],
    processSteps: [
      {
        step: '01',
        heading: 'Anchor Every Element to Two Core CLOs',
        detail:
          'Defined two measurable Course Learning Outcomes upfront, then decomposed them into nine observable Module Learning Objectives across Modules 1 and 2 before writing any readings.',
      },
      {
        step: '02',
        heading: 'Design an Intentional Orientation Gate',
        detail:
          'Required "Complete All Items" in Welcome! Start Here so learners access Tools for Success (Course Map Template, Taxonomies of Learning, and the Course Map Coach AI bot), review digital badge criteria, and submit the Pre-Course Survey before Module 1 unlocks.',
      },
      {
        step: '03',
        heading: 'Standardize Modular Naming & Progression',
        detail:
          'Applied consistent pipe-delimited titles ("Module 1 | Why Map a Course?"), clean text headers separating Instructional Materials from Knowledge Checks, and sequential prerequisites culminating in Module 3 wrap-up.',
      },
    ],
    deliverablesSummary:
      'Interactive annotated Canvas module layout paired with the complete three-module alignment blueprint showing every CLO, MLO, assessment, reading, and learning activity.',
    evaluationOutcomes: [
      {
        metricOrMethod: 'End-to-End Curriculum Alignment',
        detail:
          '100% of instructional readings, worked examples, Quick Checks, and Final Assessment items trace directly to CLO 1 or CLO 2 with zero extraneous busywork.',
      },
      {
        metricOrMethod: 'Faculty Tool Adoption',
        detail:
          'Integrated the custom Course Map Coach AI bot and downloadable Course Map Template directly into orientation so faculty immediately apply concepts to their own courses.',
      },
      {
        metricOrMethod: 'Verifiable Skill Recognition',
        detail:
          'Connected course completion to a shareable Parchment Digital Badge, allowing faculty to document course-mapping competency on profiles and portfolios.',
      },
    ],
    annotations: [
      {
        id: 'ma-1',
        number: '1',
        x: 89,
        y: 5,
        title: 'Orientation Completion Gate',
        principle: 'Guided Sequencing',
        rationale:
          'Requiring "Complete All Items" in Welcome! Start Here ensures learners inspect the Course Map Template, Course Map Coach bot, badge criteria, and baseline survey before Module 1 opens.',
      },
      {
        id: 'ma-2',
        number: '2',
        x: 26,
        y: 24,
        title: 'Parchment Digital Badge Guidance',
        principle: 'Andragogy · Visible Outcomes',
        rationale:
          'Explaining the 85% badge criteria and stackable microcredential value upfront connects module effort to tangible professional recognition.',
      },
      {
        id: 'ma-3',
        number: '3',
        x: 17,
        y: 31,
        title: 'Pre-Course Diagnostic Survey',
        principle: 'Assessment Baseline',
        rationale:
          'Captures entering familiarity and confidence with course planning (ungraded) so designers can measure growth against the End-of-Course Survey.',
      },
      {
        id: 'ma-4',
        number: '4',
        x: 86,
        y: 46,
        title: 'Prerequisite Unlocking & Clean Naming',
        principle: 'Cognitive Wayfinding',
        rationale:
          'Consistent module titles ("Module 1 | Why Map a Course?") and Canvas prerequisites prevent learners from skipping foundational alignment concepts.',
      },
      {
        id: 'ma-5',
        number: '5',
        x: 18,
        y: 67,
        title: 'Low-Stakes Formative Knowledge Checks',
        principle: 'Formative Practice Bank',
        rationale:
          'Separating each ungraded Knowledge Check (0 pts) under a clean text header lowers anxiety while building the exact question pool used in the Final Assessment.',
      },
    ],
  },
  {
    id: 'assessment-design',
    index: '03',
    shortTitle: 'Assessment Design',
    deliverableType: 'Assessment System · Tabbed Module UX',
    title: 'Andragogical Assessment Architecture & Chunked Module Overview',
    sector: 'Higher Education · Formative & Summative Assessment',
    role: 'Lead Instructional Designer & Assessment Architect',
    executiveSummary:
      'Combined DesignPlus tabbed micro-chunking with a four-stage assessment strategy: ungraded baseline diagnostics, immediate-feedback Quick Checks, an adult-learner test-out loop, and an 85%-mastery Final Assessment.',
    methodologySummary: 'Formative Feedback · Knowles’ Andragogy · Mayer’s Segmenting · UDL',
    imagePath: '/assets/aistudio/2026-12-26_14-49-40_2d9f005b.png',
    imageAlt:
      'Module 1 Overview page in Canvas using DesignPlus, featuring a 1 of 2 progress bar, winding road aerial banner, five interactive content tabs, five numbered Module Learning Objectives mapped to CLO 1, a readings and assignment task list, and an adult-learner skip-ahead callout.',
    imageCaption: 'Module 1 Overview with DesignPlus tabs, progress bar, and self-pacing bypass note',
    problemNeed:
      'Experienced adult learners disengage when forced to click through basic content they already know, while newer learners get overwhelmed by long, scrolling LMS pages and high-stakes tests without formative practice.',
    targetAudience:
      'Adult learners with widely varying prior knowledge in instructional alignment, requiring both structured scaffolding for beginners and an efficient mastery path for experienced faculty.',
    frameworks: [
      'Knowles’ Andragogy (honoring prior knowledge and self-paced autonomy)',
      'Mayer’s Segmenting Principle (tabbed micro-chunking to prevent scroll fatigue)',
      'Formative retrieval practice with immediate elaborated feedback',
      'Cognitive-demand alignment between MLO verbs and assessment tasks',
    ],
    tools: [
      'Canvas Quizzes & Question Banks',
      'Cidi Labs DesignPlus Tabs & Progress Bars',
      'Canvas Completion Rules',
      'Parchment Digital Badge Auto-Issuance',
    ],
    processSteps: [
      {
        step: '01',
        heading: 'Segment Readings into Keyboard-Accessible Tabs',
        detail:
          'Consolidated four Module 1 readings into five DesignPlus tabs on one anchored page, paired with a visual "1 of 2" progress indicator and a 1-to-1 Tasks checklist so scope stays manageable.',
      },
      {
        step: '02',
        heading: 'Build an Adult-Learner Test-Out & Review Loop',
        detail:
          'Added an explicit Note inviting experienced faculty to skip ahead to the ungraded Knowledge Check, diagnose any gaps immediately, and return selectively to only the tabs they need.',
      },
      {
        step: '03',
        heading: 'Align Formative Practice Directly to Summative Mastery',
        detail:
          'Crafted scenario-based Quick Checks and ungraded module Knowledge Checks with coaching feedback for every distractor, then drew 20 randomized items into the Final Assessment (85% badge threshold).',
      },
    ],
    deliverablesSummary:
      'Annotated Module 1 Overview screenshot, four-stage assessment progression breakdown, and a live interactive Knowledge Check built directly from Course Mapping 101 items.',
    evaluationOutcomes: [
      {
        metricOrMethod: 'Pre/Post Confidence Tracking',
        detail:
          'Paired the ungraded Pre-Course Survey with a required End-of-Course Survey (gating the Final Assessment) to collect complete learner perception and continuous-improvement data.',
      },
      {
        metricOrMethod: 'Objective Mastery Verification',
        detail:
          'Verified competency through a 20-question randomized Final Assessment drawn from module Knowledge Checks with a transparent 85% mastery threshold.',
      },
      {
        metricOrMethod: 'Reduced Cognitive Friction',
        detail:
          'Eliminated multi-page click fatigue through tabbed chunking while honoring veteran faculty time through the Knowledge Check bypass option.',
      },
    ],
    annotations: [
      {
        id: 'mo-1',
        number: '1',
        x: 50,
        y: 7,
        title: 'Visual Module Progress Bar',
        principle: 'UDL · Executive Function',
        rationale:
          'The "1 of 2" DesignPlus progress bar orients learners within the module immediately, reducing cognitive load and clarifying exact progress.',
      },
      {
        id: 'mo-2',
        number: '2',
        x: 42,
        y: 35,
        title: 'DesignPlus Tabbed Micro-Chunking',
        principle: 'Mayer’s Segmenting Principle',
        rationale:
          'Five keyboard-accessible tabs group all required readings on one Canvas page, preventing excessive clicking and long-page scroll fatigue.',
      },
      {
        id: 'mo-3',
        number: '3',
        x: 36,
        y: 54,
        title: 'Measurable MLOs Mapped to CLO 1',
        principle: 'Bloom’s Taxonomy · Alignment',
        rationale:
          'Every objective starts with an observable verb (Define, Identify, Describe, Select) and cites (CLO 1), making curriculum alignment transparent to learners.',
      },
      {
        id: 'mo-4',
        number: '4',
        x: 20,
        y: 73,
        title: '1-to-1 Readings & Tasks Alignment',
        principle: 'Instructional Clarity',
        rationale:
          'Each bullet under Readings matches the exact tab titles above and pairs cleanly with the Knowledge Check assignment so nothing feels ambiguous.',
      },
      {
        id: 'mo-5',
        number: '5',
        x: 48,
        y: 89,
        title: 'Andragogical Self-Pacing Note',
        principle: 'Knowles’ Andragogy · Autonomy',
        rationale:
          'Inviting experienced faculty to jump ahead to the Knowledge Check and return to instructional materials only where needed respects adult learners’ prior expertise.',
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
    sourceLabel: 'Embedded Quick Check Q1 · Module 1',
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
    reviewTip: 'Module 1 Reading Reference: "What is course mapping?"',
  },
  {
    id: 'kc-2',
    sourceLabel: 'Embedded Quick Check Q2 · Module 1',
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
    reviewTip: 'Module 1 Reading Reference: "Why map a course?"',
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
    reviewTip: 'Module 1 Reading Reference: "Common challenges in course planning"',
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
    reviewTip: 'Module 2 Reading Reference: "Stage 2: Determine acceptable evidence"',
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    index: '01',
    title: 'Andragogy & Adult Learning Science',
    description:
      'Adult learners bring prior experience, clear goals, and tight schedules. Every learning experience I design states expectations upfront, connects tasks directly to real-world application, and offers flexible pacing options such as diagnostic skip-ahead paths.',
  },
  {
    index: '02',
    title: 'Universal Design & Inclusive Access',
    description:
      'Accessibility and equity belong in the blueprint, not as an afterthought. I build WCAG 2.1 AA compliance, semantic HTML structure, UDL flexibility, and zero-cost OER pathways directly into course templates so every learner has equitable access from day one.',
  },
  {
    index: '03',
    title: 'Collaborative SME Coaching',
    description:
      'Having taught as an adjunct professor since 2019, I partner with Subject Matter Experts as an ally rather than a gatekeeper. Structured course maps, development guides, and iterative coaching turn faculty expertise into cohesive online courses.',
  },
  {
    index: '04',
    title: 'Practical Generative AI & Evaluation',
    description:
      'From serving on an institutional AI Task Force to co-creating custom course-mapping bots and measuring outcomes via pre/post surveys, I adopt emerging tools purposefully and evaluate whether each learning experience delivers measurable results.',
  },
];

export const CORE_CAPABILITIES = [
  {
    pillar: 'Scalable Canvas & DesignPlus Architecture',
    focusArea:
      'Designing online and hybrid curricula with standardized, reusable LMS blueprints tailored for building courses in an AI-enabled environment.',
    evidence:
      'Built primary DesignPlus Canvas templates across six new degree programs (B.S. Computer Science, B.S. Nursing, reduced-credit B.A.S. Business, B.Design, B.A.S. Public Safety Administration, and P.E.P.) to speed up development and standardize navigation.',
  },
  {
    pillar: 'Building Courses in an AI-Enabled Environment',
    focusArea:
      'Collaborating with faculty and academic leaders to embed practical, ethical generative AI workflows into course mapping, writing instruction, and career-focused programs.',
    evidence:
      'Served on Yavapai College’s Institutional AI Task Force shaping andragogical AI guidelines, co-created the Course Map Coach custom AI bot, co-authored a 2026 DOERS OER + GenAI case study, and led faculty workshops on custom bots and AI course mapping.',
  },
  {
    pillar: 'Quality Management & Backward-Design Alignment',
    focusArea:
      'Bringing structured course mapping, measurable learning outcomes, and aligned assessment practices to collaborative faculty partnerships.',
    evidence:
      'Quality Matters Certified Peer Reviewer, Facilitator, and former QM Coordinator who managed departmental evaluations for 65+ online courses and built an integrative ID-SME coaching workflow.',
  },
  {
    pillar: 'WCAG 2.1 AA Federal Accessibility Workflows',
    focusArea:
      'Embedding proactive digital accessibility auditing, course remediation, and practical faculty coaching across the full course lifecycle.',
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
    role: 'Adjunct (ENG 101 & 102: English Composition I & II)',
    period: 'July 2019 - Present',
  },
  {
    institution: 'Northern Arizona University',
    role: 'Adjunct (ETC447: Technology Integration into the Classroom)',
    period: 'August - December 2022',
  },
  {
    institution: 'Prescott College',
    role: 'Adjunct (GRA53150: Fundamentals of Teaching & Learning Online)',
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

export const RESUME_DATA = {
  summary:
    'Collaborative and detail-oriented Instructional Designer with over a decade of experience in course design and development, digital learning, and faculty support. Skilled in creating standardized program templates using DesignPlus, integrating generative AI tools into learning activities and assessments, and managing full-cycle course design and development across diverse academic disciplines, including a B.S. in Business and a reduced-credit B.A.S. in Business. Proficient in applying Quality Matters (QM) standards and incorporating them into processes, establishing federal accessibility compliance workflows, and partnering directly with subject matter experts (SMEs), program leaders, deans, and instructional designers.',
  competencies: [
    {
      category: 'Instructional Design',
      details:
        'Backward design, curriculum alignment, building with and authoring Open Educational Resources (OER), project management',
    },
    {
      category: 'LMS & Course Quality',
      details:
        'Build courses using DesignPlus and native Canvas, generative AI instructional integration, applying and integrating Quality Matters standards',
    },
    {
      category: 'SME Collaboration & Coaching',
      details:
        'Train on ID-SME coaching, feedback loops in course development guides, Canvas builds with reviews and feedback, asynchronous/synchronous faculty training',
    },
    {
      category: 'Accessibility & Regulatory Compliance',
      details:
        'Accessibility compliance workflows, Higher Learning Commission (HLC) accreditation alignment, use and train on digital accessibility tools (UDOIT, Canvas accessibility checker)',
    },
    {
      category: 'Programmatic Design Leadership',
      details: 'Large-scale academic program development, AI Task Force leadership',
    },
  ],
  experience: [
    {
      role: 'Senior Instructional Designer',
      organization: 'Yavapai College',
      location: 'Prescott, AZ (Hybrid / Remote Operations)',
      period: 'September 2022 - Present',
      bullets: [
        {
          lead: 'Academic Program Design & Quality Management',
          detail:
            'Managed the end-to-end design and development of new academic degree programs, including B.S. Computer Science, B.S. Nursing, reduced-credit baccalaureate pathways for B.A.S. Business, B.Design in Visual Design, B.A.S. Public Safety Administration, and the Prison Education Program (P.E.P.), ensuring program consistency and alignment with institutional quality standards.',
        },
        {
          lead: 'DesignPlus Template',
          detail:
            'Built and deployed Canvas course primary templates using DesignPlus across newly launched academic programs, accelerating course build timelines and standardizing navigation for students.',
        },
        {
          lead: 'AI Task Force Leadership & Faculty Training',
          detail:
            'Serve on the institutional AI Task Force, shaping college-wide policy and andragogical guidelines for generative AI integration. Designed and conducted institution-wide professional development workshops on AI-driven course mapping, custom bot development, and AI writing strategies.',
        },
        {
          lead: 'Integrated QM Course Development',
          detail:
            'Designed and managed an integrative QM course development process. Partnered closely with SMEs and trained other Instructional Designers to do so as part of the course design and development process, establishing comprehensive course maps and development guides while maintaining continuous ID-SME coaching through Canvas builds to ensure alignment.',
        },
        {
          lead: 'Federal Accessibility',
          detail:
            'Integrated Federal Final Rule on accessibility into the course design and development process by either building accessible content for SMEs and faculty, or reviewing courses and training faculty how to fix accessibility issues.',
        },
        {
          lead: 'OER Innovations',
          detail:
            'Managed the design and release of 45+ Open Educational Resources (OER) courses with 16+ SMEs.',
        },
      ],
    },
    {
      role: 'Instructional Designer & Quality Matters Coordinator',
      organization: 'Yavapai College',
      location: 'Prescott, AZ (Hybrid / Remote Operations)',
      period: 'November 2020 - September 2022',
      bullets: [
        {
          lead: 'Bachelor’s Degree Development',
          detail:
            'Built and implemented the instructional design and course development process for a new bachelor’s degree program, demonstrating strategic leadership in course design frameworks that resulted in promotion to Senior Instructional Designer.',
        },
        {
          lead: 'Quality Matters Peer Review Oversight',
          detail:
            'Managed departmental evaluations for 65+ online courses to ensure alignment with QM essential standards.',
        },
        {
          lead: 'Faculty Professional Development',
          detail:
            'Facilitated QM workshops ("Improving Your Online Course") for over 40 faculty members and built continuous learning programs including podcasts, book clubs, and asynchronous training modules.',
        },
        {
          lead: 'Canvas LMS Support & Course Evaluation',
          detail:
            'Evaluated and enhanced online course delivery based on learning science, institutional policies, and accessible design principles.',
        },
      ],
    },
    {
      role: 'Instructional Designer',
      organization: 'Prescott College',
      location: 'Prescott, AZ',
      period: 'October 2019 - November 2020',
      bullets: [
        {
          lead: 'Graduate Program Conversion',
          detail:
            'Managed the strategic conversion of 31 graduate-level programs from 16-week face-to-face formats to 8-week online/hybrid models in Moodle, collaborating directly with 15 SMEs.',
        },
        {
          lead: 'Course Design Standards',
          detail:
            'Authored institutional online course design standards and delivered campus-wide professional development workshops.',
        },
      ],
    },
    {
      role: 'Instructional Design Assistant',
      organization: 'Williamsburg Academy',
      location: 'Online',
      period: 'May 2015 - December 2016',
      bullets: [
        {
          lead: 'Canvas Master Shell Support',
          detail:
            'Redesigned course shell templates and supported curriculum leadership in building master course shells in Canvas LMS.',
        },
      ],
    },
  ],
};
