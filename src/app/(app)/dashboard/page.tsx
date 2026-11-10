"use client";

import Link from "next/link";
import {
  FileText,
  Film,
  Palette,
  Users,
  BookOpen,
  ArrowRight,
  Sparkles,
  Clock,
  MessageSquare,
  BookCopy,
} from "lucide-react";

const agents = [
  {
    id: "script-coverage",
    name: "AI Script Coverage Generator",
    icon: FileText,
    gradient: "from-violet-500 to-purple-700",
    description: "Analyze scripts, generate coverage reports",
    tag: "Writing",
    recentQuery: "Generate coverage for a 120-page thriller script",
  },
  {
    id: "premiere-pro",
    name: "Adobe Premiere Pro Pal",
    icon: Film,
    gradient: "from-blue-500 to-cyan-700",
    description: "Premiere Pro editing help & shortcuts",
    tag: "Editing",
    recentQuery: "How do I create a proxy workflow for 4K footage?",
  },
  {
    id: "davinci-resolve",
    name: "DaVinci Resolve 17 Guide Bot",
    icon: Palette,
    gradient: "from-orange-500 to-amber-700",
    description: "Master DaVinci Resolve 17 workflows",
    tag: "Editing",
    recentQuery: "Explain the node-based color grading workflow",
  },
  {
    id: "filmmaker-meetup",
    name: "Filmmaker Meetup Info-bot",
    icon: Users,
    gradient: "from-emerald-500 to-teal-700",
    description: "Find events, meetups & collaborators",
    tag: "Community",
    recentQuery: "Find filmmaker meetups in Los Angeles this month",
  },
  {
    id: "pdf-buddy",
    name: "PDF Buddy",
    icon: BookOpen,
    gradient: "from-rose-500 to-pink-700",
    description: "Chat with & analyze PDF documents",
    tag: "Documents",
    recentQuery: "Summarize the key color grading workflows in the Premiere manual",
  },
];

const recentActivity = [
  { agent: "Script Coverage", query: "Coverage for short film script", time: "2 min ago" },
  { agent: "Premiere Pro Pal", query: "Lumetri color grading tips", time: "15 min ago" },
  { agent: "PDF Buddy", query: "Extract audio mixing chapter", time: "1 hour ago" },
  { agent: "DaVinci Resolve", query: "Fusion page basics", time: "3 hours ago" },
];

export default function DashboardPage() {
  return (
    <div className="p-6 lg:p-8 space-y-8">
      {/* Welcome banner */}
      <div className="relative glass rounded-2xl p-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-violet-600/10 via-blue-600/5 to-transparent pointer-events-none" />
        <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-sm text-violet-300 mb-2">
              <Sparkles className="w-4 h-4" />
              Welcome back
            </div>
            <h2 className="text-2xl font-bold text-white mb-1">Your AI Video Suite</h2>
            <p className="text-dark-200">5 agents ready to assist with your video production workflow.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="glass-light rounded-lg px-4 py-2 text-center">
              <div className="text-lg font-bold text-violet-300">5</div>
              <div className="text-xs text-dark-300">Agents</div>
            </div>
            <div className="glass-light rounded-lg px-4 py-2 text-center">
              <div className="text-lg font-bold text-blue-300">4</div>
              <div className="text-xs text-dark-300">Docs</div>
            </div>
          </div>
        </div>
      </div>

      {/* Agent Cards */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-violet-400" />
            AI Agents
          </h3>
          <span className="text-xs text-dark-300">Click to start chatting</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {agents.map((agent) => {
            const Icon = agent.icon;
            return (
              <Link
                key={agent.id}
                href={`/agents/${agent.id}`}
                className="group glass rounded-xl p-5 hover:border-violet-500/30 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${agent.gradient} flex items-center justify-center flex-shrink-0`}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-sm font-semibold text-white group-hover:text-violet-300 transition-colors truncate">
                        {agent.name}
                      </h4>
                    </div>
                    <p className="text-xs text-dark-300 mb-3">{agent.description}</p>
                    <div className="flex items-center gap-1.5 text-xs text-dark-200 bg-dark-700/50 rounded-md px-2 py-1.5">
                      <MessageSquare className="w-3 h-3 text-violet-400 flex-shrink-0" />
                      <span className="truncate">{agent.recentQuery}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded bg-dark-600/50 text-[10px] text-dark-300 font-medium">
                    {agent.tag}
                  </span>
                  <span className="text-xs text-violet-400 group-hover:text-violet-300 flex items-center gap-1 transition-colors">
                    Open <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="glass rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
            <Clock className="w-4 h-4 text-blue-400" />
            Recent Activity
          </h3>
          <div className="space-y-3">
            {recentActivity.map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-dark-700/30 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-dark-600/50 flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="w-4 h-4 text-dark-300" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium text-dark-100">{item.query}</div>
                  <div className="text-[10px] text-dark-400 mt-0.5">
                    {item.agent} • {item.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Resources */}
        <div className="glass rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
            <BookCopy className="w-4 h-4 text-emerald-400" />
            Reference Documents
          </h3>
          <div className="space-y-3">
            {[
              { name: "Adobe Premiere Manual — Part 1", pages: 245, cat: "Premiere Pro" },
              { name: "Adobe Premiere Manual — Part 2", pages: 312, cat: "Premiere Pro" },
              { name: "Adobe Premiere Manual — Part 3", pages: 198, cat: "Premiere Pro" },
              { name: "DaVinci Resolve 17 Beginner's Guide", pages: 428, cat: "DaVinci Resolve" },
            ].map((doc) => (
              <div key={doc.name} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-dark-700/30 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600/20 to-blue-600/20 flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-4 h-4 text-violet-300" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium text-dark-100 truncate">{doc.name}</div>
                  <div className="text-[10px] text-dark-400 mt-0.5">
                    {doc.cat} • {doc.pages} pages
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Link
            href="/documents"
            className="mt-4 flex items-center gap-1.5 text-xs text-violet-400 hover:text-violet-300 transition-colors"
          >
            View all documents <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
