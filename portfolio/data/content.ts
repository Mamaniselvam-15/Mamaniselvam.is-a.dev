// All portfolio text lives here. Source: Master Content Instructions.
export const profile = {
  name: "MAMANI SELVAM R",
  title: "AI & Data Science Undergraduate | Full Stack Developer",
  subtitle: "AI & Data Science Undergraduate — Full Stack Developer",
  eyebrow: "Engineering intelligence. Building the future.",
  intro:
    "I build intelligent digital solutions at the intersection of artificial intelligence, data science and software engineering, transforming complex challenges into practical, user-focused applications.",
  location: "Kanchipuram, Tamil Nadu, India",
  email: "mamaniselvamselvan15@gmail.com", // confirm before publishing
  github: "https://github.com/Mamaniselvam-15",
  linkedin: "www.linkedin.com/in/mamani-selvam15", // add the verified profile URL; the link stays hidden while empty
};

export const nav = [
  ["Home", "home"], ["About", "about"], ["Expertise", "expertise"], ["Projects", "projects"],
  ["Experience", "experience"], ["Education", "education"], ["Achievements", "achievements"],
  ["Certifications", "certifications"], ["Contact", "contact"],
] as const;

export const about = {
  bio: [
    "I'm Mamani Selvam R, an Artificial Intelligence and Data Science undergraduate at Sri Sairam Engineering College, Chennai, with a growing focus on full stack development, machine learning, blockchain technology and intelligent automation.",
    "My interest in technology extends beyond writing code. I enjoy understanding real-world challenges, exploring how systems work and developing practical solutions that combine analytical thinking with creative engineering.",
    "Through internships, technical projects and competitive hackathons, I have gained hands-on experience in developing web applications, analyzing data, designing user interfaces and exploring decentralized technologies.",
    "I am particularly interested in building applications that connect intelligent algorithms, reliable backend systems and intuitive user experiences.",
    "My goal is to continuously evolve as a technology professional while contributing to meaningful projects that create measurable value for people and organizations.",
  ],
  philosophy:
    "I believe the best technology is not simply the most complex, but the technology that solves the right problem with clarity, reliability and purpose.",
  focus: ["Full stack application development", "Applied artificial intelligence and machine learning", "Blockchain-based authentication systems", "Data analytics and visualization", "Generative AI and intelligent automation", "User-centered digital experiences"],
  values: ["Continuous Learning", "Engineering Excellence", "Creative Problem-Solving", "Adaptability", "Collaboration", "Responsible Innovation"],
  stats: [
    ["7.21", "Academic CGPA"], ["02", "Internship Experiences"], ["03", "Highlighted Technical Projects"],
    ["08", "Listed Technical Certifications"], ["02", "Hackathon Prize Wins"], ["2027", "Expected Graduation"],
  ],
};

export const skills = [
  { name: "Programming Languages", icon: "{ }", items: ["Python", "C", "Java", "JavaScript", "SQL"], text: "Developing programming logic, solving computational problems and implementing practical software solutions." },
  { name: "Frontend Development", icon: "</>", items: ["HTML5", "CSS3", "JavaScript", "React.js"], text: "Building responsive and intuitive web interfaces with an emphasis on usability, accessibility and functional design." },
  { name: "Backend Development", icon: "⇄", items: ["Node.js", "Express.js"], text: "Developing server-side application logic and integrating frontend interfaces with backend services and databases." },
  { name: "Databases", icon: "≣", items: ["MySQL", "MongoDB", "PostgreSQL"], text: "Working with relational and document-based databases for structured information storage, retrieval and application data management." },
  { name: "Artificial Intelligence & Data Science", icon: "✳", items: ["Machine Learning Fundamentals", "Python for Data Science", "Pandas", "Data Analysis", "Generative AI Fundamentals", "Data Visualization"], text: "Exploring data-driven problem-solving, analytical workflows, machine learning concepts and emerging AI technologies." },
  { name: "Blockchain & Cryptography", icon: "⬡", items: ["Ethereum", "Solidity", "Smart Contract Concepts", "Blockchain-Based Authentication", "Barcode-Based Verification", "Cryptography Fundamentals"], text: "Exploring decentralized approaches to product authentication, data integrity, transparency and digital trust." },
  { name: "Analytics & Visualization", icon: "▥", items: ["Microsoft Power BI", "Microsoft Excel", "Chart.js", "Pandas"], text: "Transforming raw data into meaningful insights through interactive dashboards, analytical reports and visual representations." },
  { name: "Automation", icon: "↻", items: ["UiPath", "Robotic Process Automation", "Automated Data Collection"], text: "Exploring automation techniques that reduce repetitive manual processes and improve data collection workflows." },
  { name: "Design & Development Tools", icon: "✎", items: ["GitHub", "Figma", "Wireframing", "Interactive Prototyping", "UI/UX Design"], text: "Combining technical implementation with thoughtful interface design and collaborative development practices." },
  { name: "Professional Skills", icon: "◎", items: ["Analytical Thinking", "Problem-Solving", "Communication", "Teamwork", "Presentation", "Adaptability"], text: "" },
];

