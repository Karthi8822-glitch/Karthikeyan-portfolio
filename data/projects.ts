export interface ProjectScreenshot {
  id: string;
  src: string;
  title: string;
  category: string;
  caption: string;
  alt: string;
}

export interface NexusCapabilityGroup {
  tag: "Working Prototype Features" | "Simulated Dashboard Data" | "Proposed AI Functionality";
  description: string;
  items: string[];
}

export const NEXUS_PROJECT = {
  slug: "nexus",
  number: "01",
  shortTitle: "NEXUS",
  fullTitle: "NEXUS — AI-Based Smart Blind Stick",
  year: "3rd Year",
  academicContext: "3rd Year College Mini Project • SNS College of Technology",
  category: "Assistive Technology / IoT / AI / Web Dashboard",
  liveUrl: "https://smart-blind-stick-nexus08.vercel.app/",
  summary:
    "NEXUS is an academic assistive technology project designed to support visually impaired individuals through obstacle detection, directional alerts and emergency communication.",
  extendedDescription:
    "The project combines an ESP32 microcontroller, ultrasonic sensors, vibration feedback, GPS and GSM-based SOS communication. It also explores AI-powered object detection and a web-based telemetry dashboard.",
  technologies: [
    "ESP32",
    "Arduino IDE",
    "C/C++",
    "Ultrasonic Sensors",
    "GPS",
    "GSM",
    "ESP32-CAM",
    "Supabase",
    "PostgreSQL",
  ],
  coverImage: "/images/projects/nexus/overview.webp",
  screenshots: [
    {
      id: "overview",
      src: "/images/projects/nexus/overview.webp",
      title: "Website Overview & Hero",
      category: "Overview",
      caption:
        "Primary landing interface introducing the NEXUS smart assistive cane concept, visual navigation context, and live telemetry navigation.",
      alt: "NEXUS smart blind stick website overview and hero section",
    },
    {
      id: "ai-vision",
      src: "/images/projects/nexus/ai-vision.webp",
      title: "AI Vision Interface",
      category: "AI Vision",
      caption:
        "Interactive spatial perception preview exploring object and path classification concepts with scenario switching and audio TTS triggers.",
      alt: "NEXUS AI vision interface showing sidewalk spatial perception scenario",
    },
    {
      id: "challenges",
      src: "/images/projects/nexus/challenges.webp",
      title: "Technical Challenges",
      category: "Engineering Constraints",
      caption:
        "Documentation of real-world engineering constraints including obstacle hazards, depth ranging, instant haptic response, GPS signal attenuation, GSM availability, and AI model variance.",
      alt: "NEXUS technical challenges grid highlighting hardware, connectivity, and vision constraints",
    },
    {
      id: "telemetry-dashboard",
      src: "/images/projects/nexus/telemetry-dashboard.webp",
      title: "Telemetry Dashboard",
      category: "Live Telemetry",
      caption:
        "Web telemetry dashboard running in Demo Simulator mode, displaying tri-directional ultrasonic readings, device health, GPS coordinates, SOS state, and Supabase PostgreSQL connection.",
      alt: "NEXUS telemetry dashboard showing sonar readings, device status, and Supabase PostgreSQL status",
    },
    {
      id: "camera-telemetry",
      src: "/images/projects/nexus/camera-telemetry.webp",
      title: "Camera Telemetry & Alert Logs",
      category: "Vision & Event Logs",
      caption:
        "ESP32-CAM ingestion standby monitor paired with asynchronous vibration and buzzer alert event logs.",
      alt: "NEXUS camera telemetry standby monitor and asynchronous alert log panel",
    },
  ] satisfies ProjectScreenshot[],
  caseStudy: {
    problemStatement:
      "Traditional white canes detect obstacles only upon physical contact, leaving visually impaired pedestrians vulnerable to overhead hazards, sudden elevation changes, approaching pedestrians, and disorienting outdoor environments without built-in emergency location sharing.",
    proposedSolution:
      "NEXUS pairs a multi-sensor ESP32 hardware cane with directional haptic and audio alerts, a physical SOS button connected to GPS and GSM SMS emergency dispatch, and an exploratory ESP32-CAM vision + Supabase web telemetry dashboard.",
    hardwareArchitecture: [
      {
        module: "Core Controller",
        component: "ESP32 Microcontroller",
        role: "Reads tri-directional ultrasonic sensor timings, triggers haptic and buzzer outputs, coordinates GPS/GSM serial modules, and handles telemetry communication.",
      },
      {
        module: "Obstacle Sensing",
        component: "Three Ultrasonic Sensors (Left, Front, Right)",
        role: "Continuously measures forward and lateral clearance along left, center, and right traversal axes.",
      },
      {
        module: "Sensory Feedback",
        component: "Vibration Motors, LEDs & Buzzer",
        role: "Provides immediate tactile vibration cues and directional audio/visual indicators when obstacles enter close proximity.",
      },
      {
        module: "Emergency System",
        component: "GPS Module, SOS Pushbutton & GSM Module",
        role: "Captures current geographic coordinates and dispatches emergency SMS alerts with the user's location when the SOS trigger is pressed.",
      },
      {
        module: "Optical Exploration",
        component: "ESP32-CAM Module",
        role: "Explored as an optical edge unit for capturing scene frames toward AI-assisted obstacle classification.",
      },
      {
        module: "Data & Web Layer",
        component: "Supabase (PostgreSQL) & Live Web Dashboard",
        role: "Stores telemetry state and visualizes sonar readings, alert logs, GPS coordinates, and SOS status in a browser dashboard.",
      },
    ],
    featureDistinction: [
      {
        tag: "Working Prototype Features",
        description:
          "Hardware and firmware capabilities built and programmed in Arduino IDE using C/C++ for the college mini project.",
        items: [
          "ESP32 controller integration with three ultrasonic sensors covering left, front, and right obstacle zones.",
          "Directional alert outputs using vibration motors, indicator LEDs, and a buzzer.",
          "GPS location tracking paired with a physical SOS pushbutton and GSM module to send emergency SMS alerts containing location coordinates.",
          "Web dashboard structure connected with Supabase PostgreSQL for telemetry and event logging exploration.",
        ],
      },
      {
        tag: "Simulated Dashboard Data",
        description:
          "Interface states shown in the web application for demonstration and testing when physical hardware is offline.",
        items: [
          "Demo Simulator mode inside the Telemetry Dashboard displaying representative tri-directional sonar values (e.g., 70 cm front reading), battery status, and sample alert logs.",
          "Placeholder GPS/GSM standby indicators and asynchronous sample vibration/buzzer log entries for UI validation.",
          "Scenario presets in the AI Vision preview (Sidewalk, Road Crossing, Walking on Stairs, Detecting Pothole) illustrating intended inference UX.",
        ],
      },
      {
        tag: "Proposed AI Functionality",
        description:
          "Exploratory computer-vision concepts documented as architectural extensions rather than clinically or field-verified autonomous safety systems.",
        items: [
          "ESP32-CAM frame capture and object detection pipeline for identifying pedestrians, curbs, potholes, and vehicles.",
          "Serverless inference exploration and text-to-speech (TTS) audio cue feedback for rich scene context.",
          "Real-world accuracy, latency, and safety margins remain subject to environmental lighting, network coverage, and formal validation.",
        ],
      },
    ] satisfies NexusCapabilityGroup[],
    technicalChallenges: [
      {
        title: "Directional Sensor Interference & Narrow Beams",
        detail:
          "Coordinating three ultrasonic sensors without acoustic crosstalk while handling angled surfaces that reflect sonar away from the receiver.",
      },
      {
        title: "Indoor & Weak-Signal GPS Attenuation",
        detail:
          "GPS satellite lock degrades indoors or in dense urban corridors, requiring fallback status reporting rather than assuming continuous fix precision.",
      },
      {
        title: "GSM Network Dependency for SOS",
        detail:
          "Emergency SMS transmission depends on cellular carrier signal strength and SIM registration at the moment the SOS button is triggered.",
      },
      {
        title: "AI Model Variance & Edge Compute Limits",
        detail:
          "On-device constraints of ESP32-CAM hardware require balancing frame resolution, network upload latency, and real-world object detection variance.",
      },
    ],
    learningOutcomes: [
      "Embedded firmware programming in C/C++ using Arduino IDE across multiple hardware peripherals.",
      "Designing relational telemetry tables and real-time status flows in Supabase and PostgreSQL.",
      "Translating physical sensor states into clear, honest digital dashboard indicators that distinguish live hardware from simulation.",
      "Presenting assistive engineering systems with transparent technical constraints and safety boundaries.",
    ],
    futureImprovements: [
      "Conduct structured real-world field testing with measured detection latency, battery runtime benchmarks, and false-positive evaluation.",
      "Implement offline edge caching so alert logs and last-known GPS coordinates buffer safely during intermittent GSM or Wi-Fi connectivity.",
      "Integrate weather-resistant enclosure engineering and ergonomic grip placement for extended daily mobility.",
    ],
  },
} as const;

