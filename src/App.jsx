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
  ChevronDown,
  Github,
  Play,
  Menu,
  X,
  PlusCircle
} from 'lucide-react';
import { projects, categories } from './data/projects';

const ITEMS_PER_PAGE = 24;

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [formatFilter, setFormatFilter] = useState('full'); // 'full' | 'shorts' | 'all'
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [playingId, setPlayingId] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const featuredHomeProject =
    projects.find((p) => p.youtubeId === 'cFJPEvR0r9w') || projects[0];

  const [selectedProject, setSelectedProject] = useState(featuredHomeProject);
  const [contactSent, setContactSent] = useState(false);
  const [sending, setSending] = useState(false);

  // Reset pagination whenever filters or search change
  useEffect(() => {
    setVisibleCount(ITEMS_PER_PAGE);
  }, [selectedCategory, formatFilter, searchQuery, activeTab]);

  const buildYoutubeEmbed = (id) =>
    ['https://www.youtube.com', 'embed', id].join('/');

  const buildYoutubeThumb = (id) =>
    ['https://img.youtube.com', 'vi', id, 'mqdefault.jpg'].join('/');

  const filteredVideos = projects.filter((proj) => {
    const matchesFormat =
      formatFilter === 'all'
        ? true
        : formatFilter === 'shorts'
        ? Boolean(proj.isShort)
        : !proj.isShort;

    const matchesCategory =
      selectedCategory === 'All' || proj.categories?.includes(selectedCategory);

    const matchesSearch =
      proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFormat && matchesCategory && matchesSearch;
  });

  const visibleVideos = filteredVideos.slice(0, visibleCount);
  const hasMore = visibleCount < filteredVideos.length;

  const fullTutorialsCount = projects.filter((p) => !p.isShort).length;
  const shortsCount = projects.filter((p) => Boolean(p.isShort)).length;

  const openProjectDetails = (proj) => {
    setSelectedProject(proj);
    setActiveTab('details');
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectPlatformFromMenu = (category, format = 'full') => {
    setSelectedCategory(category);
    setFormatFilter(format);
    setActiveTab('videos');
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    const formData = new FormData(e.target);

    try {
      await fetch('https://formsubmit.co/ajax/shameer50@gmail.com', {
        method: 'POST',
        body: formData,
      });
      setContactSent(true);
      e.target.reset();
      setTimeout(() => setContactSent(false), 5000);
    } catch (err) {
      alert('Failed to send message. Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col">
      {/* Top Navigation Bar */}
      <header className="border-b border-slate-800 bg-slate-900/95 backdrop-blur sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 py-3.5 flex items-center justify-between gap-4">
          {/* Brand Logo */}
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

            {/* YouTube Videos Menu with Hover & Click Submenu */}
            <div
              className="relative group"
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
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    dropdownOpen ? 'rotate-180 text-cyan-400' : 'group-hover:rotate-180 group-hover:text-cyan-400'
                  }`}
                />
              </button>

              {/* Hover Bridge + Submenu Dropdown */}
              <div
                className={`absolute left-0 top-full pt-2 w-60 z-50 transition-all duration-150 ${
                  dropdownOpen
                    ? 'opacity-100 visible translate-y-0'
                    : 'opacity-0 invisible -translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0'
                }`}
              >
                <div className="rounded-xl border border-slate-700 bg-slate-900 shadow-2xl py-2">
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
                        onClick={() => selectPlatformFromMenu(cat, 'full')}
                        className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-cyan-500/15 hover:text-cyan-300 flex items-center justify-between transition"
                      >
                        <span>{cat === 'All' ? 'All Videos' : cat}</span>
                        <span className="text-xs text-slate-500 bg-slate-950 px-2 py-0.5 rounded-full">
                          {count}
                        </span>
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
              aria-label="Toggle Menu"
              className="md:hidden p-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu with Platform Submenus */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-800 bg-slate-900 px-4 py-4 space-y-3">
            <button
              onClick={() => {
                setActiveTab('home');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium ${
                activeTab === 'home' ? 'bg-cyan-500/15 text-cyan-300' : 'text-slate-300'
              }`}
            >
              <HomeIcon className="w-4 h-4" />
              <span>Home</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('details');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium ${
                activeTab === 'details' ? 'bg-cyan-500/15 text-cyan-300' : 'text-slate-300'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Project Details</span>
            </button>

            <div className="pt-1 pb-2 border-y border-slate-800 space-y-1.5">
              <div className="px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                YouTube Videos by Platform
              </div>
              <div className="grid grid-cols-2 gap-1.5 px-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => selectPlatformFromMenu(cat, 'full')}
                    className="text-left px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300 hover:border-cyan-500/40 hover:text-cyan-300"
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
              className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium ${
                activeTab === 'contact' ? 'bg-cyan-500/15 text-cyan-300' : 'text-slate-300'
              }`}
            >
              <Mail className="w-4 h-4" />
              <span>Contact Us</span>
            </button>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
        {/* 1. HOME TAB */}
        {activeTab === 'home' && (
          <div className="space-y-12">
            {/* Hero Section */}
            <section className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/30 p-6 sm:p-10 flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-1 space-y-5">
                <span className="inline-block text-xs font-semibold uppercase tracking-wider bg-cyan-950 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800">
                  DIY Electronics & IoT Tutorials
                </span>
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                  Build Real-World <span className="text-cyan-400">ESP32, Arduino & IoT</span> Projects
                </h1>
                <p className="text-slate-300 text-base sm:text-lg max-w-2xl">
                  Watch step-by-step circuit tutorials, explore component lists, and build smart home, LoRa, and cloud-connected IoT systems from the TechTrends YouTube channel.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={() => selectPlatformFromMenu('All', 'full')}
                    className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-6 py-3 rounded-xl transition"
                  >
                    Full Tutorials ({fullTutorialsCount})
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => selectPlatformFromMenu('All', 'shorts')}
                    className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-medium px-6 py-3 rounded-xl border border-slate-700 transition"
                  >
                    <Video className="w-4 h-4 text-red-400" />
                    YouTube Shorts ({shortsCount})
                  </button>
                </div>
              </div>

              {/* Featured Home Video */}
              <div className="w-full lg:w-[460px] space-y-2.5">
                <div className="aspect-video w-full rounded-xl overflow-hidden border border-slate-700 bg-slate-950 shadow-xl">
                  <iframe
                    className="w-full h-full"
                    src={buildYoutubeEmbed('cFJPEvR0r9w')}
                    title={featuredHomeProject.title}
                    allowFullScreen
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-slate-400 px-1">
                  <span className="truncate pr-2 font-medium text-slate-300">
                    Featured: {featuredHomeProject.title}
                  </span>
                  <button
                    onClick={() => openProjectDetails(featuredHomeProject)}
                    className="text-cyan-400 hover:underline shrink-0 font-medium"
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
                  onClick={() => selectPlatformFromMenu('All', 'full')}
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
                      onClick={() => selectPlatformFromMenu(cat, 'full')}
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

            {/* Featured Full Tutorials */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold">Popular Full Tutorials</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {projects
                  .filter((p) => !p.isShort)
                  .slice(0, 6)
                  .map((proj) => (
                    <div
                      key={proj.id}
                      className="rounded-xl border border-slate-800 bg-slate-900 overflow-hidden flex flex-col justify-between hover:border-cyan-500/40 transition"
                    >
                      <div>
                        <div className="aspect-video w-full bg-slate-950 relative">
                          <img
                            src={buildYoutubeThumb(proj.youtubeId)}
                            alt={proj.title}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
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
                        </div>
                      </div>
                      <div className="px-5 pb-5">
                        <button
                          onClick={() => openProjectDetails(proj)}
                          className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-cyan-600 hover:text-white text-cyan-300 py-2.5 rounded-lg text-sm font-medium transition"
                        >
                          View Project Details
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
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
                <div className="flex flex-wrap items-center gap-2">
                  {selectedProject.categories?.map((cat) => (
                    <span
                      key={cat}
                      className="text-xs font-semibold uppercase tracking-wider bg-cyan-950 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800"
                    >
                      {cat}
                    </span>
                  ))}
                  {selectedProject.isShort && (
                    <span className="text-xs font-semibold uppercase tracking-wider bg-red-950 text-red-300 px-3 py-1 rounded-full border border-red-800">
                      YouTube Short
                    </span>
                  )}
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

              <div className="flex flex-wrap gap-3">
                <a
                  href={`https://www.youtube.com/watch?v=${selectedProject.youtubeId}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition"
                >
                  <Video className="w-4 h-4" />
                  Watch on YouTube
                  <ExternalLink className="w-4 h-4" />
                </a>

                {selectedProject.sourceCodeUrl && (
                  <a
                    href={selectedProject.sourceCodeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 px-5 py-2.5 rounded-xl text-sm font-medium transition"
                  >
                    <Github className="w-4 h-4" />
                    Get Code on GitHub
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
                <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
                  <Wrench className="w-5 h-5 text-cyan-400" />
                  Components Used
                </h2>
                <ul className="space-y-2.5 text-sm text-slate-300">
                  {selectedProject.parts?.map((part, index) => (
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
                    .slice(0, 15)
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
                        <div className="font-medium text-sm line-clamp-1">{proj.title}</div>
                        <div className="text-xs text-slate-500 mt-1">{proj.board}</div>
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
                  Switch between full step-by-step tutorials and quick YouTube Shorts, or filter by microcontroller platform.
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
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mr-1">
                  Format:
                </span>
                <button
                  onClick={() => setFormatFilter('full')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition ${
                    formatFilter === 'full'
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

              {/* Platform Category Submenus */}
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => {
                  const count = projects.filter((p) => {
                    const matchesFmt =
                      formatFilter === 'all'
                        ? true
                        : formatFilter === 'shorts'
                        ? Boolean(p.isShort)
                        : !p.isShort;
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

              {/* Search Input */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search videos (e.g., LoRa, ESP32-CAM, Air Quality, Blynk, Relay)..."
                  className="w-full rounded-lg bg-slate-950 border border-slate-800 pl-10 pr-4 py-2.5 text-sm text-white focus:border-cyan-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Showing Counter */}
            <div className="flex items-center justify-between text-xs text-slate-400 px-1">
              <span>
                Showing <strong className="text-white">{visibleVideos.length}</strong> of{' '}
                <strong className="text-white">{filteredVideos.length}</strong> videos
              </span>
              {selectedCategory !== 'All' && (
                <button
                  onClick={() => setSelectedCategory('All')}
                  className="text-cyan-400 hover:underline"
                >
                  Reset platform filter
                </button>
              )}
            </div>

            {/* Video Grid */}
            {filteredVideos.length === 0 ? (
              <div className="rounded-xl border border-slate-800 bg-slate-900 p-10 text-center text-slate-400">
                No videos match "{searchQuery}" under {selectedCategory}. Try switching Format to{' '}
                <strong>All</strong>.
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {visibleVideos.map((proj) => {
                    const isPlaying = playingId === proj.id;
                    return (
                      <div
                        key={proj.id}
                        className="rounded-xl border border-slate-800 bg-slate-900 overflow-hidden flex flex-col justify-between hover:border-slate-700 transition"
                      >
                        <div>
                          <div className="aspect-video w-full bg-slate-950 relative group">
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
                                onClick={() => setPlayingId(proj.id)}
                                className="w-full h-full relative block focus:outline-none"
                              >
                                <img
                                  src={buildYoutubeThumb(proj.youtubeId)}
                                  alt={proj.title}
                                  loading="lazy"
                                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                                />
                                <div className="absolute inset-0 bg-black/35 flex items-center justify-center group-hover:bg-black/20 transition">
                                  <div className="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg">
                                    <Play className="w-5 h-5 fill-current ml-0.5" />
                                  </div>
                                </div>
                                {proj.isShort && (
                                  <span className="absolute top-2.5 right-2.5 text-[10px] font-bold uppercase tracking-wider bg-red-600 text-white px-2 py-0.5 rounded">
                                    Short
                                  </span>
                                )}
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
                            View Project Details
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Load More Pagination Button */}
                {hasMore && (
                  <div className="pt-4 flex flex-col items-center gap-2">
                    <button
                      onClick={() => setVisibleCount((prev) => prev + ITEMS_PER_PAGE)}
                      className="inline-flex items-center gap-2 bg-slate-800 hover:bg-cyan-600 text-white font-semibold px-8 py-3 rounded-xl border border-slate-700 hover:border-cyan-500 transition shadow-lg"
                    >
                      <PlusCircle className="w-5 h-5" />
                      Load More Videos ({filteredVideos.length - visibleCount} remaining)
                    </button>
                    <span className="text-xs text-slate-500">
                      Showing {visibleVideos.length} of {filteredVideos.length} videos
                    </span>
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
                  <strong>Message Sent!</strong> Thanks for reaching out to TechTrends. We will get back to you soon.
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
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-900/50 py-6 mt-12">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} TechTrends — Electronics & IoT Project Hub</span>
          <div className="flex gap-4">
            <button onClick={() => setActiveTab('home')} className="hover:text-white">Home</button>
            <button onClick={() => setActiveTab('details')} className="hover:text-white">Project Details</button>
            <button onClick={() => setActiveTab('videos')} className="hover:text-white">YouTube Videos</button>
            <button onClick={() => setActiveTab('contact')} className="hover:text-white">Contact Us</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
