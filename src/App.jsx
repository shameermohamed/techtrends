import React, { useState, useEffect } from 'react';
import {
  Cpu,
  Video,
  Wrench,
  Home as HomeIcon,
  BookOpen,
  Mail,
  ArrowRight,
  ExternalLink,
  Send,
  Search,
  Play,
  Code2,
  ChevronDown,
  Menu,
  X,
  Layers,
  ShieldAlert,
  Lock,
  Info
} from 'lucide-react';
import { projects, categories } from './data/projects';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [formatFilter, setFormatFilter] = useState('tutorials'); // 'tutorials' | 'shorts' | 'all'
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(24);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const featuredHomeProject =
    projects.find((p) => p.youtubeId === 'cFJPEvR0r9w') || projects[0];

  const [selectedProject, setSelectedProject] = useState(featuredHomeProject);
  const [playingVideoId, setPlayingVideoId] = useState(null);
  const [contactSent, setContactSent] = useState(false);
  const [sending, setSending] = useState(false);

  const buildYoutubeEmbed = (id) =>
    ["https://www.youtube.com", "embed", id].join("/");
  const buildYoutubeThumb = (id) =>
    ["https://img.youtube.com", "vi", id, "hqdefault.jpg"].join("/");

  const channelUploadsUrl = [
    "https://www.youtube.com",
    "embed",
    "videoseries?list=UUtZIOS1K70QwGrD6SG9IiuQ"
  ].join("/");

  useEffect(() => {
    setVisibleCount(24);
  }, [selectedCategory, formatFilter, searchQuery]);

  const fullTutorialsCount = projects.filter((p) => !p.isShort).length;
  const shortsCount = projects.filter((p) => p.isShort).length;

  const filteredVideos = projects.filter((proj) => {
    const matchesFormat =
      formatFilter === 'all' ||
      (formatFilter === 'tutorials' && !proj.isShort) ||
      (formatFilter === 'shorts' && proj.isShort);

    const matchesCategory =
      selectedCategory === 'All' || proj.categories?.includes(selectedCategory);

    const matchesSearch =
      proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFormat && matchesCategory && matchesSearch;
  });

  const visibleVideos = filteredVideos.slice(0, visibleCount);

  const openProjectDetails = (proj) => {
    setSelectedProject(proj);
    setActiveTab('details');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectPlatformAndNavigate = (cat, format = 'tutorials') => {
    setSelectedCategory(cat);
    setFormatFilter(format);
    setActiveTab('videos');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    const formData = new FormData(e.target);

    try {
      await fetch("https://formsubmit.co/ajax/shameer50@gmail.com", {
        method: "POST",
        body: formData,
      });
      setContactSent(true);
      e.target.reset();
      setTimeout(() => setContactSent(false), 5000);
    } catch (err) {
      alert("Failed to send message. Please email shameer50@gmail.com directly.");
    } finally {
      setSending(false);
    }
  };

  const socialLinks = [
    {
      name: 'YouTube',
      href: 'https://www.youtube.com/@TechTrendsShameer',
      color: 'hover:bg-red-600 hover:border-red-500',
      svg: (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      )
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/tech_trends_shameer/',
      color: 'hover:bg-pink-600 hover:border-pink-500',
      svg: (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      )
    },
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/shameersyedmohamed/',
      color: 'hover:bg-blue-600 hover:border-blue-500',
      svg: (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" />
        </svg>
      )
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/shameermohamed/',
      color: 'hover:bg-sky-600 hover:border-sky-500',
      svg: (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      )
    },
    {
      name: 'X (Twitter)',
      href: 'https://x.com/shameermohamed',
      color: 'hover:bg-slate-700 hover:border-slate-500',
      svg: (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col">
      {/* Top Utility Bar (Policy Links + Social Icons) */}
      <div className="border-b border-slate-800/80 bg-slate-950 text-xs text-slate-400">
        <div className="max-w-6xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-3">
          {/* Left Policy & Info Links */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <button
              onClick={() => { setActiveTab('about'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className={`hover:text-cyan-400 transition ${activeTab === 'about' ? 'text-cyan-400 font-semibold' : ''}`}
            >
              About Us
            </button>
            <button
              onClick={() => { setActiveTab('disclaimer'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className={`hover:text-cyan-400 transition ${activeTab === 'disclaimer' ? 'text-cyan-400 font-semibold' : ''}`}
            >
              Disclaimer
            </button>
            <button
              onClick={() => { setActiveTab('privacy'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className={`hover:text-cyan-400 transition ${activeTab === 'privacy' ? 'text-cyan-400 font-semibold' : ''}`}
            >
              Privacy Policy
            </button>
            <button
              onClick={() => { setActiveTab('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className={`hover:text-cyan-400 transition ${activeTab === 'contact' ? 'text-cyan-400 font-semibold' : ''}`}
            >
              Contact Us
            </button>
          </div>

          {/* Right Circular Social Media Icons (YouTube, Instagram, Facebook, LinkedIn, Twitter/X) */}
          <div className="flex items-center gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                title={social.name}
                aria-label={social.name}
                className={`w-7 h-7 rounded-full border border-slate-700 bg-slate-900 flex items-center justify-center text-slate-300 hover:text-white transition ${social.color}`}
              >
                {social.svg}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="border-b border-slate-800 bg-slate-900/95 backdrop-blur sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 py-3.5 flex items-center justify-between gap-4">
          <button
            onClick={() => {
              setActiveTab('home');
              setMobileMenuOpen(false);
            }}
            className="flex items-center gap-3 text-left focus:outline-none"
          >
            <img
              src="/logo.png?v=3"
              alt="TechTrends Logo"
              className="w-10 h-10 rounded-lg object-cover border border-cyan-500/40 shadow-sm"
            />
            <div>
              <span className="font-bold text-xl tracking-tight text-white">
                Tech<span className="text-cyan-400">Trends</span>
              </span>
              <p className="text-xs text-slate-400">Electronics & IoT Lab</p>
            </div>
          </button>

          {/* Desktop Navigation Bar */}
          <nav className="hidden md:flex items-center gap-1.5 bg-slate-950/90 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab('home')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === 'home'
                  ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <HomeIcon className="w-4 h-4" />
              <span>Home</span>
            </button>

            <button
              onClick={() => setActiveTab('details')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === 'details'
                  ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Project Details</span>
            </button>

            {/* YouTube Videos Hover Dropdown Menu */}
            <div className="relative group">
              <button
                onClick={() => selectPlatformAndNavigate('All', 'tutorials')}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                  activeTab === 'videos'
                    ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                    : 'text-slate-400 group-hover:text-white group-hover:bg-slate-800/60'
                }`}
              >
                <Video className="w-4 h-4" />
                <span>YouTube Videos</span>
                <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" />
              </button>

              {/* Hover Bridge + Dropdown Panel */}
              <div className="absolute left-0 top-full pt-2 w-60 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-150 z-50">
                <div className="rounded-xl border border-slate-800 bg-slate-900 shadow-2xl py-2">
                  <div className="px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Browse by Platform
                  </div>
                  {categories.map((cat) => {
                    const count =
                      cat === 'All'
                        ? projects.length
                        : projects.filter((p) => p.categories?.includes(cat)).length;
                    return (
                      <button
                        key={cat}
                        onClick={() => selectPlatformAndNavigate(cat, 'tutorials')}
                        className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-cyan-500/15 hover:text-cyan-300 flex items-center justify-between transition"
                      >
                        <span>{cat === 'All' ? 'All Videos' : cat}</span>
                        <span className="text-xs text-slate-500">{count}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <button
              onClick={() => setActiveTab('contact')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === 'contact'
                  ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Mail className="w-4 h-4" />
              <span>Contact Us</span>
            </button>
          </nav>

          {/* Desktop Subscribe + Mobile Menu Toggle */}
          <div className="flex items-center gap-2">
            <a
              href="https://www.youtube.com/@TechTrendsShameer"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
            >
              <Video className="w-4 h-4" />
              Subscribe
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg border border-slate-800 bg-slate-950 text-slate-300 hover:text-white"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-800 bg-slate-900 px-4 py-4 space-y-3">
            <button
              onClick={() => {
                setActiveTab('home');
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-800"
            >
              <HomeIcon className="w-4 h-4 text-cyan-400" /> Home
            </button>
            <button
              onClick={() => {
                setActiveTab('details');
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-800"
            >
              <BookOpen className="w-4 h-4 text-cyan-400" /> Project Details
            </button>

            <div className="pt-1 pb-2 border-y border-slate-800 space-y-1">
              <div className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                YouTube Videos — Platforms
              </div>
              <div className="grid grid-cols-2 gap-1.5 px-2 pt-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => selectPlatformAndNavigate(cat, 'tutorials')}
                    className="text-left px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300 hover:border-cyan-500/40"
                  >
                    {cat === 'All' ? 'All Videos' : cat}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                setActiveTab('contact');
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-800"
            >
              <Mail className="w-4 h-4 text-cyan-400" /> Contact Us
            </button>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
        {/* 1. HOME TAB */}
        {activeTab === 'home' && (
          <div className="space-y-12">
            <section className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/30 p-6 sm:p-10 flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-1 space-y-5">
                <span className="inline-block text-xs font-semibold uppercase tracking-wider bg-cyan-950 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800">
                  Hardware & IoT Project Hub
                </span>
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                  Build Real <span className="text-cyan-400">ESP32, Arduino & IoT</span> Projects
                </h1>
                <p className="text-slate-300 text-base sm:text-lg max-w-2xl">
                  Watch step-by-step tutorials, check required hardware components, and explore {projects.length}+ microcontroller builds from the TechTrends YouTube channel.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    onClick={() => selectPlatformAndNavigate('All', 'tutorials')}
                    className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-6 py-3 rounded-xl transition"
                  >
                    Full Tutorials ({fullTutorialsCount})
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => selectPlatformAndNavigate('All', 'shorts')}
                    className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-medium px-6 py-3 rounded-xl border border-slate-700 transition"
                  >
                    <Video className="w-4 h-4 text-red-400" />
                    YouTube Shorts ({shortsCount})
                  </button>
                </div>
              </div>

              {/* Featured Home Video */}
              <div className="w-full lg:w-[440px] space-y-3">
                <div className="aspect-video w-full rounded-xl overflow-hidden border border-slate-700 bg-slate-950 shadow-xl">
                  <iframe
                    className="w-full h-full"
                    src={buildYoutubeEmbed('cFJPEvR0r9w')}
                    title="Air Quality Monitoring System | ESP8266 | Blynk IOT Projects"
                    allowFullScreen
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-slate-400 px-1">
                  <span className="truncate font-medium text-slate-300">
                    Featured: Air Quality Monitoring System (ESP8266 + Blynk)
                  </span>
                  <button
                    onClick={() => openProjectDetails(featuredHomeProject)}
                    className="text-cyan-400 hover:underline shrink-0 ml-2"
                  >
                    Details →
                  </button>
                </div>
              </div>
            </section>

            {/* Explore by Platform */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Explore by Platform</h2>
                <button
                  onClick={() => selectPlatformAndNavigate('All', 'tutorials')}
                  className="text-sm text-cyan-400 hover:underline"
                >
                  Browse all videos →
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {categories
                  .filter((c) => c !== 'All')
                  .map((cat) => (
                    <button
                      key={cat}
                      onClick={() => selectPlatformAndNavigate(cat, 'tutorials')}
                      className="p-4 rounded-xl border border-slate-800 bg-slate-900 hover:border-cyan-500/50 hover:bg-slate-800/80 text-center transition"
                    >
                      <div className="font-semibold text-sm text-cyan-300">{cat}</div>
                      <div className="text-xs text-slate-500 mt-1">
                        {projects.filter((p) => p.categories?.includes(cat)).length} Videos
                      </div>
                    </button>
                  ))}
              </div>
            </section>
          </div>
        )}

        {/* 2. PROJECT DETAILS TAB */}
        {activeTab === 'details' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.isShort && (
                    <span className="text-xs font-semibold uppercase tracking-wider bg-red-950 text-red-300 px-3 py-1 rounded-full border border-red-800">
                      YouTube Short
                    </span>
                  )}
                  {selectedProject.categories?.map((cat) => (
                    <span
                      key={cat}
                      className="text-xs font-semibold uppercase tracking-wider bg-cyan-950 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold mt-3">{selectedProject.title}</h1>
                <p className="text-slate-400 mt-2">{selectedProject.description}</p>
              </div>

              <div className="aspect-video w-full rounded-xl overflow-hidden border border-slate-800 bg-slate-900">
                <iframe
                  className="w-full h-full"
                  src={buildYoutubeEmbed(selectedProject.youtubeId)}
                  title={selectedProject.title}
                  allowFullScreen
                />
              </div>

              {selectedProject.sourceCodeUrl && (
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-base font-semibold text-white flex items-center gap-2">
                      <Code2 className="w-5 h-5 text-cyan-400" />
                      Project Source Code & Circuit Diagram
                    </h2>
                    <p className="text-xs text-slate-400 mt-1">
                      Download the tested sketch and wiring files from our official GitHub repository.
                    </p>
                  </div>
                  <a
                    href={selectedProject.sourceCodeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-4 py-2.5 rounded-lg text-sm transition shrink-0"
                  >
                    Get Code on GitHub
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}

              {selectedProject.timestamps && selectedProject.timestamps.length > 0 && (
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
                  <h2 className="text-lg font-semibold mb-3">Video Chapters</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                    {selectedProject.timestamps.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 p-2.5 rounded-lg bg-slate-950 border border-slate-800/80"
                      >
                        <span className="font-mono text-xs text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded">
                          {item.time}
                        </span>
                        <span className="text-slate-300">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
                <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
                  <Wrench className="w-5 h-5 text-cyan-400" />
                  Components Required
                </h2>
                <ul className="space-y-2.5 text-sm text-slate-300">
                  {selectedProject.parts.map((part, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0" />
                      <span>{part}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
                <h2 className="text-lg font-semibold mb-4">More Projects</h2>
                <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                  {projects.slice(0, 25).map((proj) => (
                    <button
                      key={proj.id}
                      onClick={() => setSelectedProject(proj)}
                      className={`w-full text-left p-3 rounded-lg border transition ${
                        selectedProject.id === proj.id
                          ? 'bg-cyan-950/50 border-cyan-500 text-white'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <div className="font-medium text-xs line-clamp-2">{proj.title}</div>
                      <div className="text-[11px] text-slate-500 mt-1">
                        {proj.board} • {proj.isShort ? 'Short' : 'Tutorial'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. YOUTUBE VIDEOS TAB */}
        {activeTab === 'videos' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold">YouTube Video Library</h1>
                <p className="text-slate-400 mt-1">
                  Switch between Full Tutorials and YouTube Shorts, or filter by microcontroller platform.
                </p>
              </div>
              <a
                href="https://www.youtube.com/@TechTrendsShameer"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition self-start"
              >
                Visit YouTube Channel
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* Format Switcher + Platform Submenus + Search */}
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-4">
              <div className="flex flex-wrap items-center gap-2 pb-3 border-b border-slate-800">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 mr-1">
                  Format:
                </span>
                <button
                  onClick={() => setFormatFilter('tutorials')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition ${
                    formatFilter === 'tutorials'
                      ? 'bg-emerald-500 text-slate-950 font-semibold'
                      : 'bg-slate-950 text-slate-300 border border-slate-800 hover:border-slate-700'
                  }`}
                >
                  Full Tutorials ({fullTutorialsCount})
                </button>
                <button
                  onClick={() => setFormatFilter('shorts')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition ${
                    formatFilter === 'shorts'
                      ? 'bg-red-500 text-white font-semibold'
                      : 'bg-slate-950 text-slate-300 border border-slate-800 hover:border-slate-700'
                  }`}
                >
                  YouTube Shorts ({shortsCount})
                </button>
                <button
                  onClick={() => setFormatFilter('all')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition ${
                    formatFilter === 'all'
                      ? 'bg-cyan-500 text-slate-950 font-semibold'
                      : 'bg-slate-950 text-slate-300 border border-slate-800 hover:border-slate-700'
                  }`}
                >
                  All ({projects.length})
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => {
                  const count = projects.filter((p) => {
                    const matchesFmt =
                      formatFilter === 'all' ||
                      (formatFilter === 'tutorials' && !p.isShort) ||
                      (formatFilter === 'shorts' && p.isShort);
                    const matchesCat = cat === 'All' || p.categories?.includes(cat);
                    return matchesFmt && matchesCat;
                  }).length;
                  const isActive = selectedCategory === cat;

                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition flex items-center gap-2 ${
                        isActive
                          ? 'bg-cyan-500 text-slate-950 font-semibold'
                          : 'bg-slate-950 text-slate-300 border border-slate-800 hover:border-cyan-500/40'
                      }`}
                    >
                      <span>{cat}</span>
                      <span
                        className={`text-xs px-1.5 py-0.5 rounded-full ${
                          isActive ? 'bg-slate-950/20 text-slate-950' : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search projects (e.g., LoRa, ESP32, Blynk, Relay, Sensor)..."
                  className="w-full rounded-lg bg-slate-950 border border-slate-800 pl-10 pr-4 py-2.5 text-sm text-white focus:border-cyan-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Results Counter */}
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>
                Showing <strong className="text-white">{visibleVideos.length}</strong> of{' '}
                <strong className="text-white">{filteredVideos.length}</strong> videos
              </span>
              {selectedCategory !== 'All' && (
                <button
                  onClick={() => setSelectedCategory('All')}
                  className="text-cyan-400 hover:underline"
                >
                  Clear platform filter
                </button>
              )}
            </div>

            {/* Filtered Videos Grid */}
            {filteredVideos.length === 0 ? (
              <div className="rounded-xl border border-slate-800 bg-slate-900 p-10 text-center text-slate-400">
                No videos match "{searchQuery}" in {selectedCategory}. Try switching format to{' '}
                <strong>All</strong>.
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {visibleVideos.map((proj) => {
                    const isPlaying = playingVideoId === proj.id;
                    return (
                      <div
                        key={proj.id}
                        className="rounded-xl border border-slate-800 bg-slate-900 overflow-hidden flex flex-col justify-between hover:border-slate-700 transition"
                      >
                        <div>
                          <div className="aspect-video w-full bg-slate-950 relative">
                            {isPlaying ? (
                              <iframe
                                className="w-full h-full"
                                src={`${buildYoutubeEmbed(proj.youtubeId)}?autoplay=1`}
                                title={proj.title}
                                allow="autoplay; encrypted-media"
                                allowFullScreen
                              />
                            ) : (
                              <button
                                onClick={() => setPlayingVideoId(proj.id)}
                                className="w-full h-full relative group block text-left"
                              >
                                <img
                                  src={buildYoutubeThumb(proj.youtubeId)}
                                  alt={proj.title}
                                  loading="lazy"
                                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition"
                                />
                                {proj.isShort && (
                                  <span className="absolute top-2.5 right-2.5 bg-red-600 text-white text-[10px] font-bold uppercase px-2 py-0.5 rounded">
                                    Short
                                  </span>
                                )}
                                <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/10 transition">
                                  <div className="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition">
                                    <Play className="w-5 h-5 fill-current ml-0.5" />
                                  </div>
                                </div>
                              </button>
                            )}
                          </div>
                          <div className="p-5">
                            <div className="flex flex-wrap gap-1.5">
                              {proj.categories?.map((cat) => (
                                <span
                                  key={cat}
                                  className="text-[11px] font-semibold bg-cyan-950 text-cyan-300 px-2 py-0.5 rounded border border-cyan-800"
                                >
                                  {cat}
                                </span>
                              ))}
                            </div>
                            <h3 className="text-base font-bold mt-2.5 text-white line-clamp-2">
                              {proj.title}
                            </h3>
                            <p className="text-xs text-slate-400 mt-1.5 line-clamp-2">
                              {proj.description}
                            </p>
                          </div>
                        </div>

                        <div className="px-5 pb-5">
                          <button
                            onClick={() => openProjectDetails(proj)}
                            className="w-full flex items-center justify-center gap-2 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 py-2.5 rounded-lg text-sm font-medium transition"
                          >
                            <BookOpen className="w-4 h-4" />
                            View Project Details
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Load More Pagination Button */}
                {visibleCount < filteredVideos.length && (
                  <div className="pt-4 flex justify-center">
                    <button
                      onClick={() => setVisibleCount((prev) => prev + 24)}
                      className="flex items-center gap-2 bg-slate-800 hover:bg-cyan-600 text-white font-semibold px-6 py-3 rounded-xl border border-slate-700 transition"
                    >
                      <Layers className="w-4 h-4" />
                      Load More Videos ({filteredVideos.length - visibleCount} remaining)
                    </button>
                  </div>
                )}
              </>
            )}

            {/* Complete Channel Uploads Playlist */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 space-y-4 mt-8">
              <div>
                <h2 className="text-xl font-bold">Full Channel Uploads Playlist</h2>
                <p className="text-xs text-slate-400 mt-1">
                  Browse every upload directly from the Tech Trends Shameer YouTube playlist.
                </p>
              </div>
              <div className="aspect-video w-full rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
                <iframe
                  className="w-full h-full"
                  src={channelUploadsUrl}
                  title="Tech Trends Shameer All Channel Uploads"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        )}

        {/* 4. CONTACT US TAB */}
        {activeTab === 'contact' && (
          <div className="max-w-xl mx-auto">
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-8 space-y-6">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold">Contact TechTrends</h1>
                <p className="text-slate-400 text-sm mt-2">
                  Have a question about a circuit, code error, or collaboration? Send a message below or email{' '}
                  <a href="mailto:shameer50@gmail.com" className="text-cyan-400 hover:underline">
                    shameer50@gmail.com
                  </a>
                  .
                </p>
              </div>

              {contactSent ? (
                <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-700 text-emerald-300 text-sm">
                  <strong>Message Sent!</strong> Thanks for reaching out to TechTrends. Your message has been forwarded to shameer50@gmail.com.
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <input type="hidden" name="_subject" value="New TechTrends Website Message!" />
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Enter your name"
                      className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:border-cyan-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="you@example.com"
                      className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:border-cyan-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">Topic</label>
                    <select
                      name="topic"
                      className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:border-cyan-500 focus:outline-none"
                    >
                      <option>Project / Circuit Help</option>
                      <option>Suggest a New Tutorial</option>
                      <option>Channel Collaboration</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">Message</label>
                    <textarea
                      name="message"
                      rows="4"
                      required
                      placeholder="Describe your circuit, board, or question..."
                      className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:border-cyan-500 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 font-semibold py-3 rounded-xl transition"
                  >
                    <Send className="w-4 h-4" />
                    {sending ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {/* 5. ABOUT US TAB */}
        {activeTab === 'about' && (
          <div className="max-w-3xl mx-auto rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
                <Info className="w-6 h-6 text-cyan-400" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold">About TechTrends</h1>
            </div>
            <p className="text-slate-300 leading-relaxed">
              <strong>TechTrends</strong> is an electronics, embedded systems, and Internet of Things (IoT) learning hub created by Shameer Mohamed. Alongside our YouTube channel (<strong>@TechTrendsShameer</strong>), this website organizes hundreds of practical hardware builds across Arduino, ESP32, ESP8266, Raspberry Pi Pico, Blynk IoT, and Arduino IoT Cloud.
            </p>
            <p className="text-slate-300 leading-relaxed">
              Our goal is to make microcontroller programming, sensor interfacing, LoRa long-range wireless communication, and smart home automation approachable for students, hobbyists, and makers through clear video walkthroughs and component lists.
            </p>
          </div>
        )}

        {/* 6. DISCLAIMER TAB */}
        {activeTab === 'disclaimer' && (
          <div className="max-w-3xl mx-auto rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30">
                <ShieldAlert className="w-6 h-6 text-amber-400" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold">Disclaimer</h1>
            </div>
            <p className="text-slate-300 leading-relaxed">
              All tutorials, circuit diagrams, component lists, and code examples on <strong>TechTrends</strong> are provided for educational and informational purposes only.
            </p>
            <p className="text-slate-300 leading-relaxed">
              Projects involving 110V/230V AC mains electricity, relay switching, LiPo batteries, or power tools carry inherent safety risks. Always double-check wiring polarity, disconnect power before modifying circuits, and follow proper electrical safety precautions. TechTrends is not responsible for hardware damage or personal injury resulting from the replication of any project.
            </p>
          </div>
        )}

        {/* 7. PRIVACY POLICY TAB */}
        {activeTab === 'privacy' && (
          <div className="max-w-3xl mx-auto rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                <Lock className="w-6 h-6 text-emerald-400" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold">Privacy Policy</h1>
            </div>
            <p className="text-slate-300 leading-relaxed">
              <strong>TechTrends</strong> respects your privacy. We do not require user accounts, sell personal information, or store tracking databases on this website.
            </p>
            <p className="text-slate-300 leading-relaxed">
              When you submit a message through our <strong>Contact Us</strong> form, your name, email address, and message are transmitted securely via FormSubmit solely to respond to your inquiry. Embedded videos are served by YouTube and are subject to Google/YouTube's standard privacy policies.
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-900/50 py-6 mt-12">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} TechTrends — Electronics & IoT Lab</span>
          <div className="flex flex-wrap gap-4">
            <button onClick={() => setActiveTab('home')} className="hover:text-white">Home</button>
            <button onClick={() => setActiveTab('details')} className="hover:text-white">Project Details</button>
            <button onClick={() => setActiveTab('videos')} className="hover:text-white">YouTube Videos</button>
            <button onClick={() => setActiveTab('about')} className="hover:text-white">About Us</button>
            <button onClick={() => setActiveTab('privacy')} className="hover:text-white">Privacy Policy</button>
            <button onClick={() => setActiveTab('contact')} className="hover:text-white">Contact Us</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
