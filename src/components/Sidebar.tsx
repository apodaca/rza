import Link from "next/link";
import { Plus, X, Divide } from "lucide-react";

export function Sidebar() {
  return (
    <aside className="w-64 bg-zinc-900 border-r border-zinc-800 flex flex-col h-full text-zinc-100">
      <div className="p-6">
        <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
          Math Explorer
        </h1>
        <p className="text-sm text-zinc-400 mt-1">Conceptual Math Models</p>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        <Link
          href="/addition"
          className="flex items-center gap-3 px-3 py-2 rounded-lg bg-indigo-500/10 text-indigo-400 font-medium hover:bg-indigo-500/20 transition-colors"
        >
          <div className="p-1.5 bg-indigo-500/20 rounded-md">
            <Plus size={18} />
          </div>
          Addition
        </Link>
        <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-zinc-500 cursor-not-allowed">
          <div className="p-1.5 bg-zinc-800 rounded-md">
            <X size={18} />
          </div>
          Multiplication
        </div>
        <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-zinc-500 cursor-not-allowed">
          <div className="p-1.5 bg-zinc-800 rounded-md">
            <Divide size={18} />
          </div>
          Division
        </div>
      </nav>
      
      <div className="p-4 text-xs text-zinc-600 text-center border-t border-zinc-800">
        Math Visualizer v1.0
      </div>
    </aside>
  );
}
