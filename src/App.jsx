import React, { useState, useEffect, useRef } from 'react';
import {
  Copy,
  Check,
  Video,
  Wrench,
  Home as HomeIcon,
  BookOpen,
  Mail,
  ArrowRight,
  ExternalLink,
  Send,
  Search,
  ChevronDown,
  Github,
  Play,
  Layers,
  Menu,
  X
} from 'lucide-react';
import { projects, categories } from './data/projects';

const ITEMS_PER_PAGE = 24;

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [formatFilter, setFormatFilter] = useState('tutorials'); // 'tutorials' | 'shorts' | 'all'
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const featuredProject =
    projects.find((p) => p.youtubeId === 'cFJPEvR0r9w') || projects[0];
  const [selectedProject, setSelectedProject] = useState(featuredProject);
  const [playingId, setPlayingId] = useState(null);
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [contactSent, setContactSent] = useState(false);

  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Reset pagination count whenever filters or search change
  useEffect(() => {
    setVisibleCount(ITEMS_PER_PAGE);
  }, [formatFilter, selectedCategory, searchQuery, activeTab]);

  const buildYoutubeEmbed = (id) =>
    ['https://www.youtube.com', 'embed', id].join('/') + '?autoplay=1';
  const buildYoutubeThumb = (id) =>
    ['https://img.youtube.com', 'vi', id, 'mqdefault.jpg'].join('/');

  const fullTutorialsCount = projects.filter((p) => !p.isShort).length;
  const shortsCount = projects.filter((p) => p.isShort).length;

  const filteredVideos = projects.filter((proj) => {
    const matchesFormat =
      formatFilter === 'all'
        ? true
        : formatFilter === 'shorts'
        ? proj.isShort
        : !proj.isShort;
    const matchesCategory =
      selectedCategory === 'All' || proj.categories?.includes(selectedCategory);
    const matchesSearch =
      proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (proj.description &&
        proj.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFormat && matchesCategory && matchesSearch;
  });

  const visibleVideos = filteredVideos.slice(0, visibleCount);
  const remainingCount = filteredVideos.length - visibleVideos.length;

  const selectCategoryFromMenu = (cat) => {
    setSelectedCategory(cat);
    setActiveTab('videos');
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProjectDetails = (proj) => {
    setSelectedProject(proj);
    setActiveTab('tutorials');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const copyCode = () => {
    if (!selectedProject.code) return;
    navigator.clipboard.writeText(selectedProject.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    const formData = new FormData(e.target);

    try {
      const endpoint = ['https://formsubmit.co', 'ajax', 'shameer50@gmail.com'].join('/');
      await fetch(endpoint, {
        method: 'POST',
        body: formData,
      });
      setContactSent(true);
      e.target.reset();
      setTimeout(() => setContactSent(false), 5000);
    } catch (err) {
      alert('Failed to send message. Please email shameer50@gmail.com directly.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col">
      {/* Top Navigation Header */}
      <header className="border-b border-slate-800 bg-slate-900/95 backdrop-blur sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          {/* Logo */}
          <button
            onClick={() => {
              setActiveTab('home');
              setMobileMenuOpen(false);
            }}
            className="flex items-center gap-3 text-left focus:outline-none"
          >
            <img
              src="/logo.png?v=2"
              alt="TechTrends Logo"
              className="w-10 h-10 rounded-lg object-cover border border-cyan-500/40"
            />
            <div>
              <span className="font-bold text-xl tracking-tight text-white">
                Tech<span className="text-cyan-400">Trends</span>
              </span>
              <p className="text-xs text-slate-400">Electronics & IoT Project Hub</p>
            </div>
          </button>

          {/* Desktop Navigation Menu */}
          <nav className="hidden md:flex items-center gap-1.5 bg-slate-950/80 p-1 rounded-xl border border-slate-800">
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
              onClick={() => setActiveTab('tutorials')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === 'tutorials'
                  ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Project Details</span>
            </button>

            {/* YouTube Videos with Platform Submenu */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                onClick={() => {
                  setActiveTab('videos');
                  setDropdownOpen((prev) => !prev);
                }}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                  activeTab === 'videos'
                    ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Video className="w-4 h-4" />
                <span>YouTube Videos</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {dropdownOpen && (
                <div className="absolute left-0 mt-1 w-56 rounded-xl border border-slate-800 bg-slate-900 shadow-2xl py-2 z-40">
                  <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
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
                        onClick={() => selectCategoryFromMenu(cat)}
                        className={`w-full px-3.5 py-2 text-left text-sm flex items-center justify-between transition ${
                          activeTab === 'videos' && selectedCategory === cat
                            ? 'bg-cyan-500/15 text-cyan-300 font-semibold'
                            : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                        }`}
                      >
                        <span>{cat === 'All' ? 'All Videos' : cat}</span>
                        <span className="text-xs bg-slate-950 text-slate-400 px-2 py-0.5 rounded-full border border-slate-800">
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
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
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="md:hidden p-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-800 bg-slate-900 px-4 py-4 space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  setActiveTab('home');
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium ${
                  activeTab === 'home'
                    ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                    : 'bg-slate-950 text-slate-300'
                }`}
              >
                <HomeIcon className="w-4 h-4" /> Home
              </button>
              <button
                onClick={() => {
                  setActiveTab('tutorials');
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium ${
                  activeTab === 'tutorials'
                    ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                    : 'bg-slate-950 text-slate-300'
                }`}
              >
                <BookOpen className="w-4 h-4" /> Project Details
              </button>
              <button
                onClick={() => {
                  setActiveTab('videos');
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium ${
                  activeTab === 'videos'
                    ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                    : 'bg-slate-950 text-slate-300'
                }`}
              >
                <Video className="w-4 h-4" /> All Videos
              </button>
              <button
                onClick={() => {
                  setActiveTab('contact');
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium ${
                  activeTab === 'contact'
                    ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                    : 'bg-slate-950 text-slate-300'
                }`}
              >
                <Mail className="w-4 h-4" /> Contact Us
              </button>
            </div>

            <div className="pt-2 border-t border-slate-800">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                Platforms Submenu
              </p>
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => selectCategoryFromMenu(cat)}
                    className="text-xs px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:border-cyan-500"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
        {/* 1. HOME TAB */}
        {activeTab === 'home' && (
          <div className="space-y-12">
            {/* Hero Section with Featured Video */}
            <section className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/30 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-5">
                <span className="inline-block text-xs font-semibold uppercase tracking-wider bg-cyan-950 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800">
                  DIY Electronics & IoT Tutorials
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                  Build Real-World <span className="text-cyan-400">ESP32, Arduino & IoT</span> Projects
                </h1>
                <p className="text-slate-300 text-sm sm:text-base">
                  Browse {fullTutorialsCount} step-by-step video tutorials and {shortsCount} quick YouTube Shorts with component lists, wiring guides, and source code from TechTrends.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    onClick={() => {
                      setFormatFilter('tutorials');
                      setActiveTab('videos');
                    }}
                    className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-5 py-2.5 rounded-xl text-sm transition"
                  >
                    Explore {fullTutorialsCount} Tutorials
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      setFormatFilter('shorts');
                      setActiveTab('videos');
                    }}
                    className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-medium px-5 py-2.5 rounded-xl border border-slate-700 text-sm transition"
                  >
                    <Video className="w-4 h-4 text-red-400" />
                    Watch {shortsCount} Shorts
                  </button>
                </div>
              </div>

              {/* Featured Home Video Card */}
              <div className="lg:col-span-6 space-y-3">
                <div className="aspect-video w-full rounded-xl overflow-hidden border border-slate-800 bg-slate-950 shadow-xl">
                  <iframe
                    className="w-full h-full"
                    src={['https://www.youtube.com', 'embed', featuredProject.youtubeId].join('/')}
                    title={featuredProject.title}
                    allowFullScreen
                  />
                </div>
                <div className="flex items-center justify-between gap-3 px-1">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-cyan-400">
                      Featured Build
                    </span>
                    <p className="text-sm font-medium text-white line-clamp-1">
                      {featuredProject.title}
                    </p>
                  </div>
                  <button
                    onClick={() => openProjectDetails(featuredProject)}
                    className="shrink-0 text-xs bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/30 px-3 py-1.5 rounded-lg font-medium transition"
                  >
                    View Project Details
                  </button>
                </div>
              </div>
            </section>

            {/* Explore by Platform Grid */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl sm:text-2xl font-bold">Browse by Platform</h2>
                <button
                  onClick={() => selectCategoryFromMenu('All')}
                  className="text-sm text-cyan-400 hover:underline"
                >
                  View all {projects.length} videos →
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {categories
                  .filter((c) => c !== 'All')
                  .map((cat) => (
                    <button
                      key={cat}
                      onClick={() => selectCategoryFromMenu(cat)}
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
        {activeTab === 'tutorials' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div>
                <div className="flex flex-wrap gap-2">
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
                <p className="text-slate-400 text-sm sm:text-base mt-2">
                  {selectedProject.description}
                </p>
              </div>

              <div className="aspect-video w-full rounded-xl overflow-hidden border border-slate-800 bg-slate-900">
                <iframe
                  className="w-full h-full"
                  src={['https://www.youtube.com', 'embed', selectedProject.youtubeId].join('/')}
                  title={selectedProject.title}
                  allowFullScreen
                />
              </div>

              {selectedProject.sourceCodeUrl && (
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-base font-semibold text-white">Source Code & Circuit Diagram</h2>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Download the complete Arduino/ESP sketch and wiring schematic on GitHub.
                    </p>
                  </div>
                  <a
                    href={selectedProject.sourceCodeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium border border-slate-700 transition"
                  >
                    <Github className="w-4 h-4" />
                    Get Code on GitHub
                  </a>
                </div>
              )}

              {selectedProject.code && (
                <div className="rounded-xl border border-slate-800 bg-slate-900 overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 bg-slate-950">
                    <span className="text-sm font-mono text-slate-400">sketch.ino</span>
                    <button
                      onClick={copyCode}
                      className="flex items-center gap-1.5 text-xs bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-md transition"
                    >
                      {copied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      {copied ? 'Copied!' : 'Copy Code'}
                    </button>
                  </div>
                  <pre className="p-4 text-sm font-mono text-cyan-300 overflow-x-auto">
                    <code>{selectedProject.code}</code>
                  </pre>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
                <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
                  <Wrench className="w-5 h-5 text-cyan-400" />
                  Components Used
                </h2>
                <ul className="space-y-2.5 text-sm text-slate-300">
                  {(selectedProject.parts || []).map((part, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0" />
                      {part}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
                <h2 className="text-lg font-semibold mb-4">More Tutorials</h2>
                <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                  {projects
                    .filter((p) => !p.isShort)
                    .slice(0, 20)
                    .map((proj) => (
                      <button
                        key={proj.id}
                        onClick={() => setSelectedProject(proj)}
                        className={`w-full text-left p-3 rounded-lg border transition ${
                          selectedProject.id === proj.id
                            ? 'bg-cyan-950/50 border-cyan-500 text-white'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <div className="font-medium text-xs sm:text-sm line-clamp-2">
                          {proj.title}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-1">
                          {proj.categories?.join(' • ')}
                        </div>
                      </button>
                    ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. YOUTUBE VIDEOS TAB WITH PAGINATION ("LOAD MORE") */}
        {activeTab === 'videos' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold">YouTube Video Library</h1>
                <p className="text-slate-400 text-sm mt-1">
                  Showing <strong className="text-white">{visibleVideos.length}</strong> of{' '}
                  <strong className="text-white">{filteredVideos.length}</strong> videos
                  {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}.
                </p>
              </div>
              <a
                href="https://www.youtube.com/@TechTrendsShameer"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition self-start"
              >
                Visit Channel
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* Format Toggle + Category Filters + Search */}
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-4">
              {/* Format Switcher */}
              <div className="flex flex-wrap items-center gap-2 pb-3 border-b border-slate-800">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mr-1">
                  Format:
                </span>
                {[
                  { id: 'tutorials', label: `Full Tutorials (${fullTutorialsCount})` },
                  { id: 'shorts', label: `YouTube Shorts (${shortsCount})` },
                  { id: 'all', label: `All (${projects.length})` },
                ].map((fmt) => (
                  <button
                    key={fmt.id}
                    onClick={() => setFormatFilter(fmt.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                      formatFilter === fmt.id
                        ? 'bg-red-600 text-white'
                        : 'bg-slate-950 text-slate-300 border border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {fmt.label}
                  </button>
                ))}
              </div>

              {/* Platform Category Pills */}
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => {
                  const count = projects.filter((p) => {
                    const matchesFmt =
                      formatFilter === 'all'
                        ? true
                        : formatFilter === 'shorts'
                        ? p.isShort
                        : !p.isShort;
                    const matchesCat = cat === 'All' || p.categories?.includes(cat);
                    return matchesFmt && matchesCat;
                  }).length;

                  const isActive = selectedCategory === cat;

                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center gap-1.5 ${
                        isActive
                          ? 'bg-cyan-500 text-slate-950 font-semibold'
                          : 'bg-slate-950 text-slate-300 border border-slate-800 hover:border-cyan-500/40'
                      }`}
                    >
                      <span>{cat}</span>
                      <span
                        className={`text-[11px] px-1.5 py-0.2 rounded-full ${
                          isActive
                            ? 'bg-slate-950/20 text-slate-950'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Search Input */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search 500 projects (e.g., ESP32, Blynk, LoRa, DHT11, Relay)..."
                  className="w-full rounded-lg bg-slate-950 border border-slate-800 pl-10 pr-4 py-2.5 text-sm text-white focus:border-cyan-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Paginated Video Cards Grid */}
            {visibleVideos.length === 0 ? (
              <div className="rounded-xl border border-slate-800 bg-slate-900 p-10 text-center text-slate-400">
                No videos match "{searchQuery}" in {selectedCategory}. Try clicking{' '}
                <strong>All</strong>.
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {visibleVideos.map((proj) => {
                    const isPlaying = playingId === proj.id;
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
                                src={buildYoutubeEmbed(proj.youtubeId)}
                                title={proj.title}
                                allow="autoplay; encrypted-media"
                                allowFullScreen
                              />
                            ) : (
                              <button
                                onClick={() => setPlayingId(proj.id)}
                                className="w-full h-full relative group focus:outline-none"
                              >
                                <img
                                  src={buildYoutubeThumb(proj.youtubeId)}
                                  alt={proj.title}
                                  loading="lazy"
                                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition"
                                />
                                {proj.isShort && (
                                  <span className="absolute top-2.5 left-2.5 bg-red-600 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                                    Short
                                  </span>
                                )}
                                <div className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/10 transition">
                                  <div className="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition">
                                    <Play className="w-5 h-5 fill-current ml-0.5" />
                                  </div>
                                </div>
                              </button>
                            )}
                          </div>

                          <div className="p-4">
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
                            <h3 className="text-sm sm:text-base font-bold mt-2.5 text-white line-clamp-2">
                              {proj.title}
                            </h3>
                          </div>
                        </div>

                        <div className="px-4 pb-4">
                          <button
                            onClick={() => openProjectDetails(proj)}
                            className="w-full flex items-center justify-center gap-2 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 py-2 rounded-lg text-xs sm:text-sm font-medium transition"
                          >
                            <Layers className="w-4 h-4" />
                            View Project Details
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Load More Pagination Controls */}
                {remainingCount > 0 && (
                  <div className="pt-4 flex flex-col items-center gap-2">
                    <button
                      onClick={() => setVisibleCount((prev) => prev + ITEMS_PER_PAGE)}
                      className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-cyan-300 border border-cyan-500/40 font-semibold text-sm transition shadow-lg"
                    >
                      Load More Videos ({Math.min(ITEMS_PER_PAGE, remainingCount)} more of{' '}
                      {remainingCount} remaining)
                    </button>
                    <p className="text-xs text-slate-500">
                      Showing {visibleVideos.length} of {filteredVideos.length} matching videos
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* 4. CONTACT US TAB */}
        {activeTab === 'contact' && (
          <div className="max-w-xl mx-auto">
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-8 space-y-6">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold">Contact TechTrends</h1>
                <p className="text-slate-400 text-sm mt-2">
                  Have a question about a circuit, code error, or project collaboration? Send a message below or email{' '}
                  <a href="mailto:shameer50@gmail.com" className="text-cyan-400 hover:underline">
                    shameer50@gmail.com
                  </a>
                  .
                </p>
              </div>

              {contactSent ? (
                <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-700 text-emerald-300 text-sm">
                  <strong>Message Sent!</strong> Thanks for reaching out to TechTrends. We will reply to your email soon.
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <input type="hidden" name="_subject" value="New TechTrends Website Message!" />
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Enter your name"
                      className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:border-cyan-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Email Address
                    </label>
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
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Message
                    </label>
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
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-900/50 py-6 mt-12">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} TechTrends — Electronics & IoT Project Hub</span>
          <div className="flex gap-4">
            <button onClick={() => setActiveTab('home')} className="hover:text-white">
              Home
            </button>
            <button onClick={() => setActiveTab('tutorials')} className="hover:text-white">
              Project Details
            </button>
            <button onClick={() => setActiveTab('videos')} className="hover:text-white">
              YouTube Videos
            </button>
            <button onClick={() => setActiveTab('contact')} className="hover:text-white">
              Contact Us
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
