"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Film,
  Palette,
  FileText,
  Users,
  BookOpen,
  Sparkles,
  ArrowRight,
  Zap,
  Shield,
  Globe,
  ChevronRight,
  Star,
  MonitorPlay,
  Clapperboard,
  Frame,
  Cpu,
} from "lucide-react";
import CrossPromoFooter from "@/components/CrossPromoFooter";

const agents = [
  {
    id: "script-coverage",
    name: "AI Script Coverage Generator",
    icon: FileText,
    gradient: "from-violet-500 to-purple-700",
    glowClass: "glow-violet",
    description: "Professional script analysis with scene breakdowns, character arcs, and budget estimates.",
    tag: "Writing",
  },
  {
    id: "premiere-pro",
    name: "Adobe Premiere Pro Pal",
    icon: Film,
    gradient: "from-blue-500 to-cyan-700",
    glowClass: "glow-blue",
    description: "Instant help with editing, shortcuts, color grading, and troubleshooting in Premiere Pro.",
    tag: "Editing",
  },
  {
    id: "davinci-resolve",
    name: "DaVinci Resolve 17 Guide Bot",
    icon: Palette,
    gradient: "from-orange-500 to-amber-700",
    glowClass: "glow-orange",
    description: "Master Cut, Edit, Color, Fairlight, Fusion & Delivery pages in DaVinci Resolve 17.",
    tag: "Editing",
  },
  {
    id: "filmmaker-meetup",
    name: "Filmmaker Meetup Info-bot",
    icon: Users,
    gradient: "from-emerald-500 to-teal-700",
    glowClass: "glow-emerald",
    description: "Find meetups, festivals, workshops, and collaboration opportunities near you.",
    tag: "Community",
  },
  {
    id: "pdf-buddy",
    name: "PDF Buddy",
    icon: BookOpen,
    gradient: "from-rose-500 to-pink-700",
    glowClass: "glow-rose",
    description: "Chat with PDFs — ask questions, get summaries, extract key info from manuals & guides.",
    tag: "Documents",
  },
];

const features = [
  {
    icon: Cpu,
    title: "5 Specialized AI Agents",
    description: "Each agent is expertly trained for specific video editing and production tasks.",
    gradient: "from-violet-500 to-blue-500",
  },
  {
    icon: Shield,
    title: "Professional-Grade Coverage",
    description: "Industry-standard script analysis and production recommendations.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Globe,
    title: "Community Connected",
    description: "Find events, meetups, and collaborators in the global filmmaking community.",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    icon: Zap,
    title: "Instant Expert Help",
    description: "Get answers to any editing question in seconds, not hours of searching manuals.",
    gradient: "from-orange-500 to-amber-500",
  },
];

