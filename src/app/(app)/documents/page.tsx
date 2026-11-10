"use client";

import { useState } from "react";
import {
  BookOpen,
  Search,
  Download,
  FileText,
  Eye,
  Filter,
  Grid3X3,
  List,
  BookCopy,
} from "lucide-react";
import { documents, type Document } from "@/lib/documents";

export default function DocumentsPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const categories = ["All", "Adobe Premiere Pro", "DaVinci Resolve"];

  const filteredDocs = documents.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(search.toLowerCase()) ||
      doc.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === "All" || doc.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
          <BookCopy className="w-6 h-6 text-violet-400" />
          Reference Documents
        </h2>
        <p className="text-dark-200 text-sm">
          AI agents are powered by these professional reference materials — official software manuals and guides.
        </p>
      </div>

      {/* Filters bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div className="relative flex-1 w-full sm:w-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search documents..."
            className="w-full bg-dark-700/50 border border-dark-500/30 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-dark-400 focus:outline-none focus:border-violet-500/50 transition-colors"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-dark-400" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                selectedCategory === cat
                  ? "bg-violet-600/20 text-violet-300 border border-violet-500/30"
                  : "text-dark-300 hover:text-white hover:bg-dark-600/30 border border-transparent"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 ml-auto">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === "grid" ? "bg-violet-600/20 text-violet-300" : "text-dark-400 hover:text-white"
            }`}
          >
            <Grid3X3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === "list" ? "bg-violet-600/20 text-violet-300" : "text-dark-400 hover:text-white"
            }`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Documents grid/list */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredDocs.map((doc) => (
            <DocumentGridCard key={doc.id} doc={doc} />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredDocs.map((doc) => (
            <DocumentListCard key={doc.id} doc={doc} />
          ))}
        </div>
      )}

      {filteredDocs.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="w-12 h-12 text-dark-500 mx-auto mb-3" />
          <p className="text-dark-300">No documents found matching your search.</p>
        </div>
      )}

      {/* Summary */}
      <div className="glass rounded-xl p-5">
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2 text-sm text-dark-200">
            <FileText className="w-4 h-4 text-violet-400" />
            <span><strong className="text-white">{documents.length}</strong> documents</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-dark-200">
            <BookOpen className="w-4 h-4 text-blue-400" />
            <span><strong className="text-white">{documents.reduce((sum, d) => sum + d.pages, 0)}</strong> total pages</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-dark-200">
            <Eye className="w-4 h-4 text-emerald-400" />
            <span>Used by <strong className="text-white">5</strong> AI agents</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function DocumentGridCard({ doc }: { doc: Document }) {
  const categoryColors: Record<string, string> = {
    "Adobe Premiere Pro": "from-blue-500/20 to-cyan-500/20",
    "DaVinci Resolve": "from-orange-500/20 to-amber-500/20",
  };

  return (
    <div className="group glass rounded-xl p-5 hover:border-violet-500/20 transition-all">
      <div className="flex items-start gap-3 mb-4">
        <div
          className={`w-11 h-11 rounded-xl bg-gradient-to-br ${
            categoryColors[doc.category] || "from-violet-500/20 to-blue-500/20"
          } flex items-center justify-center flex-shrink-0`}
        >
          <BookOpen className="w-5 h-5 text-violet-300" />
        </div>
        <span className="px-2 py-0.5 rounded bg-dark-600/50 text-[10px] text-dark-300 font-medium">
          {doc.type}
        </span>
      </div>
      <h4 className="text-sm font-semibold text-white mb-2 group-hover:text-violet-300 transition-colors">
        {doc.name}
      </h4>
      <p className="text-xs text-dark-300 leading-relaxed mb-4 line-clamp-3">{doc.description}</p>
      <div className="flex items-center gap-4 text-[11px] text-dark-400 mb-4">
        <span>{doc.pages} pages</span>
        <span>•</span>
        <span>{doc.size}</span>
      </div>
      <div className="flex items-center gap-2">
        <button className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-violet-600/10 text-violet-300 text-xs font-medium hover:bg-violet-600/20 transition-colors">
          <Eye className="w-3.5 h-3.5" />
          Preview
        </button>
        <button className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-dark-600/30 text-dark-300 text-xs font-medium hover:bg-dark-600/50 hover:text-white transition-colors">
          <Download className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

function DocumentListCard({ doc }: { doc: Document }) {
  return (
    <div className="glass rounded-xl p-4 flex items-center gap-4 hover:border-violet-500/20 transition-all">
      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-600/20 to-blue-600/20 flex items-center justify-center flex-shrink-0">
        <BookOpen className="w-5 h-5 text-violet-300" />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-semibold text-white truncate">{doc.name}</h4>
        <p className="text-xs text-dark-300 mt-0.5 truncate">{doc.description}</p>
      </div>
      <div className="hidden sm:flex items-center gap-4 text-xs text-dark-400 flex-shrink-0">
        <span className="px-2 py-0.5 rounded bg-dark-600/50 text-dark-300">{doc.category}</span>
        <span>{doc.pages} pages</span>
        <span>{doc.size}</span>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        <button className="p-2 rounded-lg text-dark-300 hover:text-violet-300 hover:bg-violet-600/10 transition-colors">
          <Eye className="w-4 h-4" />
        </button>
        <button className="p-2 rounded-lg text-dark-300 hover:text-white hover:bg-dark-600/50 transition-colors">
          <Download className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
