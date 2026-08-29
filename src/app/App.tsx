import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import ProductImage from "../imports/static-asset-2.jpg";
import { 
  BookOpen, 
  CheckCircle2, 
  Code2, 
  Database, 
  Globe, 
  Layers, 
  Lock, 
  Menu, 
  MessageSquare, 
  Server, 
  Star, 
  X,

  Smartphone,

  ChevronDown,
  FileText,
  Target,
  Zap,
  Download,
  Github,
  Twitter,
  Linkedin,
  Upload,
  Mail,
  Copy,

  HelpCircle,
  Clock
} from "lucide-react";

// --- Decorative Background ---
const GridBackground = () => (
  <div className="absolute inset-0 z-[-1] pointer-events-none overflow-hidden">
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
  </div>
);

// --- Components ---

const Navbar = ({ onCheckout }: { onCheckout: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Book", href: "#book" },
    { name: "Preview", href: "#preview" },
    { name: "Reviews", href: "#reviews" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-slate-950/90 backdrop-blur-lg border-b border-white/10 py-3 shadow-lg" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <div className="font-heading font-bold text-xl tracking-tight text-white flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Code2 size={18} className="text-white" />
          </div>
          <span>Ranajeet Singha</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-slate-400 hover:text-indigo-400 transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-600 transition-all duration-300 group-hover:w-full rounded-full"></span>
            </a>
          ))}
          <button 
            onClick={onCheckout}
            className="bg-white text-black hover:bg-white/90 px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:shadow-[0_0_25px_rgba(255,255,255,0.4)] flex items-center gap-2"
          >
            <Download size={16} /> Get Book ₹499
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden absolute top-full left-0 w-full bg-slate-900/95 backdrop-blur-xl border-b border-white/10 shadow-2xl"
          >
            <div className="flex flex-col px-6 py-6 gap-6">
              {navLinks.map(link => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-medium text-slate-400 hover:text-indigo-400 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="h-[1px] w-full bg-white/10 my-2"></div>
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  onCheckout();
                }}
                className="bg-white text-black px-5 py-4 rounded-xl text-base font-bold w-full flex items-center justify-center gap-2"
              >
                <Download size={18} /> Get Digital Book — ₹499
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const BookMockup = () => {
  return (
    <div className="book-3d-container w-full max-w-[380px] aspect-[1/1.3] mx-auto perspective-1200 relative group">
      <div className="absolute -inset-4 bg-gradient-to-r from-indigo-600/30 to-purple-600/30 rounded-xl blur-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-500 z-0"></div>
      <div className="book-3d relative w-full h-full shadow-2xl rounded-r-xl z-10">
        {/* Pages */}
        <div className="book-pages absolute inset-y-2 right-[-12px] left-4 rounded-r-lg -z-10 bg-white shadow-[inset_4px_0_10px_rgba(0,0,0,0.1)]">
          <div className="absolute top-0 right-0 w-1 h-full bg-slate-200 rounded-r-lg"></div>
          <div className="absolute top-0 right-1 w-1 h-full bg-slate-100"></div>
        </div>
        {/* Spine */}
        <div className="book-spine absolute inset-y-0 left-0 w-[40px] rounded-l-lg flex items-center justify-center overflow-hidden z-0 shadow-[-5px_0_15px_rgba(0,0,0,0.5)] bg-[#0c1222]">
          <span className="text-white/40 text-[10px] font-bold tracking-[0.3em] transform -rotate-90 whitespace-nowrap">RANAJEET SINGHA • QUESTION BANK</span>
        </div>
        {/* Cover */}
        <div className="book-cover absolute inset-0 rounded-r-xl rounded-l-md flex flex-col justify-between z-10 overflow-hidden bg-[#0c1222] border-l border-white/20">
          <img src={ProductImage} alt="Complete Question Bank" className="w-full h-full object-fill relative z-10" />
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 via-transparent to-purple-600/10 opacity-80 z-20 pointer-events-none"></div>
        </div>
      </div>
    </div>
  );
};

