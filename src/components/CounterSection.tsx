import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus, RotateCcw } from "lucide-react";

export default function CounterSection() {
  const [count, setCount] = useState(0);

  return (
    <section id="counter" className="py-24 bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">The State Challenge</h2>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            A real-world example of React managing "state". This counter demonstrates how data changes trigger instant UI updates.
          </p>
        </div>

        <div className="flex flex-col items-center justify-center">
          <div className="bg-white p-12 rounded-3xl shadow-xl border border-gray-100 flex flex-col items-center min-w-[320px]">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-8">Current Value</span>
            
            <div className="relative h-32 flex items-center justify-center overflow-hidden w-full">
              <AnimatePresence mode="wait">
                <motion.span
                  key={count}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-8xl font-black text-gray-900 tabular-nums"
                >
                  {count}
                </motion.span>
              </AnimatePresence>
            </div>

            <div className="flex gap-4 mt-12">
              <button
                onClick={() => setCount(count - 1)}
                className="p-4 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-700 transition-all active:scale-95"
                title="Decrease"
              >
                <Minus className="w-8 h-8" />
              </button>
              
              <button
                onClick={() => setCount(0)}
                className="p-4 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-400 hover:text-blue-500 transition-all active:scale-95"
                title="Reset"
              >
                <RotateCcw className="w-8 h-8" />
              </button>

              <button
                onClick={() => setCount(count + 1)}
                className="p-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200 transition-all active:scale-95"
                title="Increase"
              >
                <Plus className="w-8 h-8" />
              </button>
            </div>

            <div className="mt-8 text-sm text-gray-400 font-medium italic">
              "When you click, React updates the 'state' and re-renders only this number."
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
