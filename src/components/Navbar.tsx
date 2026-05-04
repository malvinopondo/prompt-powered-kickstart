import { ExternalLink } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">R</div>
            <span className="font-bold text-gray-900 tracking-tight">PromptReact</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-600">
            <a href="#home" className="hover:text-blue-600 transition-colors">Intro</a>
            <a href="#counter" className="hover:text-blue-600 transition-colors">Interactive</a>
            <a href="#journal" className="hover:text-blue-600 transition-colors">Journal</a>
            <a href="#reflection" className="hover:text-blue-600 transition-colors">Reflection</a>
          </div>

          <div className="flex items-center gap-4">
             <a href="https://react.dev" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-600">
               <ExternalLink className="w-5 h-5" />
             </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
