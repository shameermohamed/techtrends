import React, { useState } from 'react';
import {
  Cpu,
  Video,
  Wrench,
  Play,
  Home as HomeIcon,
  BookOpen,
  Mail,
  ArrowRight,
  ExternalLink,
  Send,
  Search,
  Film,
  Smartphone,
  Code2,
  Clock
} from 'lucide-react';
import { projects, categories } from './data/projects';

export default function App() {
  const featuredProject = projects.find((p) => p.youtubeId === 'cFJPEvR0r9w') || projects[0];

  const [activeTab, setActiveTab] = useState('home');
  const [videoFormat, setVideoFormat] = useState('tutorials'); // 'tutorials' | 'shorts' | 'all'
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(featuredProject);
  const [playingVideoId, setPlayingVideoId] = useState(null);
  const [contactSent, setContactSent] = useState(false);
  const [sending, setSending] = useState(false);

  const CONTACT_EMAIL = "shameer50@gmail.com";
  const formSubmitEndpoint = ["https://formsubmit.co", "ajax", CONTACT_EMAIL].join("/");

  const buildYoutubeEmbed = (id) => ["https://www.youtube.com", "embed", id].join("/");
  const buildYoutubeWatch = (id) => ["https://www.youtube.com", "watch?v=" + id].join("/");
  const buildYoutubeThumb = (id) => ["https://img.youtube.com", "vi", id, "hqdefault.jpg"].join("/");

  const formatFiltered = projects.filter((proj) => {
    if (videoFormat === 'tutorials') return !proj.isShort;
    if (videoFormat === 'shorts') return proj.isShort;
    return true;
  });

  const filteredVideos = formatFiltered.filter((proj) => {
    const matchesCategory =
      selectedCategory === 'All' || proj.categories?.includes(selectedCategory);
    const matchesSearch =
      proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const openTutorial = (proj) => {
    setSelectedProject(proj);
    setActiveTab('tutorials');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    const formData = new FormData(e.target);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(formSubmitEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        setContactSent(true);
        e.target.reset();
        setTimeout(() => setContactSent(false), 6000);
      } else {
        alert("Could not send message right now. Please try again.");
      }
    } catch (err) {
      alert("Network error while sending message. Please check your internet connection.");
    } finally {
      setSending(false);
    }
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: HomeIcon },
    { id: 'tutorials', label: 'Project Details', icon: BookOpen },
    { id: 'videos', label: 'YouTube Videos', icon: Video },
    { id: 'contact', label: 'Contact Us', icon: Mail },
  ];

  const fullTutorialsCount = projects.filter((p) => !p.isShort).length;
  const shortsCount = projects.filter((p) => p.isShort).length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 text-left focus:outline-none"
          >
            /*<div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30">
              <Cpu className="w-6 h-6 text-cyan-400" />
            </div>*/
			  <img
					src="/logo.png"
					alt="TechTrends Logo"
					className="w-10 h-10 rounded-lg object-cover border border-cyan-500/40 shadow-sm"
			  />
              <div>
              <span className="font-bold text-xl tracking-tight text-white">
                Tech<span className="text-cyan-400">Trends</span>
              </span>
              <p className="text-xs text-slate-400">Electronics & IoT Project Hub</p>
            </div>
          </button>

          <nav className="flex items-center gap-1 sm:gap-2 bg-slate-950/80 p-1 rounded-xl border border-slate-800">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition ${
                    isActive
                      ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <a
            href="https://www.youtube.com/@TechTrendsShameer"
            target="_blank"
            rel="noreferrer"
            className="hidden md:flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
          >
            <Video className="w-4 h-4" />
            Subscribe
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
        
        {/* 1. HOME TAB */}
        {activeTab === 'home' && (
          <div className="space-y-12">
            <section className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/30 p-8 sm:p-12 flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-1 space-y-5">
                <span className="inline-block text-xs font-semibold uppercase tracking-wider bg-cyan-950 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800">
                  DIY Electronics & IoT Tutorials
                </span>
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                  Build Real-World <span className="text-cyan-400">ESP32, Arduino & IoT</span> Projects
                </h1>
                <p className="text-slate-300 text-base sm:text-lg max-w-2xl">
                  Browse step-by-step hardware builds, sensor guides, quick YouTube Shorts, and smart home automation tutorials from the TechTrends channel.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    onClick={() => {
                      setVideoFormat('tutorials');
                      setActiveTab('videos');
                    }}
                    className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-6 py-3 rounded-xl transition"
                  >
                    Browse Full Tutorials
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      setVideoFormat('shorts');
                      setActiveTab('videos');
                    }}
                    className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-medium px-6 py-3 rounded-xl border border-slate-700 transition"
                  >
                    <Smartphone className="w-4 h-4 text-cyan-400" />
                    Watch YouTube Shorts
                  </button>
                </div>
              </div>

              {/* Featured Video Preview Card on Home (cFJPEvR0r9w) */}
              <div className="w-full lg:w-[440px] rounded-xl overflow-hidden border border-slate-800 bg-slate-950 shadow-xl">
                <div className="aspect-video w-full">
                  <iframe
                    className="w-full h-full"
                    src={buildYoutubeEmbed('cFJPEvR0r9w')}
                    title="How to Monitor Air Quality | Air Quality Monitoring System | ESP8266 | Blynk IOT Projects"
                    allowFullScreen
                  />
                </div>
                <div className="p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-[11px] font-semibold text-cyan-400 uppercase tracking-wider">
                      Featured IoT Tutorial
                    </span>
                    <h3 className="text-sm font-bold text-white mt-0.5 truncate">
                      {featuredProject.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => openTutorial(featuredProject)}
                    className="shrink-0 text-xs bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/30 px-3 py-1.5 rounded-lg font-medium transition"
                  >
                    Details
                  </button>
                </div>
              </div>
            </section>

            {/* Explore by Platform */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Explore by Platform</h2>
                <button
                  onClick={() => setActiveTab('videos')}
                  className="text-sm text-cyan-400 hover:underline"
                >
                  View all videos →
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {categories.filter((c) => c !== 'All').map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setVideoFormat('all');
                      setActiveTab('videos');
                    }}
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

            {/* Featured Full Tutorials Grid */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Top Full Tutorials</h2>
                <button
                  onClick={() => {
                    setVideoFormat('tutorials');
                    setActiveTab('videos');
                  }}
                  className="text-sm text-cyan-400 hover:underline"
                >
                  See all {fullTutorialsCount} tutorials →
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {projects.filter((p) => !p.isShort).slice(0, 6).map((proj) => (
                  <div
                    key={proj.id}
                    className="rounded-xl border border-slate-800 bg-slate-900 overflow-hidden flex flex-col justify-between hover:border-slate-700 transition"
                  >
                    <div>
                      <div
                        onClick={() => openTutorial(proj)}
                        className="relative aspect-video w-full bg-slate-950 cursor-pointer group overflow-hidden"
                      >
                        <img
                          src={buildYoutubeThumb(proj.youtubeId)}
                          alt={proj.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/15 transition">
                          <div className="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg">
                            <Play className="w-5 h-5 fill-current ml-0.5" />
                          </div>
                        </div>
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
                        <h3 className="text-sm font-bold mt-2 text-white line-clamp-2">{proj.title}</h3>
                      </div>
                    </div>
                    <div className="px-4 pb-4">
                      <button
                        onClick={() => openTutorial(proj)}
                        className="w-full flex items-center justify-center gap-2 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 py-2 rounded-lg text-xs font-medium transition"
                      >
                        <Play className="w-3.5 h-3.5" />
                        Watch & View Details
                      </button>
                    </div>
                  </div>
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
                  {selectedProject.isShort && (
                    <span className="text-xs font-semibold uppercase tracking-wider bg-rose-950 text-rose-300 px-3 py-1 rounded-full border border-rose-800">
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
                  {selectedProject.publishedAt && (
                    <span className="text-xs text-slate-400 py-1 px-2">
                      Published: {selectedProject.publishedAt}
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

              {/* GitHub Source Code Link (when available) */}
              {selectedProject.sourceCodeUrl && (
                <div className="rounded-xl border border-cyan-800/50 bg-cyan-950/20 p-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5 text-sm text-cyan-200">
                    <Code2 className="w-5 h-5 text-cyan-400 shrink-0" />
                    <span>Official Arduino / ESP8266 Source Code & Libraries on GitHub</span>
                  </div>
                  <a
                    href={selectedProject.sourceCodeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-4 py-2 rounded-lg text-xs font-semibold transition"
                  >
                    Get Code on GitHub
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              {/* Video Chapters / Timestamps (when available) */}
              {selectedProject.timestamps && selectedProject.timestamps.length > 0 && (
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 space-y-3">
                  <h2 className="text-base font-semibold flex items-center gap-2 text-white">
                    <Clock className="w-4 h-4 text-cyan-400" />
                    Video Chapters & Setup Steps
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {selectedProject.timestamps.map((ts, i) => (
                      <div key={i} className="flex items-center gap-2.5 p-2 rounded-lg bg-slate-950 border border-slate-800/80">
                        <span className="font-mono font-semibold text-cyan-400">{ts.time}</span>
                        <span className="text-slate-300">{ts.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                <div className="text-sm text-slate-300">
                  Want to ask a question or check the video description links?
                </div>
                <a
                  href={buildYoutubeWatch(selectedProject.youtubeId)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
                >
                  Open on YouTube
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
                <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
                  <Wrench className="w-5 h-5 text-cyan-400" />
                  Components Used
                </h2>
                <ul className="space-y-2.5 text-sm text-slate-300">
                  {selectedProject.parts.map((part, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-cyan-400" />
                      {part}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
                <h2 className="text-lg font-semibold mb-4">More Tutorials</h2>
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
                      <div className="font-medium text-sm line-clamp-1">{proj.title}</div>
                      <div className="text-xs text-slate-500 mt-1">
                        {proj.board} • {proj.isShort ? 'Short' : 'Full Tutorial'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. YOUTUBE VIDEOS TAB WITH FORMAT TOGGLE & PLATFORM SUBMENUS */}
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

            {/* Format Toggle + Category Submenus + Search Bar */}
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-4">
              <div className="flex flex-wrap items-center gap-2 pb-3 border-b border-slate-800">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 mr-2">
                  Format:
                </span>
                <button
                  onClick={() => setVideoFormat('tutorials')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
                    videoFormat === 'tutorials'
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-slate-950 text-slate-300 border border-slate-800 hover:border-emerald-500/40'
                  }`}
                >
                  <Film className="w-4 h-4" />
                  <span>Full Tutorials ({fullTutorialsCount})</span>
                </button>
                <button
                  onClick={() => setVideoFormat('shorts')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
                    videoFormat === 'shorts'
                      ? 'bg-rose-500 text-white'
                      : 'bg-slate-950 text-slate-300 border border-slate-800 hover:border-rose-500/40'
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                  <span>YouTube Shorts ({shortsCount})</span>
                </button>
                <button
                  onClick={() => setVideoFormat('all')}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition ${
                    videoFormat === 'all'
                      ? 'bg-slate-700 text-white'
                      : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
                  }`}
                >
                  All ({projects.length})
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => {
                  const count =
                    cat === 'All'
                      ? formatFiltered.length
                      : formatFiltered.filter((p) => p.categories?.includes(cat)).length;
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
                  placeholder="Search projects (e.g., ESP32, Blynk, LoRa, DHT11, GSM)..."
                  className="w-full rounded-lg bg-slate-950 border border-slate-800 pl-10 pr-4 py-2.5 text-sm text-white focus:border-cyan-500 focus:outline-none"
                />
              </div>
            </div>

            {filteredVideos.length === 0 ? (
              <div className="rounded-xl border border-slate-800 bg-slate-900 p-10 text-center text-slate-400">
                No videos match "{searchQuery}" in {selectedCategory}. Try switching Format to <strong>All</strong> or Category to <strong>All</strong>.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredVideos.map((proj) => {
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
                              src={buildYoutubeEmbed(proj.youtubeId) + "?autoplay=1"}
                              title={proj.title}
                              allow="autoplay; encrypted-media"
                              allowFullScreen
                            />
                          ) : (
                            <div
                              onClick={() => setPlayingVideoId(proj.id)}
                              className="w-full h-full cursor-pointer group relative overflow-hidden"
                            >
                              <img
                                src={buildYoutubeThumb(proj.youtubeId)}
                                alt={proj.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                                loading="lazy"
                              />
                              <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/15 transition">
                                <div className="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg">
                                  <Play className="w-5 h-5 fill-current ml-0.5" />
                                </div>
                              </div>
                              {proj.isShort && (
                                <span className="absolute top-2.5 right-2.5 text-[10px] font-bold uppercase bg-rose-600 text-white px-2 py-0.5 rounded shadow">
                                  Short
                                </span>
                              )}
                            </div>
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
                          <h3 className="text-base font-bold mt-2.5 text-white line-clamp-2">{proj.title}</h3>
                          <p className="text-xs text-slate-400 mt-1.5 line-clamp-2">{proj.description}</p>
                        </div>
                      </div>

                      <div className="px-5 pb-5 flex gap-2">
                        <button
                          onClick={() => openTutorial(proj)}
                          className="flex-1 flex items-center justify-center gap-1.5 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 py-2.5 rounded-lg text-xs font-medium transition"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          View Project Details
                        </button>
                        <a
                          href={buildYoutubeWatch(proj.youtubeId)}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-2.5 rounded-lg bg-slate-800 hover:bg-red-600 text-slate-300 hover:text-white transition flex items-center justify-center"
                          title="Watch on YouTube"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Full Channel Uploads Playlist */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 space-y-4 mt-8">
              <div>
                <h2 className="text-xl font-bold">Complete Channel Uploads Playlist (All 570+ Videos)</h2>
                <p className="text-xs text-slate-400 mt-1">
                  Use the playlist menu icon in the top-right corner of the video player below to browse every upload on Tech Trends Shameer.
                </p>
              </div>
              <div className="aspect-video w-full rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
                <iframe
                  className="w-full h-full"
                  src={["https://www.youtube.com", "embed", "videoseries?list=UUtZIOS1K70QwGrD6SG9IiuQ"].join("/")}
                  title="Tech Trends Shameer All Uploads"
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
                  Have a question about a circuit, project idea, or collaboration? Send a message below or email{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-cyan-400 hover:underline">
                    {CONTACT_EMAIL}
                  </a>.
                </p>
              </div>
              {contactSent ? (
                <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-700 text-emerald-300 text-sm">
                  <strong>Message Sent!</strong> Thanks for reaching out to TechTrends. Your message has been forwarded to {CONTACT_EMAIL}.
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <input type="hidden" name="_subject" value="New TechTrends Website Message!" />
                  <input type="hidden" name="_captcha" value="false" />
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
            <button onClick={() => setActiveTab('tutorials')} className="hover:text-white">Project Details</button>
            <button onClick={() => setActiveTab('videos')} className="hover:text-white">YouTube Videos</button>
            <button onClick={() => setActiveTab('contact')} className="hover:text-white">Contact Us</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
