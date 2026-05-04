import { motion } from "motion/react";
import { MessageSquare, Lightbulb, AlertCircle, Bookmark } from "lucide-react";

const journalEntries = [
  {
    prompt: "Why is Vite recommended over Create-React-App in 2024?",
    response: "AI explained that Vite uses 'Native ESM' which makes the development server start almost instantly.",
    evaluation: "Helpful: It convinced me to use the modern industry standard.",
  },
  {
    prompt: "Explain the useState hook to a beginner.",
    response: "AI used the analogy of a 'Memory Box' where the component stores data that might change.",
    evaluation: "Excellent: Made a complex concept very easy to visualize.",
  },
  {
    prompt: "Show me how to create a button in React that changes text when clicked.",
    response: "Provided a small code snippet using an onClick handler and a boolean state.",
    evaluation: "Very Helpful: This helped me understand how React handles user events.",
  },
  {
    prompt: "I got an error 'npm is not recognized'. How do I fix this?",
    response: "AI explained that I needed to add Node to my system PATH or restart my terminal.",
    evaluation: "Critical: Solved my environment setup issue immediately.",
  },
];

const commonIssues = [
  {
    error: "Module not found",
    fix: "You likely forgot to run npm install after creating the project.",
  },
  {
    error: "Hooks can only be called inside of the body of a function component",
    fix: "Ensure useState is inside your function App() { ... }, not outside of it.",
  },
  {
    error: "Port 5173 already in use",
    fix: "Vite will automatically try 5174, or you can close other terminal windows.",
  },
];

export default function TechJournal() {
  return (
    <section id="journal" className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* AI Prompt Journal */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900">AI Prompt Journal</h2>
            </div>
            
            <div className="space-y-6">
              {journalEntries.map((entry, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-6 rounded-2xl border border-gray-100 bg-gray-50 hover:bg-gray-100 transition-colors"
                >
                  <p className="font-semibold text-gray-900 mb-2">"{entry.prompt}"</p>
                  <p className="text-gray-600 text-sm mb-4">{entry.response}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase tracking-wider font-bold text-blue-500 bg-blue-50 px-2 py-0.5 rounded">Evaluation</span>
                    <p className="text-xs font-medium text-gray-500">{entry.evaluation}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Issues & Common Fixes */}
          <div className="space-y-12">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-amber-100 rounded-lg text-amber-600">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900">Common Issues & Fixes</h2>
              </div>
              <div className="space-y-4">
                {commonIssues.map((issue, idx) => (
                  <div key={idx} className="flex gap-4 p-4 rounded-xl border border-gray-100 italic">
                    <div className="shrink-0 w-1.5 bg-amber-200 rounded-full" />
                    <div>
                      <p className="text-sm font-bold text-gray-800">Error: {issue.error}</p>
                      <p className="text-sm text-gray-500 mt-1">Fix: {issue.fix}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-green-100 rounded-lg text-green-600">
                  <Lightbulb className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-900">Reflection</h2>
              </div>
              <div id="reflection" className="prose prose-blue max-w-none text-gray-600">
                <p className="leading-relaxed">
                  Using AI made the transition from static HTML to dynamic React much smoother. Instead of being confused by JSX syntax (HTML inside JavaScript), I asked the AI to "translate" HTML to JSX, which helped me spot the differences (like <code className="text-blue-600 bg-blue-50 px-1 rounded">className</code> instead of <code className="text-blue-600 bg-blue-50 px-1 rounded">class</code>).
                </p>
                <div className="mt-6 flex items-center gap-4 p-4 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                   <Bookmark className="w-5 h-5 text-gray-400" />
                   <div>
                     <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Key Takeaway</p>
                     <p className="text-sm text-gray-700">AI is a powerful co-pilot for rapid learning, bridging the gap between concepts and code.</p>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
