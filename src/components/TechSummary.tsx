import { Zap, Layout, Globe, Cpu } from "lucide-react";

export default function TechSummary() {
  const techCards = [
    {
      title: "React",
      icon: Layout,
      color: "blue",
      desc: "A declarative, component-based JavaScript library for building user interfaces, maintained by Meta.",
      example: "Used in Facebook, Instagram, Airbnb.",
    },
    {
      title: "Vite",
      icon: Zap,
      color: "yellow",
      desc: "A build tool that provides a faster and leaner development experience for modern web projects.",
      example: "Uses Native ESM for instant server start.",
    },
    {
      title: "State",
      icon: Cpu,
      color: "indigo",
      desc: "An object that stores data that might change over time and affects what is rendered.",
      example: "The 'Like' button changing color.",
    },
  ];

  const requirements = [
    "Node.js (LTS Version recommended)",
    "npm or yarn package manager",
    "VS Code with React extensions",
    "Windows, macOS, or Linux OS",
  ];

  return (
    <section className="py-24 bg-gray-50 border-y border-gray-100">
      <div className="mx-auto max-max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {techCards.map((tech, idx) => (
            <div key={idx} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className={`w-12 h-12 rounded-2xl bg-${tech.color}-100 flex items-center justify-center text-${tech.color}-600 mb-6`}>
                <tech.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{tech.title}</h3>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">{tech.desc}</p>
              <div className="pt-4 border-t border-gray-50">
                <p className="text-[10px] font-black uppercase tracking-tighter text-gray-400 mb-1">Real-world Example</p>
                <p className="text-xs text-gray-500 font-medium">{tech.example}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-blue-600 rounded-3xl p-12 overflow-hidden relative">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">System Requirements</h2>
              <p className="text-blue-100 mb-8">Before you start, ensure your development environment is ready.</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {requirements.map((req, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-white/90 text-sm bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm">
                    <Globe className="w-4 h-4 text-blue-200" />
                    {req}
                  </li>
                ))}
              </ul>
            </div>
            <div className="hidden lg:flex justify-end">
              <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-md border border-white/20 transform rotate-3">
                 <pre className="text-blue-50 text-xs font-mono">
{`$ node -v
v20.11.1
$ npm -v
10.2.4
$ npm create vite@latest`}
                 </pre>
              </div>
            </div>
          </div>
          
          {/* Abstract circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
        </div>
      </div>
    </section>
  );
}