const Hero = ({ onCheckout }: { onCheckout: () => void }) => {
  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden min-h-[85vh] flex items-center" id="book">
      <GridBackground />
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-start"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-600/10 border border-indigo-500/30 text-indigo-400 text-sm font-semibold mb-8 shadow-[0_0_20px_rgba(99,102,241,0.15)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-600 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600"></span>
            </span>
            Prepare Smarter. Get Hired Faster.
          </div>
          
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6 tracking-tight">
            Master React.js, <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">JS & Next.js</span><br/>
            In One Book.
          </h1>
          
            <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl leading-relaxed">
              A single consolidated revision guide highlighting <strong>REACT.JS, JAVASCRIPT & NEXT.JS</strong>. <br/><br/>
              <span className="text-sm border border-indigo-500/30 bg-indigo-600/10 px-3 py-1.5 rounded-lg inline-block">
                <strong>Includes:</strong> Redux · Context & TanStack Query · Authentication & JWT · React Router & Next.js · Core JavaScript · Node.js & Git.
              </span>
            </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-10 bg-slate-900/50 p-4 rounded-2xl border border-white/5 backdrop-blur-sm">
            <div className="flex items-end gap-3">
              <span className="text-5xl font-extrabold text-white tracking-tight">₹499</span>
              <span className="text-xl text-slate-400 line-through mb-1 font-medium">₹900</span>
            </div>
            <div className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-4 py-1.5 rounded-full font-mono text-sm font-bold flex items-center gap-2">
              <Zap size={14} className="fill-emerald-400" />
              44% OFF | Limited-Time
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <button 
              onClick={onCheckout}
              className="bg-indigo-600 hover:bg-indigo-600/90 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-[0_0_30px_rgba(99,102,241,0.4)] hover:shadow-[0_0_40px_rgba(99,102,241,0.6)] hover:-translate-y-1 flex items-center justify-center gap-3"
            >
              <Download size={22} />
              Get Digital Book — ₹499
            </button>
            <a 
              href="#preview"
              className="bg-slate-800 hover:bg-slate-800/80 text-white border border-white/10 px-8 py-4 rounded-xl text-lg font-medium transition-all hover:border-white/20 flex items-center justify-center gap-2"
            >
              <FileText size={20} className="text-slate-400" />
              Preview Chapter
            </a>
          </div>
          
          <div className="mt-8 flex items-center gap-4 text-sm text-slate-400">
            <div className="flex -space-x-2">
              {[1,2,3,4].map((i) => (
                <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" className="w-8 h-8 rounded-full border-2 border-slate-950" />
              ))}
            </div>
            <p>Join <strong className="text-white">2,000+</strong> developers hired.</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotateY: 15 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
          className="relative flex justify-center lg:justify-end perspective-1000"
        >
          <BookMockup />
        </motion.div>
      </div>
    </section>
  );
};