type Block = { h: string; p?: string[]; list?: string[]; ordered?: boolean; pairs?: [string, string][] };
export type Project = {
  id: string; title: string; full: string; category: string; tagline: string; short: string;
  stack: string[]; flow: string[]; cta: string; live?: string; blocks: Block[];
};

export const projects: Project[] = [
  {
    id: "cryptographyscan", title: "CryptographyScan",
    full: "CryptographyScan — Blockchain-Based Product Authentication System",
    category: "Blockchain · Cryptography · Full Stack Development",
    tagline: "Building digital trust in a world of counterfeit products.",
    short: "A web-based product authentication system that combines barcode generation, scanning and blockchain-based verification to support product authenticity, transparency and counterfeit detection.",
    live: "https://cryptographyscan-dev.vercel.app/",
    stack: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "Ethereum", "Solidity"],
    flow: ["Register", "Barcode", "Scan", "Verify", "Result"],
    cta: "Explore Case Study",
    blocks: [
      { h: "Project Overview", p: [
        "CryptographyScan is a blockchain-based product authentication project designed to address the challenges associated with counterfeit products and unreliable product verification.",
        "The application combines barcode-based product identification with Ethereum and Solidity-based blockchain architecture to explore a more transparent and trustworthy approach to product authentication.",
        "The system integrates frontend and backend modules for product registration, barcode generation, scanning, authentication and verification history.",
        "The live interface also provides platform selection options for Amazon, Flipkart and Myntra, creating a recognizable entry point for users exploring product verification. These are selectable contexts, not official marketplace integrations or partnerships."] },
      { h: "The Problem", p: [
        "Counterfeit products create significant challenges for consumers, manufacturers and businesses.",
        "Traditional product labels and centralized verification methods may be difficult for consumers to validate independently. Product information can also be fragmented across different systems, making authenticity and traceability harder to establish.",
        "CryptographyScan explores how barcode identification and blockchain-based records can support a more transparent verification process."] },
      { h: "The Objective", p: ["Develop a web-based authentication system that connects physical product identifiers with digital verification records using blockchain technology."],
        list: ["Supporting counterfeit product detection.", "Enabling barcode-based product identification.", "Providing a structured product registration workflow.", "Exploring blockchain-backed product verification.", "Improving transparency and product traceability.", "Presenting authentication results through an accessible web interface."] },
      { h: "The Solution", p: [
        "CryptographyScan brings together barcode identification, web technologies, backend processing and blockchain architecture into a unified product authentication workflow.",
        "Rather than relying solely on a visible product label, the system is designed to compare product identifiers with associated digital records.",
        "Ethereum and Solidity form the foundation of the project's blockchain-based architecture, while Node.js and Express.js support backend application processing. The frontend provides the user-facing interface for interacting with the product verification workflow."] },
      { h: "Core Features", pairs: [
        ["Product Registration", "A structured workflow for registering product information and associating products with unique identifiers."],
        ["Barcode Generation", "Generation of product barcodes that connect physical product identification with digital verification workflows."],
        ["Barcode Scanning", "A scanning-based interface that allows users to initiate product authentication using product identifiers."],
        ["Blockchain-Based Verification", "An Ethereum and Solidity-based architecture designed to support product authenticity checks and record integrity."],
        ["Authentication Results", "A user-facing verification workflow that communicates product authentication outcomes."],
        ["Verification History", "A module designed to support reviewing previous product verification activities."],
        ["Platform Selection Interface", "A user interface featuring Amazon, Flipkart and Myntra as selectable marketplace contexts."]] },
      { h: "Conceptual System Architecture", pairs: [
        ["Presentation Layer", "HTML, CSS and JavaScript provide the user-facing interface for product registration, scanning and verification."],
        ["Application Layer", "Node.js and Express.js support backend processing and coordination between application modules."],
        ["Blockchain Layer", "Ethereum and Solidity provide the architectural foundation for blockchain-based product authentication records."],
        ["Verification Layer", "Barcode identifiers connect the product identification workflow with authentication logic and verification results."]] },
      { h: "Product Authentication Workflow", ordered: true, list: ["Product information is registered.", "A product identifier and associated barcode are generated.", "The barcode is scanned or submitted for verification.", "The application processes the product identifier.", "Authentication logic checks the associated verification record.", "The result is displayed to the user.", "Verification history supports reviewing authentication activities."] },
      { h: "My Technical Contributions", list: ["Developed a web-based product authentication system using barcode generation, scanning and verification.", "Designed a blockchain-based architecture using Ethereum and Solidity to support product security, transparency and traceability.", "Integrated frontend and backend modules for product registration, authentication and verification history.", "Worked on connecting product identifiers with blockchain-based authentication concepts.", "Contributed to the development of a structured user-facing verification experience."] },
      { h: "Technology Stack", pairs: [["Frontend", "HTML, CSS, JavaScript"], ["Backend", "Node.js, Express.js"], ["Blockchain", "Ethereum"], ["Smart Contract Language", "Solidity"], ["Core Concepts", "Cryptography, Barcode Authentication, Decentralized Verification, Product Traceability"], ["Live Hosting", "Vercel"]] },
      { h: "Potential Applications", p: ["Potential use cases, not confirmed commercial deployments."], list: ["E-commerce product verification", "Retail product authentication", "Consumer goods verification", "Supply chain traceability", "Brand protection", "Digital product identity"] },
      { h: "Future Enhancements", p: ["Proposed work, not current functionality."], list: ["Manufacturer-specific registration portals.", "QR code-based verification.", "Mobile-friendly scanning workflows.", "Expanded supply chain lifecycle tracking.", "Role-based access control.", "Analytics for authentication activities.", "Verified marketplace integrations.", "Smart contract security auditing."] },
      { h: "Project Learning Outcomes", p: [
        "This project strengthened my understanding of how frontend development, backend services, barcode technologies and blockchain architecture can work together to address real-world trust and authentication challenges.",
        "It also helped me explore decentralized application concepts, product identification workflows and the importance of data integrity in software systems.",
        "CryptographyScan represents my interest in building technology that goes beyond conventional web applications by exploring how decentralized systems can support trust, transparency and accountability."] },
    ],
  },
  {
    id: "t20-squadiq", title: "T20 SquadIQ",
    full: "T20 SquadIQ — Data-Driven T20 Team Selection",
    category: "Data Science · Sports Analytics · Automation",
    tagline: "Turning player performance into smarter team decisions.",
    short: "A data-driven cricket analytics project that combines automated player data collection, Python-based performance analysis and interactive Power BI dashboards to support T20 team selection.",
    stack: ["Python", "Pandas", "UiPath", "Microsoft Power BI"],
    flow: ["Collect", "Process", "Analyse", "Compare", "Visualise", "Select"],
    cta: "Explore Project",
    blocks: [
      { h: "Project Overview", p: ["T20 SquadIQ explores how data analytics can support cricket team selection by evaluating player performance through batting and bowling statistics.", "The project combines robotic process automation, Python-based data analysis and interactive visualization to transform player information into meaningful selection insights."] },
      { h: "The Problem", p: ["Selecting a balanced T20 cricket team requires evaluating multiple performance factors across players with different roles and capabilities.", "Manually comparing large volumes of player statistics can be time-consuming and may make consistent evaluation difficult."] },
      { h: "The Solution", p: ["T20 SquadIQ uses automated data collection and analytical workflows to organize player information, compare performances and support the identification of a suitable playing XI."] },
      { h: "Key Features", list: ["Automated player data collection using UiPath.", "Data processing and analysis using Python and Pandas.", "Batting performance evaluation.", "Bowling performance evaluation.", "Comparative player analysis.", "Data-driven playing XI selection.", "Interactive Power BI dashboard."] },
      { h: "Project Workflow", p: ["Automated Data Collection → Data Processing → Performance Analysis → Player Comparison → Dashboard Visualization → Team Selection"] },
      { h: "My Contributions", list: ["Automated player data collection using UiPath.", "Analyzed batting and bowling statistics using Python and Pandas.", "Evaluated player performances to support playing XI selection.", "Developed an interactive Power BI dashboard for player comparison.", "Transformed collected data into actionable analytical insights."] },
      { h: "Project Learning Outcomes", p: ["This project strengthened my practical understanding of automated data collection, data processing, performance analysis and interactive business intelligence dashboards.", "It demonstrates how analytical thinking can be applied to sports-related decision-making."] },
      { h: "Future Scope", p: ["Proposed enhancements, not implemented features."], list: ["Predictive player performance modeling.", "Match-specific team recommendations.", "Venue and opposition-based analysis.", "Automated statistical updates.", "Machine learning-assisted player ranking."] },
    ],
  },
  {
    id: "fintrack", title: "FinTrack",
    full: "FinTrack — Personal Finance & Savings Goal Tracker",
    category: "Full Stack Development · Financial Technology · Data Visualization",
    tagline: "Making personal finance easier to understand and manage.",
    short: "A full stack personal finance application designed to help users track income, expenses and savings goals through an intuitive dashboard and interactive financial visualizations.",
    stack: ["React.js", "HTML", "CSS", "JavaScript", "Chart.js", "Node.js", "Express.js", "PostgreSQL"],
    flow: ["Record", "Organise", "Store", "Visualise", "Track goals"],
    cta: "Explore Case Study",
    blocks: [
      { h: "Project Overview", p: ["FinTrack was developed during my full stack development internship to explore how modern web technologies can simplify personal financial management.", "The application allows users to organize financial transactions, monitor spending patterns and track progress toward savings goals."] },
      { h: "The Problem", p: ["Managing personal finances can become challenging when income, expenses and savings information are scattered across multiple sources.", "Users need a clear and organized way to understand spending habits and monitor financial progress."] },
      { h: "The Solution", p: ["FinTrack brings financial information into a unified dashboard, combining transaction management, savings goal tracking and visual financial insights."] },
      { h: "Key Features", list: ["Income tracking.", "Expense tracking.", "Financial transaction management.", "Savings goal creation and monitoring.", "Spending trend visualization.", "Savings progress visualization.", "Database-backed financial records.", "Interactive financial dashboard."] },
      { h: "My Contributions", list: ["Developed a full stack personal finance web application.", "Built the dashboard using React.js, HTML and CSS.", "Implemented financial data visualizations using Chart.js.", "Developed backend application functionality using Node.js and Express.js.", "Used PostgreSQL to store transaction and savings goal information.", "Integrated frontend, backend and database components."] },
      { h: "System Architecture", pairs: [["Frontend", "React.js, HTML, CSS"], ["Visualization", "Chart.js"], ["Backend", "Node.js, Express.js"], ["Database", "PostgreSQL"]] },
      { h: "Project Learning Outcomes", p: ["FinTrack strengthened my understanding of end-to-end application development, backend integration, relational databases and data visualization.", "The project provided practical experience in developing a user-focused application that connects financial information with interactive digital experiences."] },
    ],
  },
];

