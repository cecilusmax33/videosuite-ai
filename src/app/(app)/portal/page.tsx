"use client";

import { useState } from "react";
import Link from "next/link";
import {
  LogIn,
  Mail,
  Lock,
  User,
  Play,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Film,
  FileText,
  Palette,
  Users,
  BookOpen,
  Zap,
  Shield,
  Globe,
} from "lucide-react";

const agentIcons = [
  { icon: FileText, gradient: "from-violet-500 to-purple-700", name: "Script Coverage" },
  { icon: Film, gradient: "from-blue-500 to-cyan-700", name: "Premiere Pro Pal" },
  { icon: Palette, gradient: "from-orange-500 to-amber-700", name: "DaVinci Resolve" },
  { icon: Users, gradient: "from-emerald-500 to-teal-700", name: "Filmmaker Meetup" },
  { icon: BookOpen, gradient: "from-rose-500 to-pink-700", name: "PDF Buddy" },
];

export default function PortalPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  if (!isLoggedIn) {
    return (
      <div className="flex items-center justify-center min-h-full p-6">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-blue-600 flex items-center justify-center mx-auto mb-4">
              <Play className="w-7 h-7 text-white fill-white" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Member Portal</h2>
            <p className="text-dark-200 text-sm">Sign in to access all features and save your work</p>
          </div>

          <div className="glass rounded-2xl p-8">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-dark-200 mb-1.5">Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full bg-dark-700/50 border border-dark-500/30 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-dark-400 focus:outline-none focus:border-violet-500/50 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-dark-200 mb-1.5">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-dark-700/50 border border-dark-500/30 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-dark-400 focus:outline-none focus:border-violet-500/50 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-dark-200 mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full bg-dark-700/50 border border-dark-500/30 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-dark-400 focus:outline-none focus:border-violet-500/50 transition-colors"
                  />
                </div>
              </div>
              <button
                onClick={() => setIsLoggedIn(true)}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-semibold text-sm hover:from-violet-500 hover:to-blue-500 transition-all glow-violet flex items-center justify-center gap-2"
              >
                <LogIn className="w-4 h-4" />
                Sign In
              </button>
            </div>
            <div className="mt-4 text-center text-xs text-dark-400">
              Don&apos;t have an account?{" "}
              <button onClick={() => setIsLoggedIn(true)} className="text-violet-400 hover:text-violet-300">
                Sign up free
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 space-y-8">
      {/* Welcome */}
      <div className="glass rounded-2xl p-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-violet-600/10 via-blue-600/5 to-transparent pointer-events-none" />
        <div className="relative">
          <div className="flex items-center gap-2 text-sm text-violet-300 mb-2">
            <CheckCircle2 className="w-4 h-4" />
            Member Portal
          </div>
          <h2 className="text-2xl font-bold text-white mb-1">
            Welcome, {name || "Creator"}!
          </h2>
          <p className="text-dark-200 text-sm">
            You have full access to all 5 AI agents, 4 reference documents, and saved conversations.
          </p>
        </div>
      </div>

      {/* Membership Benefits */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-5 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-violet-400" />
          Your Benefits
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              icon: Zap,
              title: "Unlimited AI Chats",
              desc: "No limits on conversations with any agent",
              color: "text-violet-400",
            },
            {
              icon: Shield,
              title: "Saved Conversations",
              desc: "All your chats are saved and searchable",
              color: "text-blue-400",
            },
            {
              icon: Globe,
              title: "Document Access",
              desc: "Full access to all 4 reference documents",
              color: "text-emerald-400",
            },
          ].map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div key={benefit.title} className="glass rounded-xl p-5">
                <Icon className={`w-8 h-8 ${benefit.color} mb-3`} />
                <h4 className="text-sm font-semibold text-white mb-1">{benefit.title}</h4>
                <p className="text-xs text-dark-300">{benefit.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Agent Access */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-5">Your AI Agents</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {agentIcons.map((a) => {
            const Icon = a.icon;
            return (
              <Link
                key={a.name}
                href={`/agents/${a.name.toLowerCase().replace(/\s+/g, "-").replace("pro-pal", "pro")}`}
                className="group glass rounded-xl p-4 text-center hover:border-violet-500/20 transition-all"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${a.gradient} flex items-center justify-center mx-auto mb-3`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-xs font-semibold text-white group-hover:text-violet-300 transition-colors">
                  {a.name}
                </h4>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Account */}
      <div className="glass rounded-xl p-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-semibold text-white">Account Details</h4>
            <p className="text-xs text-dark-300 mt-1">
              {email || "creator@videosuite.ai"} • Member • Free Plan
            </p>
          </div>
          <button
            onClick={() => setIsLoggedIn(false)}
            className="px-4 py-2 rounded-lg bg-dark-600/30 text-dark-200 text-xs font-medium hover:bg-dark-600/50 hover:text-white transition-colors"
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
