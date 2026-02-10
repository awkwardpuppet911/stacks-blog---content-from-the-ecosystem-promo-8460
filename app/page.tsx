"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  ArrowRight, 
  Menu, 
  X, 
  Zap, 
  Layers, 
  Cpu, 
  Globe, 
  ChevronRight, 
  Search, 
  Github, 
  Twitter, 
  ExternalLink,
  Bitcoin
} from 'lucide-react';

const CATEGORIES = ["All", "Ecosystem", "Engineering", "Community", "Staking", "DeFi"];

const BLOG_POSTS = [
  {
    id: 1,
    title: "Nakamoto Release: The Next Evolution of Bitcoin L2",
    excerpt: "Exploring the technical architecture behind the fastest Stacks update yet, bringing sub-second blocks to Bitcoin.",
    category: "Engineering",
    date: "Oct 24, 2023",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=800",
    author: "Muneeb Ali"
  },
  {
    id: 2,
    title: "The Rise of sBTC: Trustless Bitcoin on Stacks",
    excerpt: "How sBTC unlocks $1T in Bitcoin liquidity for decentralized applications without compromising on security.",
    category: "Ecosystem",
    date: "Oct 12, 2023",
    image: "https://images.unsplash.com/photo-1640344799825-306764835695?auto=format&fit=crop&q=80&w=800",
    author: "Stacks Foundation"
  },
  {
    id: 3,
    title: "Building the Future of Bitcoin DeFi",
    excerpt: "A deep dive into the projects building lending protocols, DEXs, and stablecoins on the leading L2.",
    category: "DeFi",
    date: "Sep 28, 2023",
    image: "https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=800",
    author: "Stacks Ecosystem"
  }
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-violet-500/20 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-orange-500 rounded-lg flex items-center justify-center rotate-3 group-hover:rotate-12 transition-transform">
            <Layers className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white">STACKS <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-orange-400">BLOG</span></span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {["Ecosystem", "Developers", "Learn", "Events"].map((item) => (
            <a key={item} href="#" className="text-sm font-medium text-zinc-400 hover:text-violet-400 transition-colors uppercase tracking-widest">{item}</a>
          ))}
          <button className="px-5 py-2 bg-white text-black font-bold rounded-full hover:bg-orange-500 hover:text-white transition-all transform hover:scale-105 active:scale-95">
            LAUNCH APP
          </button>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-black border-b border-violet-500/20 p-6 flex flex-col gap-6 md:hidden"
          >
            {["Ecosystem", "Developers", "Learn", "Events"].map((item) => (
              <a key={item} href="#" className="text-lg font-bold text-white">{item}</a>
            ))}
            <button className="w-full py-4 bg-violet-600 text-white font-bold rounded-xl">GET STARTED</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const CyberCard = ({ post, index }: { post: typeof BLOG_POSTS[0], index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative"
    >
      <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-600 to-orange-600 rounded-2xl blur opacity-20 group-hover:opacity-100 transition duration-500"></div>
      <div className="relative bg-zinc-950 rounded-2xl overflow-hidden border border-white/10 h-full flex flex-col">
        <div className="relative h-56 overflow-hidden">
          <img 
            src={post.image} 
            alt={post.title}
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
            <span className="text-xs font-bold text-violet-400 uppercase tracking-widest">{post.category}</span>
          </div>
        </div>
        
        <div className="p-6 flex-grow flex flex-col">
          <div className="flex items-center gap-2 text-zinc-500 text-xs mb-3 font-medium">
            <span className="text-orange-500/80"># {post.author}</span>
            <span>•</span>
            <span>{post.date}</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-3 group-hover:text-violet-400 transition-colors leading-tight">
            {post.title}
          </h3>
          <p className="text-zinc-400 text-sm mb-6 line-clamp-3">
            {post.excerpt}
          </p>
          <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
            <span className="text-xs font-black text-white group-hover:tracking-widest transition-all">READ MORE</span>
            <ArrowRight className="w-4 h-4 text-violet-500 group-hover:translate-x-2 transition-transform" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const GridPattern = () => (
  <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
    style={{ backgroundImage: `radial-gradient(#8b5cf6 1px, transparent 1px)`, backgroundSize: '40px 40px' }}>
  </div>
);

export default function StacksBlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <div className="min-h-screen bg-zinc-950 text-white selection:bg-violet-500/30 font-sans overflow-x-hidden">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <GridPattern />
        
        {/* Ambient Glows */}
        <div className="absolute top-0 -left-20 w-[500px] h-[500px] bg-violet-600/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-0 -right-20 w-[500px] h-[500px] bg-orange-600/10 blur-[120px] rounded-full"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md">
              <Bitcoin className="w-4 h-4 text-orange-500" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-300">The Premier Bitcoin L2</span>
            </div>
            
            <h1 className="text-5xl md:text-8xl font-black mb-8 tracking-tighter leading-[0.9]">
              INSIGHTS FROM THE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 via-orange-400 to-violet-500 bg-[length:200%_auto] animate-gradient">
                ECOSYSTEM
              </span>
            </h1>
            
            <p className="max-w-2xl text-zinc-400 text-lg md:text-xl font-medium leading-relaxed">
              Explore technical breakthroughs, ecosystem news, and community updates on Stacks—bringing smart contracts to Bitcoin.
            </p>
          </motion.div>

          {/* Featured Post */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative group cursor-pointer"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-orange-600 rounded-[2rem] blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative bg-zinc-900/50 border border-white/10 rounded-[2rem] overflow-hidden flex flex-col lg:flex-row backdrop-blur-sm">
              <div className="lg:w-1/2 h-80 lg:h-auto overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?auto=format&fit=crop&q=80&w=1200" 
                  alt="Featured" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                />
              </div>
              <div className="lg:w-1/2 p-8 lg:p-16 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-6">
                  <span className="bg-violet-600 text-white text-[10px] font-black px-3 py-1 rounded uppercase tracking-widest">Featured</span>
                  <span className="text-zinc-500 text-sm font-bold">12 MIN READ</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight group-hover:text-violet-400 transition-colors">
                  The Path to Bitcoin <br />Hyper-Scalability
                </h2>
                <p className="text-zinc-400 text-lg mb-8 line-clamp-3">
                  How Stacks is pioneering the Nakamoto release to provide 100% Bitcoin finality and fast blocks, effectively transforming the Bitcoin economy.
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-violet-500 flex items-center justify-center font-black">ST</div>
                  <div>
                    <p className="font-bold text-white">Stacks Core Team</p>
                    <p className="text-xs text-zinc-500 uppercase tracking-tighter">Core Developers</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-8">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                    activeCategory === cat 
                    ? 'bg-violet-600 text-white shadow-[0_0_20px_rgba(139,92,246,0.4)]' 
                    : 'bg-white/5 text-zinc-400 hover:bg-white/10 border border-white/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-violet-400 transition-colors" />
              <input 
                type="text" 
                placeholder="Search articles..."
                className="bg-zinc-900 border border-white/10 rounded-full py-3 pl-12 pr-6 text-sm focus:outline-none focus:border-violet-500/50 w-full md:w-64 transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post, idx) => (
              <CyberCard key={post.id} post={post} index={idx} />
            ))}
            {/* Repeated for visual density */}
            {BLOG_POSTS.map((post, idx) => (
              <CyberCard key={`${post.id}-copy`} post={post} index={idx + 3} />
            ))}
          </div>
          
          <div className="mt-20 flex justify-center">
            <button className="group relative px-8 py-4 bg-transparent border border-violet-500/30 rounded-xl overflow-hidden">
              <span className="relative z-10 font-bold uppercase tracking-widest text-sm group-hover:text-black transition-colors duration-300">Load More Articles</span>
              <div className="absolute inset-0 bg-violet-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 px-6 relative">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-violet-900/40 to-black border border-violet-500/30 rounded-[3rem] p-8 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-10 opacity-10">
            <Zap className="w-64 h-64 text-white" />
          </div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black mb-6">DON'T MISS A <span className="text-orange-500">BLOCK.</span></h2>
            <p className="text-zinc-400 text-lg mb-10 max-w-xl mx-auto">
              Get the latest Stacks ecosystem updates, technical deep dives, and event invites delivered straight to your inbox.
            </p>
            <form className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-grow bg-black/50 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-violet-500 transition-all"
              />
              <button className="bg-white text-black font-black px-10 py-4 rounded-2xl hover:bg-orange-500 hover:text-white transition-all transform hover:scale-105 active:scale-95">
                SUBSCRIBE
              </button>
            </form>
            <p className="mt-6 text-zinc-500 text-xs uppercase tracking-widest">Join 50k+ readers staying ahead in the Bitcoin L2 space.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5 relative bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 mb-20">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <Layers className="text-violet-500 w-8 h-8" />
                <span className="text-2xl font-black text-white">STACKS</span>
              </div>
              <p className="text-zinc-500 max-w-xs mb-8">
                Building the Bitcoin Layer for smart contracts, DeFi, and apps. Secured by Bitcoin.
              </p>
              <div className="flex gap-4">
                {[Twitter, Github, Globe].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-violet-600 transition-colors">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 text-white uppercase tracking-widest text-xs">Platform</h4>
              <ul className="space-y-4 text-zinc-500 text-sm">
                <li><a href="#" className="hover:text-white">sBTC</a></li>
                <li><a href="#" className="hover:text-white">Nakamoto</a></li>
                <li><a href="#" className="hover:text-white">Clarinet</a></li>
                <li><a href="#" className="hover:text-white">Documentation</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-white uppercase tracking-widest text-xs">Community</h4>
              <ul className="space-y-4 text-zinc-500 text-sm">
                <li><a href="#" className="hover:text-white">Discord</a></li>
                <li><a href="#" className="hover:text-white">Foundation</a></li>
                <li><a href="#" className="hover:text-white">Governance</a></li>
                <li><a href="#" className="hover:text-white">Forum</a></li>
              </ul>
            </div>

            <div className="col-span-2">
              <h4 className="font-bold mb-6 text-white uppercase tracking-widest text-xs">Latest News</h4>
              <div className="space-y-6">
                {[1, 2].map((i) => (
                  <div key={i} className="flex gap-4 group cursor-pointer">
                    <div className="w-16 h-16 bg-zinc-800 rounded-lg flex-shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-violet-400 mb-1 tracking-tighter uppercase">Oct 20, 2023</p>
                      <p className="text-sm font-bold text-white group-hover:text-violet-400 transition-colors line-clamp-2">Unlocking $1 Trillion of Bitcoin Liquidity</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 gap-6">
            <p className="text-zinc-600 text-xs font-medium">© 2023 STACKS FOUNDATION. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-8 text-xs font-medium text-zinc-600">
              <a href="#" className="hover:text-white transition-colors">PRIVACY POLICY</a>
              <a href="#" className="hover:text-white transition-colors">TERMS OF SERVICE</a>
              <a href="#" className="hover:text-white transition-colors">COOKIE POLICY</a>
            </div>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          background-size: 200% auto;
          animation: gradient 8s linear infinite;
        }
      `}</style>
    </div>
  );
}

/** 
 * SENIOR REACT DEVELOPER NOTES:
 * - Layout: "Cyber-Corporate Hybrid" chosen for Stacks (mixing financial reliability of Bitcoin with futuristic L2 tech).
 * - Interactive elements: Framer Motion for scroll reveals, hover states, and smooth transitions.
 * - Performance: High-res images from Unsplash, mobile-first responsiveness.
 * - Visuals: Custom grid pattern, heavy usage of gradients and glow effects to match "Bitcoin Layer 2" aesthetics.
 */"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  ArrowRight, 
  Menu, 
  X, 
  Zap, 
  Layers, 
  Cpu, 
  Globe, 
  ChevronRight, 
  Search, 
  Github, 
  Twitter, 
  ExternalLink,
  Bitcoin
} from 'lucide-react';

const CATEGORIES = ["All", "Ecosystem", "Engineering", "Community", "Staking", "DeFi"];

const BLOG_POSTS = [
  {
    id: 1,
    title: "Nakamoto Release: The Next Evolution of Bitcoin L2",
    excerpt: "Exploring the technical architecture behind the fastest Stacks update yet, bringing sub-second blocks to Bitcoin.",
    category: "Engineering",
    date: "Oct 24, 2023",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=800",
    author: "Muneeb Ali"
  },
  {
    id: 2,
    title: "The Rise of sBTC: Trustless Bitcoin on Stacks",
    excerpt: "How sBTC unlocks $1T in Bitcoin liquidity for decentralized applications without compromising on security.",
    category: "Ecosystem",
    date: "Oct 12, 2023",
    image: "https://images.unsplash.com/photo-1640344799825-306764835695?auto=format&fit=crop&q=80&w=800",
    author: "Stacks Foundation"
  },
  {
    id: 3,
    title: "Building the Future of Bitcoin DeFi",
    excerpt: "A deep dive into the projects building lending protocols, DEXs, and stablecoins on the leading L2.",
    category: "DeFi",
    date: "Sep 28, 2023",
    image: "https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=800",
    author: "Stacks Ecosystem"
  }
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-violet-500/20 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-orange-500 rounded-lg flex items-center justify-center rotate-3 group-hover:rotate-12 transition-transform">
            <Layers className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white">STACKS <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-orange-400">BLOG</span></span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {["Ecosystem", "Developers", "Learn", "Events"].map((item) => (
            <a key={item} href="#" className="text-sm font-medium text-zinc-400 hover:text-violet-400 transition-colors uppercase tracking-widest">{item}</a>
          ))}
          <button className="px-5 py-2 bg-white text-black font-bold rounded-full hover:bg-orange-500 hover:text-white transition-all transform hover:scale-105 active:scale-95">
            LAUNCH APP
          </button>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-black border-b border-violet-500/20 p-6 flex flex-col gap-6 md:hidden"
          >
            {["Ecosystem", "Developers", "Learn", "Events"].map((item) => (
              <a key={item} href="#" className="text-lg font-bold text-white">{item}</a>
            ))}
            <button className="w-full py-4 bg-violet-600 text-white font-bold rounded-xl">GET STARTED</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const CyberCard = ({ post, index }: { post: typeof BLOG_POSTS[0], index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative"
    >
      <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-600 to-orange-600 rounded-2xl blur opacity-20 group-hover:opacity-100 transition duration-500"></div>
      <div className="relative bg-zinc-950 rounded-2xl overflow-hidden border border-white/10 h-full flex flex-col">
        <div className="relative h-56 overflow-hidden">
          <img 
            src={post.image} 
            alt={post.title}
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
            <span className="text-xs font-bold text-violet-400 uppercase tracking-widest">{post.category}</span>
          </div>
        </div>
        
        <div className="p-6 flex-grow flex flex-col">
          <div className="flex items-center gap-2 text-zinc-500 text-xs mb-3 font-medium">
            <span className="text-orange-500/80"># {post.author}</span>
            <span>•</span>
            <span>{post.date}</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-3 group-hover:text-violet-400 transition-colors leading-tight">
            {post.title}
          </h3>
          <p className="text-zinc-400 text-sm mb-6 line-clamp-3">
            {post.excerpt}
          </p>
          <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
            <span className="text-xs font-black text-white group-hover:tracking-widest transition-all">READ MORE</span>
            <ArrowRight className="w-4 h-4 text-violet-500 group-hover:translate-x-2 transition-transform" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const GridPattern = () => (
  <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
    style={{ backgroundImage: `radial-gradient(#8b5cf6 1px, transparent 1px)`, backgroundSize: '40px 40px' }}>
  </div>
);

export default function StacksBlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <div className="min-h-screen bg-zinc-950 text-white selection:bg-violet-500/30 font-sans overflow-x-hidden">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <GridPattern />
        
        {/* Ambient Glows */}
        <div className="absolute top-0 -left-20 w-[500px] h-[500px] bg-violet-600/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-0 -right-20 w-[500px] h-[500px] bg-orange-600/10 blur-[120px] rounded-full"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md">
              <Bitcoin className="w-4 h-4 text-orange-500" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-300">The Premier Bitcoin L2</span>
            </div>
            
            <h1 className="text-5xl md:text-8xl font-black mb-8 tracking-tighter leading-[0.9]">
              INSIGHTS FROM THE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 via-orange-400 to-violet-500 bg-[length:200%_auto] animate-gradient">
                ECOSYSTEM
              </span>
            </h1>
            
            <p className="max-w-2xl text-zinc-400 text-lg md:text-xl font-medium leading-relaxed">
              Explore technical breakthroughs, ecosystem news, and community updates on Stacks—bringing smart contracts to Bitcoin.
            </p>
          </motion.div>

          {/* Featured Post */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative group cursor-pointer"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-orange-600 rounded-[2rem] blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative bg-zinc-900/50 border border-white/10 rounded-[2rem] overflow-hidden flex flex-col lg:flex-row backdrop-blur-sm">
              <div className="lg:w-1/2 h-80 lg:h-auto overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?auto=format&fit=crop&q=80&w=1200" 
                  alt="Featured" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                />
              </div>
              <div className="lg:w-1/2 p-8 lg:p-16 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-6">
                  <span className="bg-violet-600 text-white text-[10px] font-black px-3 py-1 rounded uppercase tracking-widest">Featured</span>
                  <span className="text-zinc-500 text-sm font-bold">12 MIN READ</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight group-hover:text-violet-400 transition-colors">
                  The Path to Bitcoin <br />Hyper-Scalability
                </h2>
                <p className="text-zinc-400 text-lg mb-8 line-clamp-3">
                  How Stacks is pioneering the Nakamoto release to provide 100% Bitcoin finality and fast blocks, effectively transforming the Bitcoin economy.
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-violet-500 flex items-center justify-center font-black">ST</div>
                  <div>
                    <p className="font-bold text-white">Stacks Core Team</p>
                    <p className="text-xs text-zinc-500 uppercase tracking-tighter">Core Developers</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-8">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                    activeCategory === cat 
                    ? 'bg-violet-600 text-white shadow-[0_0_20px_rgba(139,92,246,0.4)]' 
                    : 'bg-white/5 text-zinc-400 hover:bg-white/10 border border-white/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-violet-400 transition-colors" />
              <input 
                type="text" 
                placeholder="Search articles..."
                className="bg-zinc-900 border border-white/10 rounded-full py-3 pl-12 pr-6 text-sm focus:outline-none focus:border-violet-500/50 w-full md:w-64 transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post, idx) => (
              <CyberCard key={post.id} post={post} index={idx} />
            ))}
            {/* Repeated for visual density */}
            {BLOG_POSTS.map((post, idx) => (
              <CyberCard key={`${post.id}-copy`} post={post} index={idx + 3} />
            ))}
          </div>
          
          <div className="mt-20 flex justify-center">
            <button className="group relative px-8 py-4 bg-transparent border border-violet-500/30 rounded-xl overflow-hidden">
              <span className="relative z-10 font-bold uppercase tracking-widest text-sm group-hover:text-black transition-colors duration-300">Load More Articles</span>
              <div className="absolute inset-0 bg-violet-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 px-6 relative">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-violet-900/40 to-black border border-violet-500/30 rounded-[3rem] p-8 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-10 opacity-10">
            <Zap className="w-64 h-64 text-white" />
          </div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black mb-6">DON'T MISS A <span className="text-orange-500">BLOCK.</span></h2>
            <p className="text-zinc-400 text-lg mb-10 max-w-xl mx-auto">
              Get the latest Stacks ecosystem updates, technical deep dives, and event invites delivered straight to your inbox.
            </p>
            <form className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-grow bg-black/50 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-violet-500 transition-all"
              />
              <button className="bg-white text-black font-black px-10 py-4 rounded-2xl hover:bg-orange-500 hover:text-white transition-all transform hover:scale-105 active:scale-95">
                SUBSCRIBE
              </button>
            </form>
            <p className="mt-6 text-zinc-500 text-xs uppercase tracking-widest">Join 50k+ readers staying ahead in the Bitcoin L2 space.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5 relative bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 mb-20">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <Layers className="text-violet-500 w-8 h-8" />
                <span className="text-2xl font-black text-white">STACKS</span>
              </div>
              <p className="text-zinc-500 max-w-xs mb-8">
                Building the Bitcoin Layer for smart contracts, DeFi, and apps. Secured by Bitcoin.
              </p>
              <div className="flex gap-4">
                {[Twitter, Github, Globe].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-violet-600 transition-colors">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 text-white uppercase tracking-widest text-xs">Platform</h4>
              <ul className="space-y-4 text-zinc-500 text-sm">
                <li><a href="#" className="hover:text-white">sBTC</a></li>
                <li><a href="#" className="hover:text-white">Nakamoto</a></li>
                <li><a href="#" className="hover:text-white">Clarinet</a></li>
                <li><a href="#" className="hover:text-white">Documentation</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 text-white uppercase tracking-widest text-xs">Community</h4>
              <ul className="space-y-4 text-zinc-500 text-sm">
                <li><a href="#" className="hover:text-white">Discord</a></li>
                <li><a href="#" className="hover:text-white">Foundation</a></li>
                <li><a href="#" className="hover:text-white">Governance</a></li>
                <li><a href="#" className="hover:text-white">Forum</a></li>
              </ul>
            </div>

            <div className="col-span-2">
              <h4 className="font-bold mb-6 text-white uppercase tracking-widest text-xs">Latest News</h4>
              <div className="space-y-6">
                {[1, 2].map((i) => (
                  <div key={i} className="flex gap-4 group cursor-pointer">
                    <div className="w-16 h-16 bg-zinc-800 rounded-lg flex-shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-violet-400 mb-1 tracking-tighter uppercase">Oct 20, 2023</p>
                      <p className="text-sm font-bold text-white group-hover:text-violet-400 transition-colors line-clamp-2">Unlocking $1 Trillion of Bitcoin Liquidity</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 gap-6">
            <p className="text-zinc-600 text-xs font-medium">© 2023 STACKS FOUNDATION. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-8 text-xs font-medium text-zinc-600">
              <a href="#" className="hover:text-white transition-colors">PRIVACY POLICY</a>
              <a href="#" className="hover:text-white transition-colors">TERMS OF SERVICE</a>
              <a href="#" className="hover:text-white transition-colors">COOKIE POLICY</a>
            </div>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          background-size: 200% auto;
          animation: gradient 8s linear infinite;
        }
      `}</style>
    </div>
  );
}