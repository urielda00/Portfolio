export type ProjectLink = {
	label: string;
	url: string;
};

export type ProjectImage = {
	src: string;
	alt: string;
	fit?: "cover" | "contain";
};

export type Project = {
	slug: string;
	title: string;
	shortDescription: string;
	fullDescription: string;
	status: "Live" | "Private" | "Code Only" | "Prototype" | "Collaborative";
	featured: boolean;
	year: string;
	role: string;
	stack: string[];
	highlights: string[];
	links: ProjectLink[];
	images: ProjectImage[];
};

export const projects: Project[] = [
	{
		slug: "lab-booker",
		title: "Lab Booker",
		shortDescription:
			"A production lab reservation platform I rebuilt from the ground up at Azrieli College of Engineering, replacing an unstable AI-generated codebase with a production-ready system integrated with additional college services and currently serving ~180 users.",
		fullDescription:
			"A production lab reservation platform I rebuilt from the ground up at Azrieli College of Engineering, replacing an unstable AI-generated codebase with a production-ready system integrated with additional college services and currently serving ~180 users.",
		status: "Private",
		featured: true,
		year: "2026",
		role: "End-to-end ownership - architecture redesign, backend, frontend, authentication, scheduling workflows, deployment and production operations",
		stack: ["MERN", "Redis", "Docker", "Automation", "Node.js", "React", "MongoDB"],
		highlights: [
			"Rebuilt the platform from the ground up and deployed it to production",
			"Integrated with existing college systems",
			"Designed authentication, permissions and scheduling workflows",
			"Ongoing production ownership and feature development",
		],
		links: [{ label: "live(private)", url: "http://lb.jce.ac/" }],
		images: [
			{
				src: "/images/projects/lab-booker.png",
				alt: "Lab Booker dashboard screenshot",
			},
		],
	},
	{
		slug: "practit",
		title: "PractIt",
		shortDescription:
			"Founded, built, and launched PractIt, a live EdTech platform for English vocabulary learning, combining interactive practice, AI-powered personalization, and progress tracking.",
		fullDescription:
			"PractIt is an independent EdTech product I founded and developed from concept to production. I lead its product strategy, system architecture, development, and ongoing operations. The platform offers interactive vocabulary games, structured learning programs, AI-generated personal vocabulary lists, progress tracking, secure authentication, payment integration, and administrative management. Built with a modern full-stack architecture and deployed on secured, Dockerized cloud infrastructure with automated testing and CI/CD.",
		status: "Live",
		featured: true,
		year: "2026",
		role: "Founder & Product Owner - Product Strategy, Architecture, Development & Operations",
		stack: [
			"React",
			"TypeScript",
			"Node.js",
			"Express",
			"MongoDB",
			"Docker",
			"Ubuntu Server",
			"OpenAI API",
			"GitHub Actions",
			"CI/CD",
		],
		highlights: [
			"Founded and launched an independent EdTech product",
			"Led product strategy, UX/UI, architecture, and development",
			"Built interactive vocabulary games and learning programs",
			"Integrated OpenAI for personalized vocabulary generation",
			"Implemented authentication, RBAC, payments, and admin systems",
			"Designed and deployed Dockerized cloud infrastructure",
			"Implemented automated testing and CI/CD pipelines",
			"Managed production security, monitoring, and operations",
		],
		links: [{ label: "Live Site", url: "https://practit.app/" }],
		images: [
			{
				src: "/images/projects/practitHome.png",
				alt: "PractIt learning platform home page",
			},
			{
				src: "/images/projects/practit2.png",
				alt: "PractIt student learning dashboard",
			},
		],
	},
	{
		slug: "ai-order-processing-automation",
		title: "AI Order Processing Automation",
		shortDescription:
			"A production AI-powered business workflow that replaced a manual email-to-order process with automated classification, document extraction, structured data processing and human review.",
		fullDescription:
			"A production AI-powered business workflow that replaced a manual email-to-order process with automated classification, document extraction, structured data processing and human review.",
		status: "Private",
		featured: true,
		year: "2026",
		role:
			"End-to-end automation design - workflow architecture, AI integration, structured data extraction, database integration and exception handling",
		stack: [
			"Make",
			"OpenAI API",
			"Gmail",
			"Supabase",
			"AI Automation",
			"Structured Data",
		],
		highlights: [
			"Automates the flow from incoming business email to structured order data",
			"Uses AI to classify messages and extract structured information from emails and supported documents",
			"Includes human-in-the-loop review, validation, error monitoring and exception handling",
		],
		links: [],
		images: [
			{
				src: "/images/projects/make1.png",
				alt: "AI order-processing workflow in Make",
			},
			{
				src: "/images/projects/make2.png",
				alt: "Make workflow integrating Gmail, OpenAI and Supabase",
			},
		],
	},
	{
		slug: "shopme",
		title: "SHOPME",
		shortDescription:
			"A full-stack MERN e-commerce platform built as a large-scale personal project and continuously refined over time.",
		fullDescription:
			"SHOPME is an end-to-end e-commerce platform built with a separated client-server architecture, a modern SPA frontend, and a secure REST API backend. It includes customer flows, admin tools, authentication, cart synchronization, Docker-based development, and a growing testing strategy. The project started as a self-built system developed over several months before AI tools became part of the workflow, and later evolved through ongoing upgrades and refinements.",
		status: "Live",
		featured: false,
		year: "2026",
		role: "Full ownership - architecture, backend, frontend, planning, implementation",
		stack: [
			"React",
			"Vite",
			"TypeScript",
			"Redux Toolkit",
			"Node.js",
			"Express.js",
			"MongoDB",
			"Docker",
			"JWT",
			"Jest",
			"Supertest",
		],
		highlights: [
			"Built as a large independent project over several months",
			"Client-server separation with modular architecture",
			"End-to-end e-commerce flows for customers and admins",
			"Admin panel with product CRUD and operational flows",
			"JWT auth, password reset, and role-based access control",
			"Dockerized full-stack environment with backend testing",
		],
		links: [
			{ label: "Live Site", url: "https://shopme26.netlify.app/" },
			{ label: "GitHub", url: "https://github.com/urielda00/shopme26" },
		],
		images: [
			{
				src: "/images/projects/shopme.png",
				alt: "SHOPME storefront screenshot",
			},
			{
				src: "/images/projects/shopme2.png",
				alt: "SHOPME admin panel screenshot",
			},
		],
	},
	{
		slug: "eventlife",
		title: "EventLife",
		shortDescription:
			"A collaborative full-stack event planning platform built with Java, Spring Boot, and PostgreSQL.",
		fullDescription:
			"EventLife is a collaborative full-stack project focused on event creation, participant management, and item coordination. The backend exposes a clean REST API secured with JWT authentication and documented with Swagger. The project reflects teamwork, API design, and structured backend development using Java and Spring Boot.",
		status: "Collaborative",
		featured: false,
		year: "2025",
		role: "Collaborative development, product structure, frontend contribution, integration",
		stack: [
			"Java 21",
			"Spring Boot 3",
			"Spring Security",
			"JWT",
			"PostgreSQL",
			"Supabase",
			"Swagger",
			"Maven",
			"JavaScript",
		],
		highlights: [
			"REST API for users, events, participants, and items",
			"JWT-based authentication and secure password hashing",
			"Swagger documentation for testing and integration",
			"Built collaboratively as a full-stack team project",
		],
		links: [{ label: "GitHub", url: "https://github.com/orgs/EventLife123/repositories" }],
		images: [
			{
				src: "/images/projects/eventlife.png",
				alt: "EventLife project screenshot",
			},
		],
	},
	{
		slug: "geekcon-kaparot",
		title: "Geekcon 2025 (Hackathon)",
		shortDescription:
			"An AI-powered interactive art installation combining computer vision, hardware control, and real-time ritual storytelling.",
		fullDescription:
			"Built for Geekcon 2025, Kaparot is an interactive installation inspired by the traditional ritual and reimagined through AI, hardware, and live participant interaction. The system combines face analysis, gesture recognition, generated questions, personalized scoring, audio playback, session logging, and Arduino-controlled physical behavior. It was created as a hackathon-style project with strong experimentation, systems integration, and fast execution.",
		status: "Code Only",
		featured: false,
		year: "2025",
		role: "AI integration, software architecture, experimentation, rapid execution",
		stack: [
			"Python",
			"OpenAI",
			"OpenCV",
			"MediaPipe",
			"Arduino",
			"Pygame",
			"Async Processing",
			"JSON",
		],
		highlights: [
			"Interactive AI ritual system built for Geekcon",
			"Real-time face and gesture analysis",
			"OpenAI-generated questions, scoring, and sermon output",
			"Hardware integration with Arduino, servo motor, and LEDs",
			"Audio playback, session recording, and data logging",
		],
		links: [{ label: "GitHub", url: "https://github.com/urielda00/geekon2025" }],
		images: [
			{
				src: "/images/projects/geekcon.png",
				alt: "Geekon vision",
			},
		],
	},
	{
		slug: "chaos-to-sprint",
		title: "Chaos to Sprint",
		shortDescription:
			"An AI-powered execution planner that turns messy meeting transcripts into structured sprint-ready action plans.",
		fullDescription:
			"Chaos to Sprint is a full-stack AI demo product that analyzes raw meeting transcripts from tools like Zoom, Google Meet, Teams, or Otter and converts them into a structured execution dashboard. The system extracts key decisions, action items, owners, priorities, risks, open questions, suggested GitHub issues, team update messages, and next best steps. It includes a React frontend, a Python FastAPI backend, server-side OpenAI integration, structured JSON output, backend validation, safety screening, and prompt-injection guardrails.",
		status: "Live",
		featured: false,
		year: "2026",
		role: "Full-stack AI product development - frontend, backend, prompt design, deployment, and product polish",
		stack: [
	"React",
	"TypeScript",
	"Python",
	"FastAPI",
	"OpenAI API",
	"OpenAI Moderation API",
	"Pydantic",
	"Structured JSON Outputs",
	"REST API",
	"Render",
	"Netlify",
],
		highlights: [
			"Built as a focused AI-first product demo from idea to live deployment",
			"Converts messy meeting transcripts into sprint-ready execution plans",
			"Generates decisions, action items, owners, risks, GitHub issues, and team updates",
			"Uses server-side OpenAI integration with structured output validation",
			"Includes safety screening and prompt-injection guardrails for untrusted transcript input",
			"Deployed with separate frontend and backend services using Netlify and Render",
		],
		links: [
			{ label: "Live Site", url: "https://chaos-to-sprint-uriel-dahan.netlify.app/" },
			{ label: "GitHub", url: "https://github.com/urielda00/chaos-to-sprint" },
		],
		images: [
			{
				src: "/images/projects/chaos-to-sprint.png",
				alt: "Chaos to Sprint AI execution planner screenshot",
			},
		],
	},
	{
		slug: "talia-travels",
		title: "Talia Travels",
		shortDescription:
			"A CMS-driven travel platform built for a real client, allowing trip content, pricing, dates, media and registration flows to be managed without changing code.",
		fullDescription:
			"Talia Travels is a custom client content platform built around a React frontend and Sanity CMS. I designed and implemented both the customer-facing experience and the structured content system behind it, allowing the client to independently manage active trip details, dates, pricing, itinerary content, media, FAQs, testimonials and site information. The platform also includes registration flows integrated with Netlify Forms and is deployed as a responsive RTL production website.",
		status: "Live",
		featured: false,
		year: "2026",
		role: "Full-stack client delivery - frontend architecture, CMS integration, content modeling, deployment and client-managed workflows",
		stack: [
			"React",
			"TypeScript",
			"Sanity CMS",
			"Netlify",
			"Netlify Forms",
			"Responsive RTL",
		],
		highlights: [
			"Built and delivered for a real client",
			"Sanity CMS allows the client to manage and publish content independently",
			"Structured trip data for dates, pricing, itinerary, media, FAQs and testimonials",
			"Dynamic frontend driven by CMS content rather than hardcoded trip data",
			"Integrated registration flows using Netlify Forms",
			"Responsive RTL production deployment",
		],
		links: [],
		images: [
			{
				src: "/images/projects/tal1.png",
				alt: "Talia Travels website screenshot",
			},
			{
				src: "/images/projects/tal2.png",
				alt: "Talia Travels trip details screenshot",
			},
		],
	},
	{
		slug: "globalcart",
		title: "GlobalCart",
		shortDescription:
			"An AI-powered customer support automation platform for e-commerce, built with FastAPI, React, MongoDB, and multi-agent workflows with deterministic guardrails.",
		fullDescription:
			"GlobalCart is an AI-driven e-commerce support and operations platform that analyzes customer requests, coordinates specialized agents, applies deterministic business guardrails, and produces structured resolutions with audit history and fallback behavior.",
		status: "Live",
		featured: false,
		year: "2026",
		role: "Full-stack development, AI workflow architecture, deployment and production operations",
		stack: [
			"FastAPI",
			"React",
			"MongoDB",
			"Multi-agent AI",
			"Docker",
			"Cloudflare Tunnel",
			"Netlify",
		],
		highlights: [
			"Coordinates specialized agents with deterministic business guardrails",
			"Produces structured tool actions and auditable resolutions",
			"Includes fallback behavior for production reliability",
			"Deployed with Docker on a HomeLab backend and Netlify frontend",
		],
		links: [
			{ label: "Live Site", url: "https://globalcart-uriel-dahan.netlify.app/" },
		],
		images: [
			{
				src: "/images/projects/globalcart.png",
				alt: "GlobalCart customer support resolution dashboard",
				fit: "contain",
			},
		],
	},
	{
		slug: "cards-game",
		title: "Cards Game",
		shortDescription:
			"A MERN flashcard and memory-learning app built from a real personal need around English study workflows.",
		fullDescription:
			"Cards Game is a full-stack study application for creating and reviewing word lists with flashcards and related memory-oriented flows. It was built from a real-world need tied to English course study and includes both frontend and backend functionality. The project also supports AI-assisted bulk content preparation for adding word lists efficiently.",
		status: "Live",
		featured: false,
		year: "2026",
		role: "Full-stack development, problem solving, product thinking",
		stack: ["MongoDB", "Express.js", "React", "Node.js", "JavaScript"],
		highlights: [
			"Built from a real user need",
			"Custom word-list and flashcard flows",
			"Client-server setup with separate environments",
			"AI-assisted bulk content formatting workflow",
		],
		links: [
			{ label: "Live Site", url: "https://cards-gamee.netlify.app/" },
			{ label: "GitHub", url: "https://github.com/urielda00/cards-game" },
		],
		images: [
			{
				src: "/images/projects/cards-game-1.png",
				alt: "Cards Game screenshot",
			},
		],
	},
	{
		slug: "image-to-pdf",
		title: "Image to PDF",
		shortDescription:
			"A practical browser-based tool for converting images into A4 PDF files entirely on the client side.",
		fullDescription:
			"Image to PDF is a lightweight utility project built from a real need. It allows users to upload an image, preview it, assign a custom filename, and export it as an A4 PDF - all locally in the browser without sending files to a server. The project emphasizes simplicity, privacy, and practical usefulness.",
		status: "Live",
		featured: false,
		year: "2025",
		role: "Development, product thinking, utility-focused implementation",
		stack: ["HTML", "CSS", "JavaScript", "Client-side PDF processing"],
		highlights: [
			"Fully client-side image-to-PDF conversion",
			"No server required and no file upload risk",
			"Supports multiple image formats",
			"Built from a practical real-world need",
		],
		links: [
			{ label: "Live Site", url: "https://harmonious-mochi-d102df.netlify.app/" },
			{ label: "GitHub", url: "https://github.com/urielda00/img-to-pdf" },
		],
		images: [
			{
				src: "/images/projects/image-to-pdf-1.png",
				alt: "Image to PDF screenshot",
			},
		],
	},
	{
		slug: "landing-page",
		title: "Sample Landing Page",
		shortDescription:
			"A sample React-based landing page project focused on clean structure and presentation.",
		fullDescription:
			"A lightweight frontend project built as a sample landing page using React. It serves as a smaller showcase item that highlights implementation clarity, layout work, and delivery of a polished single-page experience.",
		status: "Live",
		featured: false,
		year: "2024",
		role: "Frontend implementation",
		stack: ["React", "JavaScript", "CSS"],
		highlights: [
			"Clean single-page implementation",
			"Focused presentation project",
			"Good supporting portfolio piece",
		],
		links: [
			{ label: "Live Site", url: "https://curious-alpaca-414f68.netlify.app/" },
			{ label: "GitHub", url: "https://github.com/urielda00/Sample-Landing-Page-2" },
		],
		images: [
			{
				src: "/images/projects/landing-page-1.png",
				alt: "Landing page screenshot",
			},
		],
	},
	{
		slug: "previous-personal-website",
		title: "Previous Personal Website",
		shortDescription:
			"A personal website built to present my profile, background, and projects in a clean and structured way.",
		fullDescription:
			"A personal portfolio website built with React, MUI, and TypeScript. The project was created to present my background and work in a clear way, with focus on clean structure, reusable components, and a polished personal web presence.",
		status: "Live",
		featured: false,
		year: "2024",
		role: "Personal project, frontend implementation, structure and presentation",
		stack: ["React.js", "MUI", "TypeScript"],
		highlights: [
			"Built as a personal presentation website",
			"Focused on clean structure and reusable UI components",
			"Created to showcase profile, projects, and background",
		],
		links: [
			{ label: "Live Site", url: "https://shiny-scone-983945.netlify.app/" },
			{ label: "GitHub", url: "https://github.com/urielda00/Personal-Portfolio-Website" },
		],
		images: [
			{
				src: "/images/projects/previous-personal-website.png",
				alt: "Previous personal website screenshot",
			},
		],
	},
];
