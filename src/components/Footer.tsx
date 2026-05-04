import { Github, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pt-8 border-t border-gray-50">
          <div className="flex items-center gap-2">
             <div className="w-6 h-6 bg-gray-900 rounded flex items-center justify-center text-white font-bold text-[10px]">M</div>
             <p className="text-sm font-medium text-gray-900">Moringa School Capstone Project</p>
          </div>
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-400 hover:text-gray-900 transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <p className="text-xs text-gray-400 flex items-center gap-1">
              Built with <Heart className="w-3 h-3 text-red-500 fill-current" /> for learning.
            </p>
          </div>
        </div>
        
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 text-[10px] uppercase font-bold tracking-widest text-gray-300">
           <span>React 18+</span>
           <span>Vite JS</span>
           <span>Tailwind v4</span>
           <span>Framer Motion</span>
        </div>
      </div>
    </footer>
  );
}