const stats = [
  { value: "5", label: "AI Agents" },
  { value: "4", label: "Reference Docs" },
  { value: "7", label: "Pages" },
  { value: "∞", label: "Possibilities" },
];

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 grid-pattern pointer-events-none" />
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-[120px] animate-pulse-glow pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] animate-pulse-glow pointer-events-none" />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-800/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2.5">
              <Image
                src="/brand/videosuite-ai-icon.png"
                alt="VideoSuite AI"
                width={36}
                height={36}
                className="rounded-lg shrink-0"
                priority
              />
              <span className="text-lg font-bold gradient-text">VideoSuite AI</span>
            </Link>
            <div className="hidden md:flex items-center gap-6 text-sm text-dark-200">
              <a href="#agents" className="hover:text-white transition-colors">Agents</a>
              <a href="#features" className="hover:text-white transition-colors">Features</a>
              <a href="#documents" className="hover:text-white transition-colors">Documents</a>
              <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            </div>
            <Link
              href="/dashboard"
              className="px-5 py-2 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 text-white text-sm font-medium hover:from-violet-500 hover:to-blue-500 transition-all glow-violet"
            >
              Launch App
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-light text-sm text-violet-300 mb-6 transition-all duration-700 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <Sparkles className="w-4 h-4" />
            AI-Powered Video Creator Platform
          </div>

          <h1
            className={`text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 transition-all duration-700 delay-100 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <span className="gradient-text">Create Better Videos</span>
            <br />
            <span className="text-white">with AI at Your Side</span>
          </h1>

          <p
            className={`text-lg sm:text-xl text-dark-200 max-w-2xl mx-auto mb-10 leading-relaxed transition-all duration-700 delay-200 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            The modern video creator&apos;s AI command center. Get expert assistance with Premiere Pro,
            DaVinci Resolve, script coverage, filmmaker networking, and document analysis — all in one platform.
          </p>

          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-300 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <Link
              href="/dashboard"
              className="group px-8 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-semibold text-lg hover:from-violet-500 hover:to-blue-500 transition-all glow-violet flex items-center gap-2"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="#agents"
              className="px-8 py-3.5 rounded-xl glass-light text-dark-100 font-medium text-lg hover:bg-dark-600/50 transition-all flex items-center gap-2"
            >
              Explore Agents
              <ChevronRight className="w-5 h-5" />
            </a>
          </div>

          {/* Stats */}
          <div
            className={`flex items-center justify-center gap-8 sm:gap-12 mt-16 transition-all duration-700 delay-400 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold gradient-text">{stat.value}</div>
                <div className="text-sm text-dark-300 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Agent Cards Section */}
      <section id="agents" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              5 Specialized <span className="gradient-text">AI Agents</span>
            </h2>
            <p className="text-dark-200 text-lg max-w-2xl mx-auto">
              Each agent is purpose-built for a specific aspect of video creation and editing.
              Get expert-level assistance instantly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {agents.map((agent, idx) => {
              const Icon = agent.icon;
              return (
                <Link
                  key={agent.id}
                  href={`/agents/${agent.id}`}
                  className={`group relative glass rounded-2xl p-6 hover:border-violet-500/30 transition-all duration-300 ${
                    idx === 0 ? "md:col-span-2 lg:col-span-2" : ""
                  }`}
                >
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative">
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${agent.gradient} flex items-center justify-center`}
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <span className="px-3 py-1 rounded-full bg-dark-600/50 text-xs text-dark-200 font-medium">
                        {agent.tag}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-violet-300 transition-colors">
                      {agent.name}
                    </h3>
                    <p className="text-dark-200 text-sm leading-relaxed mb-4">{agent.description}</p>
                    <div className="flex items-center text-violet-400 text-sm font-medium group-hover:text-violet-300 transition-colors">
                      Start chatting
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Why <span className="gradient-text">VideoSuite AI</span>?
            </h2>
            <p className="text-dark-200 text-lg max-w-2xl mx-auto">
              Built by video creators, for video creators. Every feature designed to accelerate your workflow.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="glass rounded-2xl p-8">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                  <p className="text-dark-200 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Documents Section */}
      <section id="documents" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Reference <span className="gradient-text">Documents</span>
            </h2>
            <p className="text-dark-200 text-lg max-w-2xl mx-auto">
              Our AI agents are powered by professional reference materials including official software manuals and guides.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { name: "Adobe Premiere Manual — Part 1", pages: 245, size: "12.4 MB", cat: "Premiere Pro" },
              { name: "Adobe Premiere Manual — Part 2", pages: 312, size: "15.8 MB", cat: "Premiere Pro" },
              { name: "Adobe Premiere Manual — Part 3", pages: 198, size: "10.2 MB", cat: "Premiere Pro" },
              { name: "DaVinci Resolve 17 Beginner's Guide", pages: 428, size: "22.1 MB", cat: "DaVinci Resolve" },
            ].map((doc) => (
              <div key={doc.name} className="glass rounded-xl p-5 hover:border-violet-500/20 transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-600/30 to-blue-600/30 flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-violet-300" />
                  </div>
                  <span className="px-2 py-0.5 rounded bg-dark-600/50 text-xs text-dark-300">{doc.cat}</span>
                </div>
                <h4 className="text-sm font-semibold text-white mb-2">{doc.name}</h4>
                <div className="flex items-center gap-3 text-xs text-dark-300">
                  <span>{doc.pages} pages</span>
                  <span>•</span>
                  <span>{doc.size}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Pricing Section */}
      <section id="pricing" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="glass rounded-3xl p-10 sm:p-14 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 via-transparent to-blue-600/10 pointer-events-none" />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Ready to Level Up Your <span className="gradient-text">Video Production</span>?
              </h2>
              <p className="text-dark-200 text-lg max-w-xl mx-auto mb-8">
                Join thousands of video creators using AI to streamline their editing workflow.
                Start free — no credit card required.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/dashboard"
                  className="group px-8 py-4 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-semibold text-lg hover:from-violet-500 hover:to-blue-500 transition-all glow-violet flex items-center gap-2"
                >
                  Launch VideoSuite AI
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
              <div className="flex items-center justify-center gap-6 mt-8 text-sm text-dark-300">
                <span className="flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-violet-400" /> Free to start
                </span>
                <span className="flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-blue-400" /> No credit card
                </span>
                <span className="flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-emerald-400" /> All 5 agents
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-dark-600/30 py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <CrossPromoFooter />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <Image
                src="/brand/videosuite-ai-icon.png"
                alt="VideoSuite AI"
                width={32}
                height={32}
                className="rounded-lg shrink-0"
              />
              <span className="text-sm font-bold gradient-text">VideoSuite AI</span>
            </div>
            <div className="flex items-center gap-6 text-xs text-dark-300">
              <span>5 AI Agents</span>
              <span>•</span>
              <span>4 Reference Docs</span>
              <span>•</span>
              <span>7 Pages</span>
              <span>•</span>
              <span>Member Portal</span>
            </div>
            <div className="text-xs text-dark-400">
              © {new Date().getFullYear()} VideoSuite AI
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
