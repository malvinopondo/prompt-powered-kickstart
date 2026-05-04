/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechSummary from "./components/TechSummary";
import CounterSection from "./components/CounterSection";
import TechJournal from "./components/TechJournal";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <TechSummary />
        <CounterSection />
        <TechJournal />
      </main>
      <Footer />
    </div>
  );
}
