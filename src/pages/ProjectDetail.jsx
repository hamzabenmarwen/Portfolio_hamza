import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const ProjectDetail = () => {
  const { id } = useParams()

  const projects = {
    'rag-university-assistant': {
      title: 'RAG University Assistant',
      category: 'Hybrid RAG & Document Intelligence Platform',
      year: '2026',
      client: 'Personal Project',
      role: 'AI & Full-Stack Developer',
      duration: 'Completed',
      description: 'A multilingual university AI assistant built with Clean Architecture FastAPI, combining Hybrid Retrieval (Dense FAISS + Sparse Okapi BM25 via Reciprocal Rank Fusion), per-session PDF Document RAG, calibrated intent classification, and an active learning feedback loop.',
      longDescription: `RAG University Assistant is a production-oriented multilingual AI assistant designed with Clean Architecture across domain, application, infrastructure, and presentation layers inside a FastAPI web application.

Key features include:
• Hybrid Retrieval (Dense + Sparse + RRF): Encodes 1,112 FAQ entries (~5,500 utterances) using multilingual-MiniLM-L12-v2 in a persisted FAISS IndexFlatIP index, fused with accent-normalized Okapi BM25 via Reciprocal Rank Fusion (RRF) and optional CrossEncoder reranking.
• Per-Chat PDF Document RAG: Extracts uploaded PDFs page-by-page with PyMuPDF into overlapping chunks, embeds them into an isolated per-session FAISS index, and cites sources with page numbers.
• 3-Tier Semantic Confidence Routing: Routes queries between direct_faq (verified instant answers), hybrid_rag / pdf_rag (grounded LLM generation via Google Gemini, Hugging Face Inference, or offline extractive RAG), and an out-of-domain guardrail.
• Balanced Intent Classification: Trains a class-weighted TF-IDF + Logistic Regression classifier across 14 categories (0.9044 Weighted F1 on 5-fold stratified CV).
• Feedback & Active Learning Loop: Collects user ratings and guardrail-rejected queries in JSONL, visualized on a /feedback dashboard and exportable for knowledge base expansion.
• Offline Benchmark & Testing: Zero-leakage evaluation reaching 73.25% Recall@5 and 0.5845 MRR@5 with Hybrid RRF, backed by an isolated pytest suite and Docker Compose setup.`,
      technologies: ['Python', 'FastAPI', 'FAISS', 'Okapi BM25', 'Sentence-Transformers', 'PyMuPDF', 'scikit-learn', 'Gemini API', 'Docker', 'pytest'],
      images: [
        '/assistant-main.jpg',
      ],
      video: null,
      liveUrl: null,
      githubUrl: 'https://github.com/hamzabenmarwen/rag-university-assistant',
      color: '#4a9eff',
    },
    'assiette-gourmande': {
      title: 'Assiette Gourmande',
      category: 'Smart Catering Platform (Master PFE)',
      year: '2026',
      client: 'Assiette Gourmande Sfaxienne',
      role: 'Full-Stack Developer',
      duration: '5 months',
      description: 'An intelligent microservices platform featuring a RAG chatbot, Prophet demand forecasting, meal recommendation, kitchen OCR, and kitchen optimization.',
      longDescription: `Assiette Gourmande is a smart catering platform that brings cutting-edge artificial intelligence to restaurant and Traiteur management. The system is split into 6 decoupled microservices built using Node.js/Express and FastAPI, coordinating across 4 PostgreSQL databases.

Key features include:
• Intelligent AI Chatbot: Built using a RAG architecture with LangChain, FAISS vector store, and Gemini API to assist customers with orders and menus.
• Demand Forecasting: Implemented using Facebook Prophet to predict order quantities and raw material needs.
• Meal Recommendation: Personalized dish suggestions based on historical user choices.
• Kitchen OCR: Scans and processes invoice/receipt data automatically.
• Kitchen Optimization: Custom algorithms to schedule and optimize chef workloads.
• Socket.IO integration: Enables real-time coordination between frontend and backend services.
• Payment Portal: Integrates Tunisia's local payment gateway Flouci.`,
      technologies: ['React', 'Node.js', 'FastAPI', 'PostgreSQL', 'LangChain', 'FAISS', 'Gemini API', 'Prophet', 'Socket.io', 'Flouci'],
      images: [
        '/assiette-main.jpg',
        '/assiette-2.jpg',
        '/assiette-3.jpg',
      ],
      video: null,
      liveUrl: null,
      githubUrl: 'https://github.com/hamzabenmarwen',
      color: '#c9a227',
    },
    'mon-cabinet': {
      title: 'Mon Cabinet',
      category: 'Medical Management App (Licence PFE)',
      year: '2024',
      client: 'IT GATE',
      role: 'Full Stack Developer',
      duration: '4 months',
      description: 'A comprehensive MERN stack platform for managing medical practices, featuring role-based access control, patient history management, appointment scheduling, and real-time notifications.',
      longDescription: `Mon Cabinet is a full-featured medical office management system designed to streamline healthcare administration. The platform enables medical professionals to efficiently manage their practice, from patient appointments to medical records.

Key features include:
• Patient management with complete medical history
• Appointment scheduling with calendar integration
• Role-based access control (RBAC) for doctors, nurses, and administrators
• Real-time notifications for upcoming appointments
• Secure document storage for medical records
• Analytics dashboard for practice insights`,
      technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'JWT', 'Socket.io'],
      images: [
        '/cabinet-main.jpg',
        '/cabinet-2.jpg',
        '/cabinet-3.jpg',
      ],
      video: null,
      liveUrl: null,
      githubUrl: 'https://github.com/hamzabenmarwen',
      color: '#4a9eff',
    },
    'service-apv': {
      title: 'Service APV',
      category: 'After-Sales Service Application',
      year: '2025',
      client: 'Academic Project',
      role: 'Microservices Developer',
      duration: '3 months',
      description: 'A containerized microservices application for managing after-sales services, featuring ticket tracking, service dashboards, technician scheduling, and API Gateway routing.',
      longDescription: `Service APV is an end-to-end after-sales service management system built using .NET Core microservices architecture. It allows companies to track and resolve customer service requests, manage spare parts, and allocate field technicians.

Key features include:
• 4 containerized microservices (.NET Core)
• API Gateway routing for unified endpoint access
• SQL Server database per microservice
• Frontend React dashboard with real-time updates via SignalR
• Dockerized deployment for local and cloud environments`,
      technologies: ['.NET Core', 'React', 'Docker', 'SQL Server', 'SignalR', 'Entity Framework'],
      images: [
        '/apv-main.jpg',
        '/apv-2.jpg',
        '/apv-3.jpg',
      ],
      video: null,
      liveUrl: null,
      githubUrl: 'https://github.com/hamzabenmarwen',
      color: '#ff6b6b',
    },
    'gestion-ventes': {
      title: 'Gestion des Ventes',
      category: 'Sales Management System',
      year: '2025',
      client: 'Academic Project',
      role: 'Microservices Developer',
      duration: '2 months',
      description: 'A containerized microservices platform for sales management, featuring inventory tracking, checkout, sales analytics, and Docker-compose orchestration.',
      longDescription: `This sales management platform is structured around a Spring Boot microservices backend and an Angular frontend. It supports modern retail workflows by tracking stock levels, processing orders, and generating sales statistics.

Key features include:
• 3 microservices conteneurisés using Spring Boot
• PostgreSQL databases for reliable transactions
• Angular responsive interface for storefront and administration
• Docker-compose configurations for orchestrating services`,
      technologies: ['Spring Boot', 'Angular', 'Docker', 'PostgreSQL', 'Java', 'REST APIs'],
      images: [
        '/ventes-main.jpg',
        '/ventes-2.jpg',
        '/ventes-3.jpg',
      ],
      video: null,
      liveUrl: null,
      githubUrl: 'https://github.com/hamzabenmarwen',
      color: '#50c878',
    },
    'portfolio': {
      title: '3D Portfolio',
      category: 'Personal Portfolio',
      year: '2025',
      client: 'Personal Project',
      role: 'Designer & Developer',
      duration: 'Ongoing',
      description: 'An interactive, responsive 3D developer portfolio featuring smooth page transitions, custom cursors, a music player, and beautiful canvas animations.',
      longDescription: `This portfolio website showcases my work, skills, and professional experiences. Built with modern technologies and a focus on premium animations, it provides an immersive browsing experience.

Key features include:
• React Three Fiber (R3F) and Three.js canvas backgrounds
• Smooth page transitions and scroll animations (Framer Motion, Lenis)
• Dark mode design system with refined gold/black colors
• Interactive background music player
• EmailJS contact form integration`,
      technologies: ['React', 'Three.js', 'Framer Motion', 'Tailwind CSS', 'Vite', 'EmailJS'],
      images: [
        '/portfolio-main.jpg',
        '/portfolio-2.jpg',
        '/portfolio-3.jpg',
      ],
      video: null,
      liveUrl: 'https://hamzabenmarwen.github.io/Portfolio_hamza/',
      githubUrl: 'https://github.com/hamzabenmarwen/Portfolio_hamza',
      color: '#c9a227',
    },
    'quiz-mobile': {
      title: 'Quiz Mobile',
      category: 'Biometric Mobile Application',
      year: '2024',
      client: 'Academic Project',
      role: 'Mobile Developer',
      duration: '2 months',
      description: 'An educational quiz mobile app featuring biometric authentication via face recognition utilizing ML Kit and Firebase backend services.',
      longDescription: `Quiz Mobile is a cross-platform mobile application built using Flutter. The application provides an engaging educational quiz experience with enhanced security measures.

Key features include:
• Biometric login via face recognition (ML Kit)
• Firebase authentication and real-time database
• Responsive, gamified mobile UI
• Performance analytics and scoreboard tables`,
      technologies: ['Flutter', 'ML Kit', 'Firebase', 'Dart', 'Mobile Authentication'],
      images: [
        '/quiz-main.jpg',
        '/quiz-2.jpg',
        '/quiz-3.jpg',
      ],
      video: null,
      liveUrl: null,
      githubUrl: 'https://github.com/hamzabenmarwen',
      color: '#ff6b6b',
    },
    'gestion-bibliotheque': {
      title: 'Gestion de Bibliothèque',
      category: 'Library Management System',
      year: '2024',
      client: 'Academic Project',
      role: 'Backend Developer',
      duration: '2 months',
      description: 'A library management platform based on Symfony MVC architecture, featuring inventory controls, member registrations, and borrowing logs.',
      longDescription: `This project provides an intuitive web platform for libraries to manage book collections, catalog directories, track borrow transactions, and manage user memberships.

Key features include:
• Symfony Framework with MVC architecture
• MySQL database storage and queries
• Book loan tracking, return scheduling, and email alerts
• Role-based login for librarians and library members`,
      technologies: ['Symfony', 'PHP', 'MySQL', 'Doctrine ORM', 'Twig'],
      images: [
        '/biblio-main.jpg',
        '/biblio-2.jpg',
        '/biblio-3.jpg',
      ],
      video: null,
      liveUrl: null,
      githubUrl: 'https://github.com/hamzabenmarwen',
      color: '#4a9eff',
    },
    'hr-platform': {
      title: 'HR Platform',
      category: 'Enterprise HR System',
      year: '2023',
      client: 'Ciments Jbel Oust',
      role: 'Web Developer',
      duration: '1 month',
      description: 'A human resources administration platform for employee directories, attendance records, secure authentication, and leaves approval logs.',
      longDescription: `Developed during my improvement internship at Ciments Jbel Oust, this HR management platform modernizes human resources workflows by digitizing employee leave requests, approvals, profiles, and attendance logging.

Key features include:
• Employee directories with profiles and details
• Attendance registration and tracking
• Leave requests workflow and approvals logging
• Secure role-based credentials (HR Managers, Employees)`,
      technologies: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS', 'Alpine.js'],
      images: [
        '/hr-main.jpg',
        '/hr-2.jpg',
        '/hr-3.jpg',
      ],
      video: null,
      liveUrl: null,
      githubUrl: 'https://github.com/hamzabenmarwen',
      color: '#50c878',
    },
  }

  const project = projects[id]

  if (!project) {
    return (
      <main className="min-h-screen bg-black pt-32 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl text-white mb-4">Project not found</h1>
          <Link to="/work" className="text-[#c9a227] hover:underline">
            Back to Work
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-black pt-32 pb-20">
      <div className="container-custom">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <Link 
            to="/work"
            className="inline-flex items-center gap-3 text-[#888] hover:text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Back to Work</span>
          </Link>
        </motion.div>

        {/* Project Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          className="mb-16"
        >
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="text-[#555] text-sm uppercase tracking-wider">{project.category}</span>
            <span className="text-[#333]">•</span>
            <span className="text-[#555] text-sm">{project.year}</span>
          </div>
          
          <h1 
            className="text-5xl md:text-6xl lg:text-8xl font-light text-white mb-8"
            style={{ fontFamily: "'Playfair Display', serif", color: project.color }}
          >
            {project.title}
          </h1>
          
          <p className="text-[#888] text-xl max-w-3xl leading-relaxed">
            {project.description}
          </p>
        </motion.div>

        {/* Project Info Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 py-8 border-y border-[#222]"
        >
          <div>
            <p className="text-[#555] text-sm uppercase tracking-wider mb-2">Client</p>
            <p className="text-white text-lg">{project.client}</p>
          </div>
          <div>
            <p className="text-[#555] text-sm uppercase tracking-wider mb-2">Role</p>
            <p className="text-white text-lg">{project.role}</p>
          </div>
          <div>
            <p className="text-[#555] text-sm uppercase tracking-wider mb-2">Duration</p>
            <p className="text-white text-lg">{project.duration}</p>
          </div>
          <div>
            <p className="text-[#555] text-sm uppercase tracking-wider mb-2">Year</p>
            <p className="text-white text-lg">{project.year}</p>
          </div>
        </motion.div>

        {/* Main Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mb-20 rounded-2xl overflow-hidden aspect-video bg-[#111]"
        >
          <img
            src={project.images[0]}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Project Description */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid lg:grid-cols-3 gap-16 mb-20"
        >
          <div className="lg:col-span-2">
            <h2 
              className="text-3xl text-white mb-8"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              About the Project
            </h2>
            <div className="text-[#888] text-lg leading-relaxed whitespace-pre-line">
              {project.longDescription}
            </div>
          </div>
          
          <div>
            <h3 className="text-[#c9a227] text-sm uppercase tracking-wider mb-6">Technologies Used</h3>
            <div className="flex flex-wrap gap-3">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 border border-[#333] text-white text-sm rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Links */}
            <div className="mt-12 space-y-4">
              {project.liveUrl && project.liveUrl !== '#' && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white hover:text-[#c9a227] transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  <span>View Live Site</span>
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white hover:text-[#c9a227] transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
                <span>View Source Code</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Video Section */}
        {project.video && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mb-20"
          >
            <h2 
              className="text-3xl text-white mb-8"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Project Demo
            </h2>
            <div className="rounded-2xl overflow-hidden aspect-video bg-[#111]">
              <video
                src={project.video}
                controls
                className="w-full h-full object-cover"
                poster={project.images[0]}
              />
            </div>
          </motion.div>
        )}

        {/* More Images */}
        {project.images.length > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mb-20"
          >
            <h2 
              className="text-3xl text-white mb-8"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Gallery
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {project.images.slice(1).map((image, index) => (
                <div 
                  key={index}
                  className="rounded-2xl overflow-hidden aspect-video bg-[#111]"
                >
                  <img
                    src={image}
                    alt={`${project.title} screenshot ${index + 2}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Next Project */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-center pt-20 border-t border-[#222]"
        >
          <p className="text-[#555] text-sm uppercase tracking-wider mb-4">Next Project</p>
          <Link
            to="/work"
            className="inline-block text-4xl md:text-5xl text-white hover:text-[#c9a227] transition-colors"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            View All Projects →
          </Link>
        </motion.div>
      </div>
    </main>
  )
}

export default ProjectDetail