export const experience = [
  { year: "2026", role: "Full Stack Development Intern", when: "June 2026 – August 2026", project: "Featured project: FinTrack — Personal Finance & Savings Goal Tracker",
    overview: "Worked on the development of a full stack personal finance application, gaining practical experience across frontend development, backend processing, database management and data visualization.",
    points: ["Developed a web application for income, expense and savings goal tracking.", "Built interactive dashboard interfaces using React.js, HTML and CSS.", "Used Chart.js to visualize financial information.", "Developed backend functionality using Node.js and Express.js.", "Managed transaction and savings goal data using PostgreSQL.", "Integrated application components into a unified financial management experience."],
    tech: "React.js · Node.js · Express.js · PostgreSQL · Chart.js",
    outcome: "Gained practical exposure to the complete web application development workflow, from interface design to backend integration and database management." },
  { year: "2025", role: "UI/UX Design Intern", when: "June 2025", project: "",
    overview: "Gained hands-on experience in user-centered design, focusing on understanding user journeys and translating requirements into intuitive digital interfaces.",
    points: ["Mapped user journeys and application flows.", "Created wireframes to communicate interface structure.", "Developed high-fidelity mockups.", "Built interactive prototypes.", "Conducted usability testing.", "Refined designs based on user feedback."],
    tech: "Figma · Wireframing · User Flows · Prototyping · Usability Testing",
    outcome: "Developed a stronger understanding of how user-centered design principles contribute to effective and accessible digital products." },
];

