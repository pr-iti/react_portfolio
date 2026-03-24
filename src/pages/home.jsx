import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

const skills = [
    {
        icon: '💻',
        name: 'Programming Languages',
        desc: 'Versatile in multiple paradigms and syntax.',
        tags: ['JavaScript (ES6+)', 'Python', 'C', 'C++'],
    },
    {
        icon: '⚙️',
        name: 'Backend Development',
        desc: 'Building robust server-side architectures.',
        tags: ['Node.js', 'Express.js', 'Django REST', 'RESTful API', 'MVC'],
    },
    {
        icon: '📊',
        name: 'Databases',
        desc: 'Managing and optimizing data persistence.',
        tags: ['PostgreSQL', 'MySQL', 'MongoDB', 'Schema Design', 'Indexing'],
    },
    {
        icon: '🔐',
        name: 'Authentication & Security',
        desc: 'Ensuring data protection and access control.',
        tags: ['JWT', 'RBAC', 'Secure API', 'Environment Config'],
    },
    {
        icon: '🛠️',
        name: 'API & Testing Tools',
        desc: 'Comprehensive testing and debugging workflows.',
        tags: ['Postman', 'API Testing', 'Debugging', 'HTTP Methods'],
    },
    {
        icon: '📂',
        name: 'Developer Tools',
        desc: 'Productivity and version control software.',
        tags: ['Git', 'GitHub', 'VS Code', 'Visual Studio'],
    },
    {
        icon: '🧠',
        name: 'Core Concepts',
        desc: 'Foundational principles of software engineering.',
        tags: ['DSA', 'OOP', 'System Design', 'Scalability', 'Clean Code'],
    },
];

const projects = [
    {
        emoji: '🍔',
        bg: 'linear-gradient(135deg,#7c3aed22,#06b6d422)',
        title: 'Food Delivery Web App',
        desc: 'Production-ready food delivery backend with 12+ RESTful APIs for user, restaurant & order management. Built with MVC architecture, reducing redundant queries by 25%.',
        tags: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST API'],
        demo: null,
        live_link: 'https://10-30foofdeliveryapp.vercel.app/',
    },
    {
        emoji: '✍️',
        bg: 'linear-gradient(135deg,#06b6d422,#f59e0b22)',
        title: 'Blog Website',
        desc: 'blog backend with complete CRUD, JWT authentication, stateless session management, and dotenv-based config to prevent credential exposure.',
        tags: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'Git'],
        demo: null,
        live_link: 'https://blogwebsite-henna-gamma.vercel.app/',
    },
];

const experience = [
    {
        role: 'Backend Developer Intern',
        company: 'Fonix Technologies',
        duration: 'Sep 2025 – Present',
        location: 'Jaipur',
        points: [
            'Built scalable e-commerce backend with Node.js, Express.js & PostgreSQL; implemented RESTful APIs for product, order & user management.',
            'Redesigned DB schemas with strategic indexing, cutting average query response time by 38%.',
            'Integrated JWT-based authentication and role-based access control (RBAC) for all API endpoints.',
            'Collaborated with 4+ frontend & QA engineers in Agile sprints, reducing integration defects by 35%.',
        ],
        tags: ['Node.js', 'Express.js', 'PostgreSQL', 'JWT', 'RBAC', 'Agile'],
    },
    {
        role: 'Backend Intern',
        company: 'Learn and Build',
        duration: 'June 2024 – Sep 2024',
        location: 'Jaipur',
        points: [
            'Developed 4+ backend projects implementing RESTful APIs, CRUD operations & secure authentication.',
            'Engineered JWT-based role-based access control, decreasing unauthorized access attempts by 30%.',
            'Identified and resolved 15+ critical API bottlenecks, decreasing average response time by 300ms.',
        ],
        tags: ['Node.js', 'Express.js', 'JWT', 'REST API', 'PostgreSQL'],
    },
];

