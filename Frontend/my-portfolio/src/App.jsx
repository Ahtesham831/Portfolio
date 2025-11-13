import React, { useState, useEffect } from "react";
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  Code,
  Briefcase,
  GraduationCap,
  Award,
  ChevronRight,
  Menu,
  X,
  ExternalLink,
  User,
  Target,
  Database,
  Server,
} from "lucide-react";
import "./App.css";

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible((prev) => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting,
          }));
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll("section[id]").forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(sectionId);
    setIsMenuOpen(false);
  };

  const projects = [
    {
      title: "E-Commerce Web Application",
      tech: "MERN Stack, Razorpay",
      date: "November 2024",
      links: {
        github: "https://github.com/Ahtesham831/ForeverFullStack",
      },
      points: [
        "Designed and developed a responsive e-commerce platform using React.js, Node.js, Express.js, and MongoDB",
        "Integrated Razorpay payment gateway to support online transactions and COD",
        "Implemented secure JWT-based user authentication and a dedicated admin panel for product and order management",
      ],
      techStack: {
        frontend: "HTML, Tailwind CSS, React.js, JavaScript",
        backend: "Node.js, Express.js",
        database: "MongoDB",
      },
    },
    {
      title: "AI-Enabled Blogging Platform",
      tech: "MERN Stack, Google Gemini API",
      date: "April 2025",
      links: {
        
        github: "https://github.com/Ahtesham831/QuickBlog",
      },
      points: [
        "AI-powered blogging website using the MERN stack with admin panel for blog management",
        "Users can read and interact with blog content, and administrators can create and manage blog posts efficiently with AI assistance",
        "Developed a secure admin dashboard to add, edit, and delete blogs, and to view and manage user comments",
        "Used Google Gemini API to provide AI-powered assistance in generating blog titles, summaries, or content enhancements",
      ],
      techStack: {
        frontend: "HTML, Tailwind CSS, React.js, JavaScript",
        backend: "Node.js, Express.js",
        database: "MongoDB",
      },
    },
  ];

  const skills = {
    Languages: ["C/C++", "JavaScript", "SQL", "HTML", "CSS"],
    "Developer Tools": ["GitHub", "VS Code", "Postman"],
    "Frameworks/Libraries": [
      "React.js",
      "Node.js",
      "Express.js",
      "Tailwind CSS",
    ],
    "Cloud/Databases": ["MongoDB", "MySQL"],
    Concepts: ["REST APIs", "CRUD Operations", "Authentication/Authorization"],
    "Soft Skills": [
      "Problem Solving",
      "Time Management",
      "Critical Thinking",
      "Communication",
    ],
  };

  const areasOfInterest = [
    "Full Stack Web Development",
    "Object Oriented Programming (OOPs) in C++",
    "Data Structures and Algorithms",
    "Operating System",
    "DBMS",
  ];

  const achievements = [
    "Solved more than 600+ problems across various platforms like LeetCode and GeeksforGeeks",
    "Selected as a Finalist and presented a group project through PPT in Avishkar",
  ];

  return (
    <div className="portfolio">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-content">
            <div className="logo">MA</div>

            {/* Desktop Menu */}
            <div className="nav-menu">
              {[
                "home",
                "about",
                "projects",
                "skills",
                "achievements",
                "contact",
              ].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`nav-link ${
                    activeSection === section ? "active" : ""
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="mobile-menu-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="mobile-menu">
            {[
              "home",
              "about",
              "projects",
              "skills",
              "achievements",
              "contact",
            ].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className="mobile-menu-link"
              >
                {section}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="section hero-section">
        <div className="container text-center">
          <div className="profile-image-wrapper">
            <div className="profile-glow"></div>
            <img
              src="https://media.licdn.com/dms/image/v2/D5603AQFTpXzK9Rp4hw/profile-displayphoto-scale_200_200/B56ZnxbxnkI4AY-/0/1760692215548?e=1764806400&v=beta&t=6STqwYLQDmBoq9xzjGBBY1TY-f99o8CzhQpLPLYuNag"
              alt="Md ahtesham"
              className="profile-image"
            />
          </div>

          <h1 className="hero-title">Mohammad Ahtesham</h1>
          <p className="hero-subtitle">
            Full Stack Developer | MERN Stack Specialist
          </p>
          <p className="hero-description">
            Electrical Engineering Student at MNNIT Allahabad | CPI: 7.72 | 600+
            Problems Solved
          </p>

          {/* Profile Summary Card */}
          <div className="profile-summary-card">
            <div className="profile-summary-header">
              <User className="summary-icon" size={24} />
              <h3>Profile</h3>
            </div>
            <p className="profile-summary-text">
              Electrical Engineering student at MNNIT Allahabad (CPI: 7.72/10)
              with a solid foundation in software development, data structures,
              and algorithms. Skilled in full-stack web development (MERN
              stack), authentication, and deployment. Solved 600+ coding
              problems, demonstrating strong analytical and problem-solving
              abilities. Actively seeking software engineering opportunities to
              apply technical expertise and collaborative skills.
            </p>
          </div>

          <div className="hero-buttons">
            <a
              href="mailto:mohammadahtesham.166@gmail.com"
              className="btn btn-primary"
            >
              <Mail size={20} />
              Email Me
            </a>
            <a href="tel:9569053020" className="btn btn-secondary">
              <Phone size={20} />
              Call Me
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://www.linkedin.com/in/mohammadahtesham831/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              title="LinkedIn"
            >
              <Linkedin size={28} />
            </a>
            <a
              href="https://github.com/Ahtesham831"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              title="GitHub"
            >
              <Github size={28} />
            </a>
            <a
              href="https://leetcode.com/u/mahtesham/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              title="LeetCode"
            >
              <Code size={28} />
            </a>
          </div>
        </div>
      </section>

      {/* About/Education Section */}
      <section
        id="about"
        className={`section ${isVisible.about ? "visible" : ""}`}
      >
        <div className="container">
          <h2 className="section-title">Education</h2>

          <div className="education-list">
            <div className="card education-main">
              <div className="card-header">
                <GraduationCap className="card-icon" size={32} />
                <div className="card-content">
                  <h3 className="card-title">Bachelor of Technology</h3>
                  <p className="card-subtitle">Electrical Engineering</p>
                  <p className="card-text">
                    Motilal Nehru National Institute of Technology, Allahabad
                  </p>
                  <div className="card-meta">
                    <span>4th Year (Current)</span>
                    <span className="highlight">
                      CPI: 7.72/10 (till 6th Sem)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="education-grid">
              <div className="card">
                <div className="education-icon-wrapper">
                  <GraduationCap size={24} />
                </div>
                <h3 className="card-title">Senior Secondary (CBSE)</h3>
                <p className="card-text">
                  Central Academy Senior Secondary School
                </p>
                <p className="card-location">Uttar Pradesh</p>
                <p className="card-meta-small">2020</p>
                <p className="highlight">Percentage: 86%</p>
              </div>

              <div className="card">
                <div className="education-icon-wrapper">
                  <GraduationCap size={24} />
                </div>
                <h3 className="card-title">Secondary (CBSE)</h3>
                <p className="card-text">Shri Ram Public School</p>
                <p className="card-location">Uttar Pradesh</p>
                <p className="card-meta-small">2018</p>
                <p className="highlight">Percentage: 81.4%</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className={`section ${isVisible.projects ? "visible" : ""}`}
      >
        <div className="container">
          <h2 className="section-title">Projects</h2>

          <div className="projects-list">
            {projects.map((project, idx) => (
              <div key={idx} className="card project-card">
                <div className="card-header">
                  <Briefcase className="card-icon" size={28} />
                  <div className="card-content">
                    <div className="project-title-row">
                      <h3 className="card-title">{project.title}</h3>
                      <div className="project-links">
                        <a
                          href={project.links.live}
                          className="project-link"
                          title="Live Demo"
                        >
                          <ExternalLink size={20} />
                        </a>
                        <a
                          href={project.links.github}
                          className="project-link"
                          title="Source Code"
                        >
                          <Github size={20} />
                        </a>
                      </div>
                    </div>
                    <p className="card-subtitle">{project.tech}</p>
                    <p className="card-meta-small">{project.date}</p>
                  </div>
                </div>

                <ul className="project-points">
                  {project.points.map((point, i) => (
                    <li key={i} className="project-point">
                      <ChevronRight className="point-icon" size={18} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="tech-stack-section">
                  <h4 className="tech-stack-title">Tech Stack:</h4>
                  <div className="tech-stack-grid">
                    <div className="tech-stack-item">
                      <Code size={16} className="tech-icon" />
                      <div>
                        <p className="tech-label">Frontend</p>
                        <p className="tech-value">
                          {project.techStack.frontend}
                        </p>
                      </div>
                    </div>
                    <div className="tech-stack-item">
                      <Server size={16} className="tech-icon" />
                      <div>
                        <p className="tech-label">Backend</p>
                        <p className="tech-value">
                          {project.techStack.backend}
                        </p>
                      </div>
                    </div>
                    <div className="tech-stack-item">
                      <Database size={16} className="tech-icon" />
                      <div>
                        <p className="tech-label">Database</p>
                        <p className="tech-value">
                          {project.techStack.database}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className={`section ${isVisible.skills ? "visible" : ""}`}
      >
        <div className="container">
          <h2 className="section-title">Technical Skills</h2>

          <div className="skills-grid">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="card skill-card">
                <h3 className="skill-category">{category}</h3>
                <div className="skill-tags">
                  {items.map((skill, idx) => (
                    <span key={idx} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="card interests-card">
            <div className="interests-header">
              <Target className="interests-icon" size={24} />
              <h3 className="card-title">Areas of Interest</h3>
            </div>
            <div className="interest-tags">
              {areasOfInterest.map((interest, idx) => (
                <span key={idx} className="interest-tag">
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section
        id="achievements"
        className={`section ${isVisible.achievements ? "visible" : ""}`}
      >
        <div className="container">
          <h2 className="section-title">Achievements</h2>

          <div className="achievements-grid">
            {achievements.map((achievement, idx) => (
              <div key={idx} className="card achievement-card">
                <Award className="card-icon" size={24} />
                <p className="achievement-text">{achievement}</p>
              </div>
            ))}
          </div>

          <div className="text-center" style={{ marginTop: "3rem" }}>
            <a
              href="https://leetcode.com/u/mahtesham/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gradient"
            >
              View LeetCode Profile
              <ExternalLink size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className={`section ${isVisible.contact ? "visible" : ""}`}
      >
        <div className="container contact-container">
          <h2 className="section-title">Get In Touch</h2>

          <p className="contact-description">
            I'm actively seeking software engineering opportunities to apply
            technical expertise and collaborative skills. Whether you have a
            question or want to discuss potential collaborations, feel free to
            reach out!
          </p>

          <div className="contact-grid">
            <a
              href="mailto:mohammadahtesham.166@gmail.com"
              className="card contact-card"
            >
              <Mail className="contact-icon" size={32} />
              <p className="contact-label">Email</p>
              <p className="contact-value">mohammadahtesham.166@gmail.com</p>
            </a>

            <a href="tel:9569053020" className="card contact-card">
              <Phone className="contact-icon" size={32} />
              <p className="contact-label">Phone</p>
              <p className="contact-value">+91 9569053020</p>
            </a>

            <a
              href="https://www.linkedin.com/in/mohammadahtesham831/"
              target="_blank"
              rel="noopener noreferrer"
              className="card contact-card"
            >
              <Linkedin className="contact-icon" size={32} />
              <p className="contact-label">LinkedIn</p>
              <p className="contact-value">mohammad-ahtesham</p>
            </a>
          </div>

          <div className="card connect-card">
            <h3 className="card-title">Connect With Me</h3>
            <div className="connect-links">
              <a
                href="https://www.linkedin.com/in/mohammadahtesham831/"
                target="_blank"
                rel="noopener noreferrer"
                className="connect-icon"
                title="LinkedIn"
              >
                <Linkedin size={40} />
              </a>
              <a
                href="https://github.com/Ahtesham831"
                target="_blank"
                rel="noopener noreferrer"
                className="connect-icon"
                title="GitHub"
              >
                <Github size={40} />
              </a>
              <a
                href="https://leetcode.com/u/mahtesham/"
                target="_blank"
                rel="noopener noreferrer"
                className="connect-icon"
                title="LeetCode"
              >
                <Code size={40} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p className="footer-text">
            © 2024 Mohammad Ahtesham. Built with React & CSS.
          </p>
        </div>
      </footer>
    </div>
  );
}