export const education = [
  { year: "2027", title: "Bachelor of Technology — Artificial Intelligence and Data Science", place: "Sri Sairam Engineering College, Chennai", meta: "2023 – 2027 | Currently Pursuing · CGPA 7.21",
    text: "Developing a multidisciplinary foundation in artificial intelligence, data science, programming and software engineering while applying academic concepts through practical projects, internships and technical competitions.",
    interests: ["Artificial Intelligence", "Machine Learning", "Data Science", "Software Development", "Database Management", "Blockchain Technology", "Data Analytics"] },
  { year: "2023", title: "Higher Secondary Education", place: "Bharathidasan Matriculation Higher Secondary School", meta: "Completed 2023 · Score 75%",
    text: "Established the academic foundation that supported my transition into engineering and technology education.", interests: [] as string[] },
];

export const achievements = [
  { name: "Hack-A-Tank 2.0", year: "2025", mark: "First Prize", title: "First Prize — Final Round", text: "Secured first prize in the final round of Hack-A-Tank 2.0, demonstrating technical problem-solving, innovation and competitive project development." },
  { name: "Tech Arena", year: "2025", mark: "Second Prize", title: "Second Prize — Final Round", text: "Secured second prize in the final round of Tech Arena 2025, reflecting my ability to apply technical knowledge in a competitive environment." },
  { name: "Bonfiglioli Hackathon", year: "2024", mark: "Finalist", title: "Final Round Participant", text: "Advanced to the final round of the Bonfiglioli Hackathon, gaining valuable experience in competitive problem-solving and collaborative technical development." },
  { name: "Aerothon'26", year: "2026", mark: "Registered", title: "Role: Machine Learning Engineer · Status: Registered", text: "Registered for Aerothon'26 with a machine learning engineering role, reflecting my continued interest in applying machine learning concepts to practical technical challenges." },
];