export const QUERYTRAIL_PROJECT = {
  slug: "querytrail",
  number: "02",
  shortTitle: "QueryTrail",
  fullTitle: "QueryTrail — E-Commerce Data Engineering & Analytics Platform",
  taglineLines: ["FROM RAW DATA", "TO MEANINGFUL INSIGHTS."],
  heroTaglineLines: ["TRANSFORMING DATA.", "DELIVERING INSIGHTS."],
  year: "2026",
  projectType: "Personal Project",
  category: "Data Engineering / ETL Pipeline / SQL / Data Analytics",
  shortCategory: "DATA ENGINEERING / ETL / SQL / ANALYTICS",
  liveUrl: "https://querytrail-murex.vercel.app/",
  summary:
    "QueryTrail is an end-to-end data engineering and analytics platform designed to transform raw e-commerce datasets into structured, validated and meaningful business insights.",
  extendedDescription:
    "The platform provides CSV data ingestion, raw data exploration, ETL processing, data validation, duplicate removal, SQLite database storage, SQL exploration and interactive sales analytics.",
  overviewDescription:
    "QueryTrail demonstrates the practical application of data engineering concepts, database management, data transformation and business intelligence through a unified web-based workspace.",
  technologies: [
    "SQL",
    "SQLite",
    "ETL",
    "CSV Processing",
    "Data Cleaning",
    "Data Validation",
    "Data Transformation",
    "Data Analytics",
    "Data Visualization",
    "Vercel",
  ],
  features: [
    {
      name: "CSV Data Ingestion",
      detail:
        "Upload and preview e-commerce datasets through a drag-and-drop interface.",
    },
    {
      name: "Raw Data Explorer",
      detail:
        "Inspect and search original source records before transformation.",
    },
    {
      name: "ETL Pipeline",
      detail:
        "Extract, transform and load e-commerce data into SQLite.",
    },
    {
      name: "Data Cleaning",
      detail:
        "Standardize dates, validate values and remove duplicate records.",
    },
    {
      name: "Processed Data",
      detail:
        "Explore validated orders and calculated revenue.",
    },
    {
      name: "SQL Workspace",
      detail:
        "Dedicated interface for SQL-based data exploration.",
    },
    {
      name: "Sales Analytics",
      detail:
        "Visualize revenue trends, order volumes, customer metrics and product performance.",
    },
    {
      name: "Pipeline History",
      detail:
        "Dedicated section for tracking data processing activity.",
    },
    {
      name: "Interactive Dashboard",
      detail:
        "Present business metrics through charts, tables and KPI indicators.",
    },
    {
      name: "Dataset Management",
      detail:
        "Select and explore uploaded datasets.",
    },
  ],
  coverImage: "/images/projects/querytrail/overview.webp",
  screenshots: [
    {
      id: "analytics-dashboard",
      src: "/images/projects/querytrail/overview.webp",
      title: "01 — Analytics Dashboard",
      category: "Dashboard Overview",
      caption:
        "Overview workspace presenting sample dataset KPI indicators (₹41,199 total revenue, 417 orders, 243 customers, 15 products), daily revenue trends, and category revenue share.",
      alt: "QueryTrail Overview dashboard displaying KPI metrics, revenue trend chart, and sales by category breakdown",
    },
    {
      id: "data-ingestion",
      src: "/images/projects/querytrail/data-upload.webp",
      title: "02 — Data Ingestion",
      category: "CSV Data Upload",
      caption:
        "Drag-and-drop UTF-8 CSV upload interface with schema guidance for order_id, order_date, customer_id, product, category, quantity, and unit_price alongside sample dataset download.",
      alt: "QueryTrail CSV Data Upload screen with drag-and-drop zone and required column tags",
    },
    {
      id: "raw-data-exploration",
      src: "/images/projects/querytrail/raw-data-explorer.webp",
      title: "03 — Raw Data Exploration",
      category: "Raw Data Explorer",
      caption:
        "Searchable source table preserving raw uploaded records prior to cleaning, exposing mixed date formats (e.g., 09/22/2026 and 2026-11-29) and missing customer IDs.",
      alt: "QueryTrail Raw Data Explorer table inspecting uncleaned e-commerce source records",
    },
    {
      id: "etl-pipeline",
      src: "/images/projects/querytrail/etl-pipeline.webp",
      title: "04 — ETL Pipeline",
      category: "ETL Pipeline",
      caption:
        "Extract, Transform, and Load workflow execution panel showing completed processing of ecommerce_sample.csv with 1,000 raw records, 984 loaded, 16 duplicates removed, and 0 rejected.",
      alt: "QueryTrail ETL Pipeline execution view detailing Extract, Transform, Load steps and record counts",
    },
    {
      id: "processed-data",
      src: "/images/projects/querytrail/processed-data.webp",
      title: "05 — Processed Data",
      category: "Processed Data",
      caption:
        "Clean, validated order table with standardized ISO dates, verified customer IDs, unit prices in Indian rupees, and computed order revenue ready for SQL querying.",
      alt: "QueryTrail Processed Data table showing standardized dates, validated customer IDs, and calculated revenue",
    },
  ] satisfies ProjectScreenshot[],
  caseStudy: {
    problemStatement:
      "Raw e-commerce datasets may contain inconsistent date formats, duplicate orders, missing values and unstructured information, making accurate reporting and analysis difficult.",
    proposedSolution:
      "QueryTrail provides a centralized workspace for importing, inspecting, cleaning, transforming, storing and analyzing e-commerce data through a structured ETL workflow.",
    pipelineStages: [
      "CSV Dataset",
      "Data Ingestion",
      "Raw Data Explorer",
      "Data Cleaning & Validation",
      "ETL Pipeline",
      "SQLite Database",
      "SQL Workspace",
      "Analytics Dashboard",
    ],
    etlWorkflow: [
      {
        stage: "EXTRACT",
        subtitle: "Source Preservation",
        description:
          "Read the original CSV dataset and preserve its source records for inspection.",
      },
      {
        stage: "TRANSFORM",
        subtitle: "Standardization & Deduplication",
        description:
          "Standardize date formats, validate values, remove duplicate orders and calculate revenue.",
      },
      {
        stage: "LOAD",
        subtitle: "Relational Storage",
        description:
          "Store validated and processed orders in the SQLite database for further querying and analysis.",
      },
    ],
    demoResults: {
      disclaimer:
        "Sample dataset demonstration results observed from the uploaded ecommerce_sample.csv run. These figures demonstrate workspace functionality and do not represent commercial business performance, production benchmarks, or independently verified results.",
      pipeline: {
        rawRecords: 1000,
        loadedRecords: 984,
        duplicateRecords: 16,
        rejectedRecords: 0,
        loadedPercentage: 98.4,
      },
      analytics: [
        { label: "Total Revenue", value: 41199, prefix: "₹", formatted: "₹41,199" },
        { label: "Total Orders", value: 417, prefix: "", formatted: "417" },
        { label: "Total Customers", value: 243, prefix: "", formatted: "243" },
        { label: "Total Products", value: 15, prefix: "", formatted: "15" },
      ],
    },
    learningOutcomes: [
      "Understanding end-to-end data engineering workflows",
      "Working with structured CSV datasets",
      "Implementing ETL concepts",
      "Understanding data cleaning and validation",
      "Managing duplicate records",
      "Working with relational databases",
      "Applying SQL concepts to data exploration",
      "Calculating business metrics",
      "Presenting processed data through interactive dashboards",
    ],
    futureImprovements: [
      "Automated scheduled ETL pipelines",
      "PostgreSQL database integration",
      "API-based data ingestion",
      "Advanced data quality monitoring",
      "Cloud data storage",
      "Incremental data processing",
      "Larger dataset support",
      "Pipeline orchestration",
    ],
  },
} as const;

