import { motion } from "motion/react";
import { ChevronRight, Code2, Zap, Rocket } from "lucide-react";

export default function Hero() {
  return (
    <div id="home" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-x-4 mb-6">
              <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold leading-6 text-blue-600 ring-1 ring-inset ring-blue-600/10">
                Capstone Project
              </span>
              <span className="text-sm font-medium text-gray-500">Moringa School</span>
            </div>
            <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-7xl">
              Prompt-Powered <br />
              <span className="text-blue-600">Kickstart</span>
            </h1>
            <p className="mt-8 text-lg leading-8 text-gray-600">
              Building a dynamic UI with React and Vite. A journey from static HTML to state-managed applications, empowered by Generative AI.
            </p>
            <div className="mt-10 flex items-center gap-x-6">
              <a
                href="#counter"
                className="rounded-md bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Try the Counter
              </a>
              <a href="#reflection" className="text-sm font-semibold leading-6 text-gray-900 flex items-center gap-1 group">
                Read Reflection <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -z-10 transform-gpu overflow-hidden blur-3xl" aria-hidden="true">
        <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"></div>
      </div>
    </div>
  );
}
