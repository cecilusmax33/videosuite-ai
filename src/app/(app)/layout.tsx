"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Film,
  Palette,
  Users,
  BookOpen,
  BookCopy,
  LogIn,
  Menu,
  X,
  ChevronLeft,
  Coins,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Script Coverage", href: "/agents/script-coverage", icon: FileText, color: "text-violet-400" },
  { label: "Premiere Pro Pal", href: "/agents/premiere-pro", icon: Film, color: "text-blue-400" },
  { label: "DaVinci Resolve", href: "/agents/davinci-resolve", icon: Palette, color: "text-orange-400" },
  { label: "Filmmaker Meetup", href: "/agents/filmmaker-meetup", icon: Users, color: "text-emerald-400" },
  { label: "PDF Buddy", href: "/agents/pdf-buddy", icon: BookOpen, color: "text-rose-400" },
  { label: "Documents", href: "/documents", icon: BookCopy },
  { label: "Member Portal", href: "/portal", icon: LogIn },
  { label: "Buy Credits", href: "/buy", icon: Coins, color: "text-amber-400" },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 flex flex-col bg-dark-800 border-r border-dark-600/30 transition-all duration-300 ${
          collapsed ? "w-[68px]" : "w-64"
        } ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        {/* Sidebar header */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-dark-600/30">
          {!collapsed && (
            <Link href="/dashboard" className="flex items-center gap-2.5">
              <Image
                src="/brand/videosuite-ai-icon.png"
                alt="VideoSuite AI"
                width={32}
                height={32}
                className="rounded-lg shrink-0"
                priority
              />
              <span className="text-base font-bold gradient-text">VideoSuite AI</span>
            </Link>
          )}
          {collapsed && (
            <Link href="/dashboard" className="mx-auto shrink-0">
              <Image
                src="/brand/videosuite-ai-icon.png"
                alt="VideoSuite AI"
                width={32}
                height={32}
                className="rounded-lg"
                priority
              />
            </Link>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex items-center justify-center w-7 h-7 rounded-md hover:bg-dark-600/50 text-dark-300 hover:text-white transition-colors"
          >
            <ChevronLeft className={`w-4 h-4 transition-transform ${collapsed ? "rotate-180" : ""}`} />
          </button>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden flex items-center justify-center w-7 h-7 rounded-md hover:bg-dark-600/50 text-dark-300"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? "bg-violet-600/20 text-violet-300 border border-violet-500/20"
                    : "text-dark-200 hover:bg-dark-600/30 hover:text-white border border-transparent"
                } ${collapsed ? "justify-center" : ""}`}
                title={collapsed ? item.label : undefined}
              >
                <Icon className={`w-5 h-5 flex-shrink-0 ${item.color || ""}`} />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Sidebar footer */}
        {!collapsed && (
          <div className="p-4 border-t border-dark-600/30">
            <div className="glass-light rounded-lg p-3">
              <div className="text-xs font-medium text-violet-300 mb-1">Member Portal</div>
              <div className="text-xs text-dark-300">Access all features & saved work</div>
            </div>
          </div>
        )}
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="flex items-center justify-between h-16 px-4 border-b border-dark-600/30 bg-dark-800/50">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden flex items-center justify-center w-9 h-9 rounded-lg hover:bg-dark-600/50 text-dark-200"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-lg font-semibold text-white">
              {navItems.find((item) => item.href === pathname)?.label || "VideoSuite AI"}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-xs text-dark-300 hover:text-white transition-colors"
            >
              ← Back to site
            </Link>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-blue-600 flex items-center justify-center text-white text-sm font-bold">
              U
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto bg-dark-900">{children}</main>
      </div>
    </div>
  );
}