export const certifications: [string, [string, string][]][] = [
  ["NPTEL", [["Python for Data Science", "Developing foundational knowledge of Python programming and its applications in data science."], ["Machine Learning", "Exploring machine learning concepts, algorithms and data-driven problem-solving approaches."], ["Cloud Computing", "Understanding fundamental cloud computing concepts and modern computing infrastructure."]]],
  ["GUVI", [["Big Data & Analytics", "Exploring data analytics concepts and approaches to working with large datasets."], ["Fundamentals of Generative AI", "Developing foundational knowledge of generative artificial intelligence and its emerging applications."]]],
  ["Cisco", [["Networking Basics", "Understanding fundamental networking concepts and communication between digital systems."], ["Data Science Essentials", "Exploring essential concepts in data science and analytical problem-solving."]]],
  ["IBM", [["Generative AI for Software Development", "Exploring how generative AI technologies can support software development workflows and technical productivity."]]],
];

export const approach = [
  ["Discover", "Understand the problem, identify user requirements and explore potential technical approaches."],
  ["Design", "Plan the application architecture, user experience, data flow and technology requirements."],
  ["Develop", "Transform ideas into functional software through structured development and integration."],
  ["Evaluate", "Review functionality, identify improvements and refine the application based on its intended objectives."],
  ["Evolve", "Continuously learn, improve existing solutions and explore emerging technologies."],
];

export const interests = ["Applied Artificial Intelligence", "Generative AI Applications", "AI Agents and Intelligent Automation", "Machine Learning Engineering", "Blockchain-Based Applications", "Data-Driven Software Systems", "Full Stack Product Development"];
export const roles = ["AI/ML Engineering Intern", "Data Science Intern", "Full Stack Development Intern", "Software Development Intern", "Data Analyst Intern", "Blockchain Development Intern", "Graduate Software Engineering Opportunities", "Technology Project Collaborations"];