export const BREW_AND_BEAN_PROJECT = {
  slug: "brew-and-bean",
  number: "03",
  shortTitle: "BREW & BEAN",
  fullTitle: "BREW & BEAN — Premium Artisanal Coffee & E-Commerce Website",
  taglineLines: ["MORE THAN COFFEE.", "IT'S AN EXPERIENCE."],
  heroTaglineLines: ["CRAFTING COFFEE.", "DESIGNING EXPERIENCES."],
  year: "2026",
  projectType: "Personal Project",
  category: "Web Development / E-Commerce / UI/UX Design",
  shortCategory: "WEB DEVELOPMENT / E-COMMERCE / UI/UX",
  liveUrl: "https://brew-and-bean-seven.vercel.app/",
  summary:
    "BREW & BEAN is a premium coffee roastery website designed to deliver an immersive digital experience that combines artisanal coffee branding, modern web design and e-commerce interfaces.",
  extendedDescription:
    "The website features a cinematic landing page, interactive coffee menu, product categories, best-seller showcases, customer review interfaces, lifestyle photography galleries and online ordering interfaces.",
  overviewDescription:
    "BREW & BEAN explores how modern web development and thoughtful visual design can transform a traditional coffee brand into an engaging digital storefront. The project combines premium branding, interactive product discovery, motion design and e-commerce interfaces to create a cohesive online coffee experience.",
  technologies: [
    "Web Development",
    "E-Commerce",
    "UI/UX Design",
    "Responsive Design",
    "Motion Design",
    "Product Catalogue",
    "Interactive Components",
    "Vercel",
  ],
  verifiedStackNote:
    "Live bundle inspection confirmed Motion animations, Lucide icons, Playfair Display & Inter typography, and client-side cart state paired with Supabase order/auth integration; no third-party payment gateway is connected.",
  features: [
    {
      name: "Cinematic Landing Page",
      detail:
        "Premium hero section with oversized editorial typography, coffee imagery and animated visual elements.",
    },
    {
      name: "Interactive Coffee Menu",
      detail:
        "Organized product catalogue with category-based filtering across All Creations, Hot Coffee, Cold Coffee and Specialty Brews.",
    },
    {
      name: "Product Showcase",
      detail:
        "Coffee cards featuring product images, pricing, tasting profiles and roast intensity indicators.",
    },
    {
      name: "Best-Seller Carousel",
      detail:
        "Interactive showcase highlighting signature coffee products with origin and roast profile details.",
    },
    {
      name: "Online Ordering Interface",
      detail:
        "Product ordering flow with Quick Add controls, slide-over shopping bag drawer, and delivery details form.",
    },
    {
      name: "Sign-In Interface",
      detail:
        "Customer account access modal interface for returning coffee patrons.",
    },
    {
      name: "Customer Reviews",
      detail:
        "Interactive testimonial presentation with star ratings and carousel navigation.",
    },
    {
      name: "Lifestyle Gallery",
      detail:
        "Visually engaging coffee preparation, latte art, and roastery photography grid.",
    },
    {
      name: "Brand Storytelling",
      detail:
        "Editorial sections communicating the artisanal roastery identity and heritage.",
    },
    {
      name: "Motion Design",
      detail:
        "Smooth transitions, hover interactions, and animated visual accents powered by Motion.",
    },
    {
      name: "Responsive Design",
      detail:
        "Layouts structured cleanly across desktop, tablet, and mobile devices.",
    },
  ],
  coverImage: "/images/projects/brew-and-bean/hero.webp",
  screenshots: [
    {
      id: "landing-page",
      src: "/images/projects/brew-and-bean/hero.webp",
      title: "01 — Cinematic Landing Page",
      category: "Hero / Landing Page",
      caption:
        "Artisanal espresso-toned hero pairing oversized Playfair Display serif typography with a featured Caramel Macchiato Quick Add card and menu CTAs.",
      alt: "BREW & BEAN landing page featuring MORE THAN COFFEE IT'S AN EXPERIENCE heading and coffee photography",
    },
    {
      id: "coffee-menu",
      src: "/images/projects/brew-and-bean/coffee-menu.webp",
      title: "02 — Interactive Coffee Menu",
      category: "Coffee Menu",
      caption:
        "Filterable product catalogue on warm ivory surfaces with All Creations, Hot Coffee, Cold Coffee, and Specialty Brews pills, pricing, tasting notes, and roast intensity.",
      alt: "BREW & BEAN interactive coffee menu displaying Espresso, Americano, Cappuccino, and Cafe Latte product cards",
    },
    {
      id: "best-sellers",
      src: "/images/projects/brew-and-bean/best-sellers.webp",
      title: "03 — Best-Seller Showcase",
      category: "Best-Seller Carousel",
      caption:
        "Signature Caramel Macchiato carousel card highlighting Ethiopian Yirgacheffe & Colombian Supremo origin notes, Medium Dark roast profile, pricing, and Order Now control.",
      alt: "BREW & BEAN best-seller showcase featuring Caramel Macchiato carousel slide",
    },
    {
      id: "customer-reviews",
      src: "/images/projects/brew-and-bean/customer-reviews.webp",
      title: "04 — Customer Reviews",
      category: "Customer Reviews",
      caption:
        "Testimonial carousel presenting demonstration patron quotes, five-star rating indicators, and prev/next navigation controls.",
      alt: "BREW & BEAN customer reviews carousel displaying testimonial quote and rating",
    },
    {
      id: "lifestyle-gallery",
      src: "/images/projects/brew-and-bean/lifestyle-gallery.webp",
      title: "05 — Lifestyle Gallery",
      category: "Lifestyle Gallery",
      caption:
        "Visual atmosphere gallery highlighting latte art pours, pour-over brewing techniques, and warm cafe storytelling photography.",
      alt: "BREW & BEAN lifestyle gallery showing latte art cups and pour-over coffee preparation",
    },
  ] satisfies ProjectScreenshot[],
  caseStudy: {
    designChallenge:
      "Design a visually distinctive coffee website that communicates artisanal quality while making product discovery, menu navigation and online ordering interfaces intuitive and accessible.",
    proposedSolution:
      "Create an immersive digital storefront that combines editorial typography, warm coffee-inspired colours, premium photography, interactive product cards and smooth motion effects. Maintain a consistent brand identity throughout the website while prioritizing usability and responsive layouts.",
    visualIdentity: {
      swatches: [
        { name: "Deep Espresso Brown", hex: "#190D08", usage: "Primary dark hero & carousel canvas" },
        { name: "Roasted Mocha Surface", hex: "#24150F", usage: "Elevated cards & narrative panels" },
        { name: "Warm Ivory Surface", hex: "#FFFDF8", usage: "Menu catalogue & light editorial sections" },
        { name: "Cream Parchment", hex: "#F5EBDD", usage: "Light surface accents & warm body ink" },
        { name: "Caramel Gold Accent", hex: "#B87945", usage: "Primary CTAs, pricing badges & roast tags" },
      ],
      typography: [
        { role: "Display Typography", family: "Playfair Display", style: "Editorial serif headings with italic contrast" },
        { role: "Body Typography", family: "Inter", style: "Clean, legible UI & product descriptions" },
      ],
      characteristics: [
        "Deep espresso brown backgrounds",
        "Warm ivory surfaces",
        "Caramel gold accents",
        "Premium serif display typography",
        "Clean and readable body typography",
        "Editorial layouts",
        "High-quality coffee photography",
        "Rounded product cards",
        "Subtle shadows and borders",
        "Refined motion effects",
      ],
    },
    userJourney: [
      "Landing Page",
      "Explore Coffee Menu",
      "Filter Products",
      "Discover Coffee",
      "Quick Add / Order Interface",
      "Shopping Cart Interface",
    ],
    featureShowcases: [
      {
        number: "01",
        title: "Immersive Landing Experience",
        description:
          "Showcases the cinematic hero section, oversized serif typography, warm espresso visual identity, coffee imagery, and prominent calls to action.",
        details: ["Oversized Playfair Display headline", "Caramel Macchiato Quick Add card", "Explore Our Menu & Order CTAs"],
        screenshotIndex: 0,
      },
      {
        number: "02",
        title: "Interactive Product Discovery",
        description:
          "Showcases the coffee menu with category filters across All Creations, Hot Coffee, Cold Coffee, and Specialty Brews alongside pricing, tasting profiles, and roast intensity indicators.",
        details: ["All Creations", "Hot Coffee", "Cold Coffee", "Specialty Brews"],
        screenshotIndex: 1,
      },
      {
        number: "03",
        title: "Signature Coffee Showcase",
        description:
          "Displays the best-seller carousel featuring signature products, product descriptions, coffee origins, roast profiles, and ordering controls.",
        details: ["Origin & estate details", "Roast profile indicator", "Slide controls & Order Now button"],
        screenshotIndex: 2,
      },
      {
        number: "04",
        title: "Customer Experience",
        description:
          "Showcases the testimonial interface, star rating presentation, and review carousel design. Displayed customer names, ratings, and statistics serve as demonstration storefront content.",
        details: ["Demonstration testimonial copy", "Rating presentation", "Carousel navigation"],
        screenshotIndex: 3,
      },
      {
        number: "05",
        title: "Visual Brand Storytelling",
        description:
          "Showcases the lifestyle gallery featuring coffee preparation, latte art, pour-over brewing techniques, and roastery-inspired photography.",
        details: ["Latte art photography", "Pour-over craft", "Warm editorial gallery grid"],
        screenshotIndex: 4,
      },
    ],
    learningOutcomes: [
      "Building visually engaging websites",
      "Understanding e-commerce interface design",
      "Creating consistent visual branding",
      "Developing responsive website layouts",
      "Designing interactive product catalogues",
      "Understanding component-based website architecture",
      "Implementing motion and micro-interactions",
      "Improving user experience and navigation",
      "Organizing visual content effectively",
      "Deploying web projects using Vercel",
    ],
    futureImprovements: [
      "Secure customer authentication",
      "Database-driven product management",
      "Persistent shopping cart",
      "Secure payment gateway integration",
      "Order tracking system",
      "Customer order history",
      "Administrative dashboard",
      "Inventory management",
      "Personalized coffee recommendations",
      "Advanced e-commerce analytics",
    ],
  },
} as const;