const SocialProof = () => {
  const companies = [
    "TCS", "Infosys", "Cognizant", "Capgemini", "LTIMindtree",
    "Persistent", "Coforge", "Deloitte", "ITC Infotech", "Code Clouds"
  ];

  return (
    <section className="py-10 border-y border-white/5 bg-black/40 backdrop-blur-sm relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
        <p className="text-sm font-mono text-slate-400 mb-6 uppercase tracking-widest">Readers hired at top companies</p>
        <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-4 md:gap-x-10">
          {companies.map((company) => (
            <div
              key={company}
              className="px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.03] text-slate-300 font-heading font-bold text-sm md:text-base tracking-wide hover:border-indigo-500/30 hover:text-white transition-all"
            >
              {company}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const CareerValue = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center relative z-10">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-6">
          Trusted by <span className="text-indigo-400">2000+</span> Developers
        </h2>
        <p className="text-lg text-slate-400 max-w-3xl mx-auto mb-16 leading-relaxed">
          The front-end ecosystem is extremely competitive. This book equips you with the structural knowledge, performance optimization techniques, and scenario-solving skills required by elite engineering teams.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { metric: "350+", label: "Targeted Questions", icon: <MessageSquare /> },
            { metric: "100%", label: "Real-world Scenarios", icon: <Globe /> },
            { metric: "3", label: "Core Technologies", icon: <Layers /> },
            { metric: "0", label: "Fluff & Filler", icon: <Target /> },
          ].map((item, i) => (
            <div key={i} className="p-8 rounded-3xl bg-slate-900 border border-white/5 flex flex-col items-center hover:border-indigo-500/30 hover:bg-slate-900/80 transition-all group">
              <div className="text-indigo-400/50 mb-4 group-hover:text-indigo-400 transition-colors group-hover:scale-110 duration-300">
                {item.icon}
              </div>
              <span className="font-heading text-4xl font-extrabold text-white mb-2">{item.metric}</span>
              <span className="text-sm font-medium text-slate-400">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyThisBook = () => {
  return (
    <section className="py-24 bg-slate-800/20 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">Why This Book?</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Stop reading fragmented blog posts and watching disjointed tutorials. Get a structured roadmap to frontend mastery designed specifically for interviews.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: <Target />, title: "Interview-Focused", desc: "Designed explicitly around the questions actually asked in modern frontend technical interviews at top-tier companies." },
            { icon: <Layers />, title: "Structured Learning", desc: "Moves logically from JavaScript fundamentals (closures, event loop) to complex Next.js App Router architectural patterns." },
            { icon: <Zap />, title: "Scenario-Based", desc: "Goes beyond definitions. Learn how to confidently answer open-ended questions like 'How would you architect X?'" }
          ].map((item, i) => (
            <div key={i} className="bg-slate-950 border border-white/5 p-8 rounded-3xl relative overflow-hidden group hover:border-indigo-500/40 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-500/10">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/5 rounded-bl-full -z-10 group-hover:bg-indigo-600/10 transition-colors"></div>
              <div className="w-14 h-14 bg-slate-900 border border-white/10 text-indigo-400 rounded-2xl flex items-center justify-center mb-8 shadow-inner">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 font-heading">{item.title}</h3>
              <p className="text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Content = () => {
  const chapters = [
    { icon: <Code2 className="text-purple-400" />, title: "JavaScript Core", desc: "Closures, Event Loop, Promises, ES6+ features." },
    { icon: <Layers className="text-blue-400" />, title: "React.js Deep Dive", desc: "Virtual DOM, Rendering behavior, Component lifecycle." },
    { icon: <Globe className="text-indigo-400" />, title: "Next.js Architecture", desc: "App Router, Server Components, Hydration, Data Fetching." },
    { icon: <Server className="text-green-400" />, title: "State & Hooks", desc: "Custom hooks, state normalization, Redux middleware." },
    { icon: <Database className="text-orange-400" />, title: "APIs & Network", desc: "Caching, lazy loading, debouncing, REST vs GraphQL." },
    { icon: <Zap className="text-pink-400" />, title: "Performance", desc: "Memoization, code splitting, Core Web Vitals optimization." },
    { icon: <MessageSquare className="text-yellow-400" />, title: "Scenario Questions", desc: "System design basics. Troubleshooting memory leaks." },
    { icon: <CheckCircle2 className="text-teal-400" />, title: "Quick Revision", desc: "Cheatsheets and summary tables for rapid pre-interview review." },
  ];

  return (
    <section className="py-24 border-y border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-600/5 via-slate-950 to-slate-950 pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <span className="text-indigo-400 font-mono text-sm tracking-widest uppercase mb-2 block">Curriculum</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">What's Inside The Book</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A meticulously categorized 8-part syllabus covering the holy trinity of modern frontend development.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {chapters.map((chapter, i) => (
            <div key={i} className="bg-slate-900/50 backdrop-blur-sm border border-white/5 rounded-2xl p-6 hover:border-indigo-500/30 transition-all hover:bg-slate-900 group cursor-default">
              <div className="w-12 h-12 rounded-xl bg-slate-950 flex items-center justify-center border border-white/10 mb-5 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-md">
                {chapter.icon}
              </div>
              <h3 className="font-heading text-lg font-bold text-white mb-2">{chapter.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{chapter.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PDFPreview = ({ onCheckout }: { onCheckout: () => void }) => {
  return (
    <section className="py-32 overflow-hidden bg-slate-950 relative" id="preview">
      {/* Decorative Grid for Preview Section */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f10_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f10_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">Look Inside The Book</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Clean typography, syntax-highlighted code blocks, and beautifully structured, concise answers.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto group">
          {/* Glowing border effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          
          <div className="bg-[#f8fafc] text-slate-900 rounded-xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
            {/* Fake PDF Toolbar */}
            <div className="absolute top-0 left-0 right-0 h-10 bg-slate-200 flex items-center px-4 gap-2 border-b border-slate-300">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              <div className="mx-auto text-[10px] font-mono font-bold text-slate-500 tracking-wider">ranajeet-singha-question-bank.pdf</div>
            </div>
            
            <div className="mt-6 flex justify-between items-center border-b border-slate-200 pb-4 mb-8">
              <span className="text-xs font-bold text-indigo-400 tracking-widest uppercase">Chapter 3: Next.js Architecture</span>
              <span className="text-xs font-bold text-slate-400">Page 42</span>
            </div>
            
            <h3 className="text-2xl font-bold mb-6 font-serif text-slate-900 leading-tight">Q45: Explain the difference between React Server Components (RSC) and Client Components in Next.js.</h3>
            
            <div className="space-y-5 text-slate-700 leading-relaxed font-serif text-lg">
              <p>
                <strong>Answer:</strong> In the Next.js App Router, components are React Server Components by default. This represents a fundamental shift in how React applications are rendered, moving the heavy lifting to the server.
              </p>
              
              <div className="grid md:grid-cols-2 gap-6 my-6 font-sans">
                <div className="bg-slate-100 p-5 rounded-xl border border-slate-200">
                  <p className="font-bold text-slate-900 mb-3 flex items-center gap-2"><Server size={16} className="text-indigo-400"/> Server Components</p>
                  <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600">
                    <li>Render strictly on the server.</li>
                    <li>Zero JavaScript shipped to client.</li>
                    <li>Direct DB/backend access.</li>
                    <li>Cannot use hooks (useState).</li>
                  </ul>
                </div>
                <div className="bg-slate-100 p-5 rounded-xl border border-slate-200">
                  <p className="font-bold text-slate-900 mb-3 flex items-center gap-2"><Smartphone size={16} className="text-purple-400"/> Client Components</p>
                  <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600">
                    <li>Requires <code className="bg-slate-200 px-1 py-0.5 rounded text-xs">'use client'</code> directive.</li>
                    <li>Interactive (onClick, onChange).</li>
                    <li>Can use lifecycle hooks.</li>
                    <li>Adds to client JS bundle size.</li>
                  </ul>
                </div>
              </div>

              <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 font-mono text-sm text-slate-300 my-6 shadow-inner overflow-x-auto">
                <span className="text-slate-500">// Server Component Data Fetching Example</span><br/>
                <span className="text-purple-400">export default async function</span> <span className="text-blue-400">ProductPage</span>() {'{'}<br/>
                &nbsp;&nbsp;<span className="text-purple-400">const</span> product = <span className="text-purple-400">await</span> db.<span className="text-blue-400">query</span>(...);<br/>
                &nbsp;&nbsp;<span className="text-purple-400">return</span> &lt;<span className="text-red-400">div</span>&gt;{'{'}product.name{'}'}&lt;/<span className="text-red-400">div</span>&gt;;<br/>
                {'}'}
              </div>
            </div>
          </div>
          
          <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent flex items-end justify-center pb-10 z-20 rounded-b-xl">
            <button onClick={onCheckout} className="bg-indigo-600 hover:bg-indigo-600/90 text-white px-8 py-4 rounded-full font-bold shadow-[0_10px_30px_rgba(99,102,241,0.4)] transition-all hover:-translate-y-1 flex items-center gap-3">
              <Lock size={18} /> Unlock All 350+ Questions
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const WhatYouGet = () => {
  return (
    <section className="py-20 bg-indigo-600/5 border-y border-indigo-500/10">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <div className="bg-slate-900/80 backdrop-blur-md border border-indigo-500/20 rounded-3xl p-8 md:p-14 shadow-[0_0_50px_rgba(99,102,241,0.05)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
          
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-10 text-center relative z-10">What You Get Instantly</h2>
          
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-6 relative z-10">
            {[
              "High-resolution PDF Digital Book (Print-ready)",
              "8 Structured Chapters (JS, React, Next.js)",
              "350+ Targeted Interview Questions & Answers",
              "Scenario-based problem solving patterns",
              "Quick revision cheatsheets for interview day",
              "Free lifetime content updates (including React 19)"
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-indigo-600/20 flex items-center justify-center shrink-0 mt-0.5 border border-indigo-500/30">
                  <CheckCircle2 className="text-indigo-400" size={14} />
                </div>
                <span className="text-white/90 text-lg">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="w-56 h-56 md:w-80 md:h-80 rounded-full overflow-hidden border-8 border-slate-900 shrink-0 shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative group">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent z-10" />
            <img 
              src="https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&w=800&q=80" 
              alt="Ranajeet Singha - Author" 
              className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
            />
            <div className="absolute bottom-6 left-0 w-full text-center z-20">
              <span className="bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">The Author</span>
            </div>
          </div>
          <div>
            <h2 className="font-heading text-4xl font-bold text-white mb-2">About Ranajeet Singha</h2>
            <p className="text-indigo-400 font-mono text-sm mb-8 tracking-wide uppercase">Software Engineer & Technical Mentor</p>
            <p className="text-slate-400 text-lg mb-6 leading-relaxed">
              With years of experience building scalable web applications and mentoring developers, I noticed a massive gap in how interview preparation material is structured. Most resources either focus purely on algorithmic LeetCode puzzles or superficial framework syntax.
            </p>
            <p className="text-slate-400 text-lg leading-relaxed">
              I wrote this book to bridge that gap—providing a comprehensive, scenario-driven approach to mastering the React and Next.js ecosystem. It's the exact resource I wish I had when preparing for top-tier engineering roles. It skips the fluff and gets straight to what hiring managers actually care about.
            </p>
            
            <div className="mt-8 flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/30 transition-all"><Github size={18}/></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 border border-white/10 flex items-center justify-center text-slate-400 hover:text-[#1DA1F2] hover:border-[#1DA1F2]/50 transition-all"><Twitter size={18}/></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 border border-white/10 flex items-center justify-center text-slate-400 hover:text-[#0A66C2] hover:border-[#0A66C2]/50 transition-all"><Linkedin size={18}/></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Reviews = () => {
  const reviews = [
    { name: "Arjun Mehta", role: "Fresher • Just Placed at Infosys", text: "I had zero confidence before interviews. This book gave me a structured way to revise React and JS concepts. I literally read it the night before my Infosys interview and cracked it. Best ₹499 I've ever spent." },
    { name: "Priya Sharma", role: "Frontend Developer • 2 YOE", text: "I was stuck at the same company for 2 years. This book helped me understand what senior-level interviewers actually ask. Got 2 offers within 3 weeks — one with a 70% hike. The Next.js section is pure gold." },
    { name: "Rohit Verma", role: "Senior Software Engineer • 6 YOE", text: "Even with 6 years of experience, I found gaps in my understanding — especially around React Server Components and advanced patterns. This book filled those gaps perfectly. Highly recommended for seniors too." },
    { name: "Sneha Patel", role: "Career Switcher • Ex-Mechanical Engineer", text: "Switching from Mechanical to IT felt overwhelming. This book didn't just teach me answers — it taught me how to think like a frontend developer. The scenario-based approach made everything click." },
    { name: "Vikram Reddy", role: "Freelance React Developer", text: "I use this as a reference before every client call. The cheatsheets at the end of each chapter are incredibly practical. It's not just an interview book — it's a daily companion for React devs." },
    { name: "Ananya Das", role: "Final Year B.Tech • KIIT University", text: "Our college doesn't teach React or Next.js properly. This book covered everything from basics to advanced in a way that even I could follow. Used it for my campus placement prep and got selected!" },
  ];

  return (
    <section className="py-24 bg-slate-800/20 border-y border-white/5" id="reviews">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">What Readers Are Saying</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">From freshers to seniors, career switchers to freelancers — developers across India trust this book.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <div key={i} className="bg-slate-900 border border-white/5 p-7 rounded-3xl relative hover:border-indigo-500/30 transition-colors flex flex-col">
              <div className="absolute top-6 right-6 text-white/5 text-8xl font-serif leading-none h-10">"</div>
              <div className="flex text-amber-400 mb-5 gap-1 relative z-10">
                {[1, 2, 3, 4, 5].map(star => <Star key={star} size={14} fill="currentColor" />)}
              </div>
              <p className="text-white/90 italic mb-8 relative z-10 leading-relaxed text-[15px] flex-1">"{review.text}"</p>
              <div className="relative z-10 border-t border-white/10 pt-5 mt-auto flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-600/50 to-purple-600/50 flex items-center justify-center font-bold text-white text-sm border border-white/10">
                  {review.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <p className="font-bold text-white text-sm">{review.name}</p>
                  <p className="text-xs text-slate-400">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const faqs = [
    { q: "I'm a complete beginner with no experience — is this book for me?", a: "Absolutely! The book starts from core JavaScript fundamentals and builds up to React and Next.js step by step. Every concept is explained with clear examples and real-world scenarios. Whether you're a fresher, a college student, or just starting your coding journey — this book is designed to take you from zero to interview-ready." },
    { q: "I already have 2-3 years of experience. Will I still learn something new?", a: "Yes! Mid-level developers often have practical skills but struggle to articulate concepts clearly in interviews. This book covers advanced patterns like React Server Components, performance optimization, state management trade-offs, and architecture questions that interviewers specifically ask at the 2-5 year experience level." },
    { q: "I'm a senior developer (5+ years). Isn't this too basic for me?", a: "Not at all. Senior interviews focus heavily on system design thinking, trade-off analysis, and deep architectural understanding. This book includes sections on advanced Next.js patterns, micro-frontend concepts, and scenario-based problem solving that even 8+ year developers find valuable for brushing up before interviews." },
    { q: "I'm switching careers from a non-tech background. Can I follow this?", a: "Yes — many career switchers have used this book successfully. The questions are structured progressively from basic to advanced, and each answer explains the 'why' behind every concept, not just the 'what'. It's like having a senior mentor walk you through everything." },
    { q: "What exact format is the digital book in?", a: "The book is provided as a DRM-free, high-resolution PDF. It is beautifully formatted with syntax highlighting, structured chapters, and quick-revision cheatsheets. Optimized for reading on laptops, tablets, and even printing if you prefer physical copies." },
    { q: "How is this different from free YouTube tutorials or documentation?", a: "Free resources are scattered and often outdated. This book is a single, structured, interview-focused resource that consolidates 350+ questions across React, JavaScript, and Next.js — organized exactly how interviewers think. No fluff, no filler — just what you need to crack interviews." },
    { q: "Will I get future updates for free?", a: "Yes! The frontend ecosystem moves fast. Any future updates to this edition (e.g., React 19, Next.js 15, new patterns) will be emailed to all existing buyers for free. You buy once, you learn forever." },
    { q: "What if I have questions or need help after buying?", a: "You can reach out to us anytime at ranajeetsingha17@gmail.com. Whether it's a doubt about a concept in the book or you need career advice — we're here to help. Your success is our priority." },
  ];

  return (
    <section className="py-24" id="faq">
      <div className="max-w-3xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">Frequently Asked Questions</h2>
          <p className="text-slate-400 max-w-xl mx-auto">Whether you're a fresher, experienced developer, or senior engineer — we've got your questions covered.</p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <details key={i} className="group bg-slate-900/50 border border-white/5 rounded-2xl [&_summary::-webkit-details-marker]:hidden hover:border-white/20 transition-colors">
              <summary className="flex items-center justify-between p-6 font-bold text-white cursor-pointer text-lg gap-4">
                <span>{faq.q}</span>
                <div className="w-8 h-8 rounded-full bg-slate-950 flex items-center justify-center border border-white/10 group-open:bg-indigo-600 group-open:border-indigo-500 transition-colors shrink-0">
                  <ChevronDown className="transition-transform group-open:-rotate-180 text-slate-400 group-open:text-white" size={18} />
                </div>
              </summary>
              <div className="px-6 pb-6 pt-2 text-slate-400 leading-relaxed text-base border-t border-white/5 mx-6">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTASection = ({ onCheckout }: { onCheckout: () => void }) => {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-indigo-600/5 border-t border-white/5"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-600/10 via-transparent to-transparent opacity-50"></div>
      
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <div className="inline-block mb-6 text-indigo-400">
          <BookOpen size={48} className="mx-auto" />
        </div>
        <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-8 tracking-tight">
          Ready to Elevate Your<br/>Engineering Career?
        </h2>
        <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          Get instant access to the complete question bank and start preparing smarter today. Join the community of successful developers.
        </p>
        
        <button 
          onClick={onCheckout}
          className="bg-indigo-600 hover:bg-indigo-600/90 text-white px-12 py-6 rounded-2xl text-xl font-bold transition-all shadow-[0_0_40px_rgba(99,102,241,0.4)] hover:shadow-[0_0_60px_rgba(99,102,241,0.6)] hover:-translate-y-1 inline-flex items-center gap-4"
        >
          <Download size={24} />
          Get the Digital Book — ₹499
        </button>
        <p className="mt-8 text-sm text-slate-400 flex items-center justify-center gap-2">
          <Lock size={14} /> Instant PDF Download • Secure Payment via UPI
        </p>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-900 border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="font-heading font-bold text-2xl tracking-tight text-white flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                <Code2 size={18} className="text-white" />
              </div>
              Ranajeet Singha
            </div>
            <p className="text-slate-400 max-w-sm leading-relaxed mb-6">
              Empowering frontend developers to ace technical interviews and build better architectures through structured learning.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Github size={20}/></a>
              <a href="#" className="text-slate-400 hover:text-[#1DA1F2] transition-colors"><Twitter size={20}/></a>
              <a href="#" className="text-slate-400 hover:text-[#0A66C2] transition-colors"><Linkedin size={20}/></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6">Product</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#preview" className="hover:text-indigo-400 transition-colors">Book Preview</a></li>
              <li><a href="#reviews" className="hover:text-indigo-400 transition-colors">Testimonials</a></li>
              <li><a href="#faq" className="hover:text-indigo-400 transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Table of Contents</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6">Legal & Help</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Refund Policy</a></li>
              <li>
                <a href="mailto:ranajeetsingha17@gmail.com" className="hover:text-indigo-400 transition-colors flex items-center gap-2">
                  <Mail size={14} /> ranajeetsingha17@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} Ranajeet Singha. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm text-slate-400">
            Built with <Heart size={14} className="text-red-500" /> for Developers
          </div>
        </div>
      </div>
    </footer>
  );
};

// Simple heart icon missing from lucide import above
const Heart = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
);

const UPI_ID = "7001438619@upi";
const UPI_QR_URL = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(`upi://pay?pa=${UPI_ID}&pn=Ranajeet%20Singha&am=499&cu=INR&tn=QuestionBank`)}`;

const CheckoutModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [screenshotPreview, setScreenshotPreview] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const isFormValid = firstName.trim() && lastName.trim() && email.trim() && screenshot;

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setLoading(false);
      setFirstName("");
      setLastName("");
      setEmail("");
      setScreenshot(null);
      setScreenshotPreview(null);
      setCopied(false);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto'; }
  }, [isOpen]);

  const handleCopyUPI = () => {
    navigator.clipboard.writeText(UPI_ID);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleScreenshotChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setScreenshot(file);
      const reader = new FileReader();
      reader.onloadend = () => setScreenshotPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid || !screenshot) return;
    setLoading(true);
    
    try {
      const formData = new FormData();
      formData.append("Name", `${firstName} ${lastName}`);
      formData.append("Email", email);
      formData.append("attachment", screenshot, screenshot.name || "payment-screenshot.png");
      formData.append("_subject", "New Course Purchase Request!");
      formData.append("_captcha", "false");

      await fetch("https://formsubmit.co/ajax/ranajeetsingha17@gmail.com", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      setStep(2);
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Something went wrong. Please try again or email ranajeetsingha17@gmail.com directly.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
        onClick={onClose}
      ></motion.div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative bg-slate-900 border border-white/10 shadow-2xl rounded-2xl w-full max-w-lg overflow-hidden z-10 max-h-[92vh] overflow-y-auto"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors bg-slate-950/50 rounded-full p-1 z-20"
        >
          <X size={20} />
        </button>

        {step === 1 ? (
          <div className="p-6 md:p-8">
            {/* Header */}
            <div className="mb-6 mt-2">
              <h3 className="font-heading text-2xl font-bold text-white mb-2">Complete Purchase</h3>
              <p className="text-slate-400 text-sm">Pay via UPI and upload your payment screenshot.</p>
            </div>

            {/* Product Card */}
            <div className="bg-slate-950 border border-indigo-500/20 rounded-xl p-4 mb-6 flex justify-between items-center shadow-inner relative overflow-hidden">
              <div className="absolute right-0 top-0 w-32 h-32 bg-indigo-600/5 rounded-full blur-xl"></div>
              <div className="flex items-center gap-3 relative z-10">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded flex items-center justify-center shadow-lg">
                  <FileText className="text-white" size={20} />
                </div>
                <div>
                  <p className="font-bold text-white text-sm">Digital Book PDF</p>
                  <p className="text-xs text-slate-400">Lifetime Access</p>
                </div>
              </div>
              <div className="text-right relative z-10">
                <p className="font-bold text-white text-lg">₹499</p>
                <p className="text-xs text-slate-400 line-through">₹900</p>
              </div>
            </div>

            {/* --- Step 1: UPI Payment Section --- */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold">1</div>
                <p className="text-sm font-bold text-white">Pay ₹499 via UPI</p>
              </div>

              <div className="bg-slate-950 border border-white/10 rounded-xl p-5">
                {/* QR Code */}
                <div className="flex flex-col items-center mb-4">
                  <div className="bg-white p-3 rounded-xl mb-3 shadow-lg">
                    <img 
                      src={UPI_QR_URL} 
                      alt="UPI QR Code - Scan to pay ₹499" 
                      className="w-[180px] h-[180px]"
                    />
                  </div>
                  <p className="text-xs text-slate-400">Scan QR with any UPI app</p>
                </div>

                {/* Divider */}
                <div className="flex items-center gap-3 my-4">
                  <div className="flex-1 h-px bg-white/10"></div>
                  <span className="text-xs text-slate-400 font-medium">OR PAY USING UPI ID</span>
                  <div className="flex-1 h-px bg-white/10"></div>
                </div>

                {/* UPI ID with copy */}
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-slate-900 border border-white/10 rounded-lg px-4 py-3 flex items-center gap-2">
                    <Smartphone size={16} className="text-indigo-400 shrink-0" />
                    <span className="text-sm text-white font-mono tracking-wide">{UPI_ID}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyUPI}
                    className={`shrink-0 px-4 py-3 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${
                      copied 
                        ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" 
                        : "bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 hover:bg-indigo-600/30"
                    }`}
                  >
                    {copied ? <><CheckCircle2 size={14} /> Copied!</> : <><Copy size={14} /> Copy</>}
                  </button>
                </div>
              </div>
            </div>

            {/* --- Step 2: Fill Details & Upload --- */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold">2</div>
                <p className="text-sm font-bold text-white">Fill your details & upload payment proof</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-white/70 uppercase tracking-wider">First Name</label>
                  <input 
                    required
                    type="text" 
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Ranajeet"
                    className="w-full bg-slate-950/50 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500 focus:bg-slate-950 transition-colors placeholder:text-slate-600"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-white/70 uppercase tracking-wider">Last Name</label>
                  <input 
                    required
                    type="text" 
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Singha"
                    className="w-full bg-slate-950/50 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500 focus:bg-slate-950 transition-colors placeholder:text-slate-600"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-white/70 uppercase tracking-wider">Email Address</label>
                <input 
                  required
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  className="w-full bg-slate-950/50 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500 focus:bg-slate-950 transition-colors placeholder:text-slate-600"
                />
                <p className="text-[11px] text-slate-500">Course will be sent to this email</p>
              </div>

              {/* Screenshot Upload */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-white/70 uppercase tracking-wider">Payment Screenshot</label>
                <div className="relative">
                  {screenshotPreview ? (
                    <div className="relative bg-slate-950 border border-emerald-500/30 rounded-xl p-3">
                      <div className="flex items-center gap-3">
                        <img 
                          src={screenshotPreview} 
                          alt="Payment screenshot" 
                          className="w-16 h-16 object-cover rounded-lg border border-white/10"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-white font-medium truncate">{screenshot?.name}</p>
                          <p className="text-xs text-emerald-400 flex items-center gap-1 mt-1">
                            <CheckCircle2 size={12} /> Screenshot uploaded
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => { setScreenshot(null); setScreenshotPreview(null); }}
                          className="text-slate-400 hover:text-red-400 transition-colors p-1"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center w-full py-6 bg-slate-950/50 border-2 border-dashed border-white/10 rounded-xl cursor-pointer hover:border-indigo-500/40 hover:bg-slate-950 transition-all group">
                      <div className="w-10 h-10 rounded-full bg-indigo-600/10 flex items-center justify-center mb-2 group-hover:bg-indigo-600/20 transition-colors">
                        <Upload size={20} className="text-indigo-400" />
                      </div>
                      <span className="text-sm font-medium text-slate-300">Click to upload screenshot</span>
                      <span className="text-[11px] text-slate-500 mt-1">PNG, JPG up to 10MB</span>
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={handleScreenshotChange}
                        className="hidden" 
                      />
                    </label>
                  )}
                </div>
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                disabled={!isFormValid || loading}
                className={`w-full rounded-xl py-4 font-extrabold text-lg transition-all flex items-center justify-center mt-6 ${
                  isFormValid 
                    ? "bg-white hover:bg-white/90 text-black shadow-[0_0_20px_rgba(255,255,255,0.2)] cursor-pointer" 
                    : "bg-slate-800 text-slate-500 cursor-not-allowed"
                }`}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="animate-spin h-5 w-5 border-2 border-black border-t-transparent rounded-full"></span>
                    Submitting...
                  </span>
                ) : isFormValid ? (
                  <><Download size={20} /> Get Course</>
                ) : (
                  <><Lock size={16} /> Fill all fields to continue</>
                )}
              </button>
              
              {/* Help Line */}
              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 mt-4 font-medium">
                <HelpCircle size={12} /> Need help? Email us at{" "}
                <a href="mailto:ranajeetsingha17@gmail.com" className="text-indigo-400 hover:underline">ranajeetsingha17@gmail.com</a>
              </div>
            </form>
          </div>
        ) : (
          <div className="p-10 md:p-12 text-center flex flex-col items-center">
            <div className="w-20 h-20 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-6 border border-green-500/20 shadow-[0_0_30px_rgba(34,197,94,0.2)] relative">
              <div className="absolute inset-0 bg-green-500/20 animate-ping rounded-full"></div>
              <CheckCircle2 size={40} className="relative z-10" />
            </div>
            <h3 className="font-heading text-2xl md:text-3xl font-bold text-white mb-3">Thank You! 🎉</h3>
            <p className="text-slate-400 text-sm mb-6 leading-relaxed max-w-sm">
              We've received your payment details. Your course will be verified and sent to your email within a few hours.
            </p>

            {/* Email delivery info */}
            <div className="w-full bg-slate-950 border border-indigo-500/20 rounded-xl p-5 mb-6 text-left">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-indigo-600/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Mail size={16} className="text-indigo-400" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Course will be sent to:</p>
                  <p className="text-sm text-indigo-400 font-mono mt-1">{email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Clock size={16} className="text-amber-400" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Delivery Time</p>
                  <p className="text-xs text-slate-400 mt-1">Within a few hours after payment verification</p>
                </div>
              </div>
            </div>

            {/* Help note */}
            <div className="w-full bg-slate-800/50 border border-white/5 rounded-xl p-4 mb-6">
              <p className="text-xs text-slate-400 leading-relaxed">
                <HelpCircle size={12} className="inline mr-1 text-slate-300" />
                Didn't receive the course? Check your spam folder or contact us at{" "}
                <a href="mailto:ranajeetsingha17@gmail.com" className="text-indigo-400 hover:underline font-medium">ranajeetsingha17@gmail.com</a>
              </p>
            </div>
            
            <button 
              onClick={onClose}
              className="bg-indigo-600 text-white hover:bg-indigo-600/90 px-8 py-4 rounded-xl font-bold w-full transition-colors flex items-center justify-center gap-3 text-lg shadow-[0_0_20px_rgba(99,102,241,0.3)]"
            >
              Done
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};

const MobileStickyCTA = ({ onCheckout }: { onCheckout: () => void }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show the sticky CTA only after scrolling down a bit (past the initial hero button)
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          className="md:hidden fixed bottom-0 left-0 right-0 p-4 z-40 pointer-events-none"
        >
          {/* Gradient background behind the button for better readability */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent -z-10 pointer-events-none"></div>
          
          <button 
            onClick={onCheckout}
            className="w-full bg-indigo-600 hover:bg-indigo-600/90 text-white px-6 py-4 rounded-2xl text-lg font-bold shadow-[0_10px_40px_rgba(99,102,241,0.5)] flex items-center justify-center gap-3 pointer-events-auto border border-indigo-500/50"
          >
            <Download size={20} /> Get Digital Book — ₹499
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function App() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-indigo-600/30 selection:text-white relative pb-20 md:pb-0">
      <Navbar onCheckout={() => setIsCheckoutOpen(true)} />
      
      <main>
        <Hero onCheckout={() => setIsCheckoutOpen(true)} />
        <SocialProof />
        <CareerValue />
        <WhyThisBook />
        <Content />
        <PDFPreview onCheckout={() => setIsCheckoutOpen(true)} />
        <WhatYouGet />
        <About />
        <Reviews />
        <FAQ />
        <CTASection onCheckout={() => setIsCheckoutOpen(true)} />
      </main>

      <Footer />

      <MobileStickyCTA onCheckout={() => setIsCheckoutOpen(true)} />

      <AnimatePresence>
        {isCheckoutOpen && (
          <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