export default function Home({ theme, toggleTheme, setTheme }) {
    const [activeSection, setActiveSection] = useState('hero');
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [loadingPercentage, setLoadingPercentage] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [isZoomingOut, setIsZoomingOut] = useState(false);
    const [isThemeMenuOpen, setIsThemeMenuOpen] = useState(false);
    const [typedText, setTypedText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [wordIndex, setWordIndex] = useState(0);

    useEffect(() => {
        let current = 0;
        const interval = setInterval(() => {
            current += Math.floor(Math.random() * 15) + 5;
            if (current >= 100) {
                current = 100;
                clearInterval(interval);
                setIsZoomingOut(true);
                setTimeout(() => {
                    setIsLoading(false);
                }, 1500); // Matches CSS animation duration
            }
            setLoadingPercentage(current > 100 ? 100 : current);
        }, 150);
        return () => clearInterval(interval);
    }, []);

    // Typewriter effect
    useEffect(() => {
        const words = ["Backend Developer", "DB Designer"];
        const currentWord = words[wordIndex];
        const timeout = setTimeout(() => {
            if (!isDeleting) {
                if (typedText.length < currentWord.length) {
                    setTypedText(currentWord.slice(0, typedText.length + 1));
                } else {
                    setTimeout(() => setIsDeleting(true), 1500);
                }
            } else {
                if (typedText.length > 0) {
                    setTypedText(currentWord.slice(0, typedText.length - 1));
                } else {
                    setIsDeleting(false);
                    setWordIndex((prev) => (prev + 1) % words.length);
                }
            }
        }, isDeleting ? 50 : 120);
        return () => clearTimeout(timeout);
    }, [typedText, isDeleting, wordIndex]);

    // Active Section Observer
    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: '-20% 0px -70% 0px',
            threshold: 0
        };

        const observerCallback = (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);
        const sections = ['hero', 'skills', 'experience', 'projects', 'contact'];
        sections.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    // Lock scroll when menu is open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isMenuOpen]);

    const navLinks = [
        { name: 'Skills', href: '#skills' },
        { name: 'Experience', href: '#experience' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <div style={{ background: 'var(--bg)', minHeight: '100vh', transition: 'background 0.3s' }}>
            {/* ── Loader ────────────────────────────────── */}
            {isLoading && (
                <div className={`pf-loader-container ${isZoomingOut ? 'adventure-enter' : ''}`}>
                    <div className="pf-loader-content cinematic">
                        <h2 className="loader-title">INITIATING ADVENTURE...</h2>
                        <div className="loader-bar-wrapper">
                            <div className="loader-bar-fill" style={{ width: `${loadingPercentage}%` }}></div>
                            <div className="loader-bar-glow" style={{ left: `${loadingPercentage}%` }}></div>
                        </div>
                        <div className="loader-stats">
                            <span>{loadingPercentage < 30 ? 'Gathering gear...' : loadingPercentage < 70 ? 'Forging the path...' : 'Awaiting gateway...'}</span>
                            <span className="loader-percentage">{loadingPercentage}%</span>
                        </div>
                    </div>
                </div>
            )}

            {/* ── Navbar ────────────────────────────────── */}
            <nav className="pf-nav">
                <a href="#hero" className="pf-logo">DEV_PRITI</a>

                {/* Desktop Links */}
                <ul className="pf-nav-links">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <a
                                href={link.href}
                                className={activeSection === link.href.slice(1) ? 'active' : ''}
                            >
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="pf-nav-right">
                    <div className="pf-theme-wrapper" style={{ position: 'relative' }}>
                        <button
                            onClick={() => setIsThemeMenuOpen(!isThemeMenuOpen)}
                            className="pf-theme-toggle"
                            aria-label="Toggle Theme"
                        >
                            {theme === 'dark' ? '☀️' : theme === 'light' ? '🌊' : theme === 'ocean' ? '🌅' : '🌙'}
                        </button>
                        {isThemeMenuOpen && (
                            <div className="pf-theme-dropdown">
                                {[
                                    { id: 'dark', icon: '☀️', label: 'Dark' },
                                    { id: 'light', icon: '🌊', label: 'Light' },
                                    { id: 'ocean', icon: '🌅', label: 'Ocean' },
                                    { id: 'sunset', icon: '🌙', label: 'Sunset' },
                                ].map((t) => (
                                    <button
                                        key={t.id}
                                        onClick={() => { if (setTheme) setTheme(t.id); setIsThemeMenuOpen(false); }}
                                        className={`pf-theme-option ${theme === t.id ? 'active' : ''}`}
                                    >
                                        <span>{t.icon}</span> {t.label}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                    <Link to="/login" className="pf-nav-btn desktop-only">Login</Link>

                    {/* Hamburger Button */}
                    <button
                        className={`pf-menu-btn ${isMenuOpen ? 'open' : ''}`}
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle Menu"
                    >
                        <span className="pf-menu-bar" />
                        <span className="pf-menu-bar" />
                        <span className="pf-menu-bar" />
                    </button>
                </div>

                {/* Mobile Menu Overlay */}
                <div className={`pf-mobile-menu ${isMenuOpen ? 'open' : ''}`}>
                    <ul className="pf-mobile-links">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <a
                                    href={link.href}
                                    className={activeSection === link.href.slice(1) ? 'active' : ''}
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                        <li>
                            <Link to="/login" className="pf-nav-btn" onClick={() => setIsMenuOpen(false)}>Login</Link>
                        </li>
                    </ul>
                </div>
            </nav>

            {/* ── Hero ──────────────────────────────────── */}
            <section className="pf-hero" id="hero">
                <div className="pf-hero-bg" />
                <div className="pf-grid-overlay" />
                <div className="pf-hero-inner">
                    <div className="pf-hero-content">
                        <div className="pf-badge">
                            <span className="pf-badge-dot" />
                            Available for opportunities
                        </div>
                        <h1 className="pf-hero-title">
                            Hi, I'm <span className="pf-gradient-text">Priti</span> 👋
                        </h1>
                        <p className="pf-hero-sub" style={{ minHeight: '1.5rem', display: 'flex', alignItems: 'center' }}>
                            {typedText}
                            <span className="pf-type-cursor">|</span>
                        </p>
                        <p className="pf-hero-desc">
                            I build fast, beautiful, and accessible web experiences. Passionate about clean code, great design, and learning something new every day.
                        </p>
                        <div className="pf-hero-ctas">
                            <a href="#projects" className="pf-btn-primary">View My Work ↓</a>
                            <a href="#contact" className="pf-btn-outline">Get in Touch →</a>
                            <Link to="/login?mode=resume" className="pf-btn-outline">📄 Download Resume</Link>
                        </div>
                    </div>

                    <div className="pf-hero-visual">
                        <div className="pf-avatar-card">
                            <span className="pf-chip" style={{ top: '-16px', right: '20px' }}>Database 🗄️</span>
                            <span className="pf-chip" style={{ bottom: '20px', left: '-30px' }}>Python 🐍</span>
                            <span className="pf-chip" style={{ top: '60px', left: '-40px' }}>Node.js 🟢</span>
                            <div className="pf-avatar">👩‍💻</div>
                            <div className="pf-avatar-name">Priti</div>
                            <div className="pf-avatar-role">Backend Developer</div>
                            <div className="pf-avatar-stats">
                                <div className="pf-stat">
                                    <div className="pf-stat-num">5+</div>
                                    <div className="pf-stat-label">Projects</div>
                                </div>
                                <div className="pf-stat">
                                    <div className="pf-stat-num">1+</div>
                                    <div className="pf-stat-label">Yrs Exp</div>
                                </div>
                                <div className="pf-stat">
                                    <div className="pf-stat-num">5★</div>
                                    <div className="pf-stat-label">Rating</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Skills ────────────────────────────────── */}
            <section className="pf-section alt" id="skills">
                <div className="pf-section-inner">
                    <h2 className="pf-section-title">My <span className="pf-gradient-text">Skills</span></h2>
                    <p className="pf-section-desc">
                        A versatile set of skills spanning frontend, backend, design, and infrastructure.
                    </p>
                    <div className="pf-skills-grid">
                        {skills.map((s) => (
                            <div className="pf-skill-card" key={s.name}>
                                <div className="pf-skill-icon">{s.icon}</div>
                                <div className="pf-skill-name">{s.name}</div>
                                <div className="pf-skill-desc">{s.desc}</div>
                                <div className="pf-tags">
                                    {s.tags.map((t) => <span className="pf-tag" key={t}>{t}</span>)}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Experience ────────────────────────────── */}
            <section className="pf-section" id="experience">
                <div className="pf-section-inner">
                    <h2 className="pf-section-title">Work <span className="pf-gradient-text">Experience</span></h2>
                    <p className="pf-section-desc">
                        Hands-on internship experience building production-grade backend systems.
                    </p>
                    <div className="pf-exp-list">
                        {experience.map((e) => (
                            <div className="pf-exp-card" key={e.company}>
                                <div className="pf-exp-left">
                                    <div className="pf-exp-role">{e.role}</div>
                                    <div className="pf-exp-company">{e.company}</div>
                                    <div className="pf-exp-meta">{e.duration} &nbsp;·&nbsp; {e.location}</div>
                                    <div className="pf-tags" style={{ marginTop: '0.6rem' }}>
                                        {e.tags.map((t) => <span className="pf-tag" key={t}>{t}</span>)}
                                    </div>
                                </div>
                                <ul className="pf-exp-points">
                                    {e.points.map((pt, i) => <li key={i}>{pt}</li>)}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Projects ──────────────────────────────── */}
            <section className="pf-section" id="projects">
                <div className="pf-section-inner">
                    <h2 className="pf-section-title">Featured <span className="pf-gradient-text">Projects</span></h2>
                    <p className="pf-section-desc">
                        A handful of things I'm proud of — from side projects to production apps.
                    </p>
                    <div className="pf-projects-grid">
                        {projects.map((p) => (
                            <div className="pf-project-card" key={p.title}>
                                <div className="pf-project-thumb" style={{ background: p.bg }}>
                                    {p.emoji}
                                </div>
                                <div className="pf-project-body">
                                    <div className="pf-project-title">{p.title}</div>
                                    <div className="pf-project-desc">{p.desc}</div>
                                    <div className="pf-tags" style={{ marginTop: '0.75rem' }}>
                                        {p.tags.map((t) => <span className="pf-tag" key={t}>{t}</span>)}
                                    </div>
                                    <div className="pf-project-footer">
                                        {p.live_link && <a href={p.live_link} target="_blank" rel="noreferrer" className="pf-project-link">🔗 Live Demo</a>}
                                        {p.code && <a href={p.code} target="_blank" rel="noreferrer" className="pf-project-link">⌨️ Source Code</a>}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Contact ───────────────────────────────── */}
            <section className="pf-section alt" id="contact">
                <div className="pf-section-inner">
                    <div className="pf-contact-box">
                        <div className="pf-contact-icon">📬</div>
                        <h3>Let's Work Together</h3>
                        <p>
                            Have a project in mind, a question, or just want to say hi? I'd
                            love to hear from you!
                        </p>
                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '1.5rem' }}>
                            <a href="mailto:priti90066@gmail.com" className="pf-btn-primary" style={{ display: 'inline-flex' }}>
                                ✉️ Send an Email
                            </a>
                            <Link to="/login?mode=resume" className="pf-btn-outline" style={{ display: 'inline-flex' }}>
                                📄 Download Resume
                            </Link>
                        </div>
                        <div className="pf-social-links">
                            <a href="https://github.com/pr-iti/pr-iti" target="_blank" rel="noreferrer" className="pf-social-btn">
                                🐙 GitHub
                            </a>
                            <a href="https://linkedin.com/in/priti-kumari-78833925b/" target="_blank" rel="noreferrer" className="pf-social-btn">
                                💼 LinkedIn
                            </a>
                            <a href="https://x.com/Priti128886" target="_blank" rel="noreferrer" className="pf-social-btn">
                                𝕏 Twitter / X
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Footer ────────────────────────────────── */}
            <footer className="pf-footer">
                <p>Made with ❤️ by <strong>Priti</strong> · {new Date().getFullYear()}</p>
            </footer>
        </div>
    );
}
