import React, { useState, useEffect, useMemo } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'motion/react';
import { Home, User, FolderGit2, Mail, Menu, X, ChevronRight, ArrowUpRight } from 'lucide-react';
import PillNav from './PillNav';
import { personalInfo } from '../data/portfolioData';

const navItems = [
  {
    name: 'Home',
    path: '/',
    icon: Home,
    badge: '01',
    description: 'Overview & Selected Work',
  },
  {
    name: 'About',
    path: '/about',
    icon: User,
    badge: '02',
    description: 'Background, Skills & Wins',
  },
  {
    name: 'Projects',
    path: '/projects',
    icon: FolderGit2,
    badge: '03',
    description: 'Featured Engineering Work',
  },
  {
    name: 'Contact',
    path: '/contact',
    icon: Mail,
    badge: '04',
    description: "Let's connect & collaborate",
  },
];

export default function Navbar() {
  const location = useLocation();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Close menu and un-hide on route change
  useEffect(() => {
    setIsMenuOpen(false);
    setHidden(false);
  }, [location.pathname]);

  // Close menu on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Track scroll direction to hide/reveal mobile header using useMotionValueEvent
  useMotionValueEvent(scrollY, 'change', (latest) => {
    // Only auto-hide in mobile view
    if (window.innerWidth >= 768) {
      if (hidden) setHidden(false);
      return;
    }

    // Keep header visible while mobile menu is open
    if (isMenuOpen) {
      if (hidden) setHidden(false);
      return;
    }

    const previous = scrollY.getPrevious() ?? 0;
    const diff = latest - previous;

    // Near the top of the page, always keep header visible
    if (latest < 50) {
      setHidden(false);
      return;
    }

    // Scrolling down past threshold: hide header
    if (diff > 0 && latest > 80) {
      setHidden(true);
    } else if (diff < 0) {
      // Scrolling up: reveal header
      setHidden(false);
    }
  });

  // Desktop PillNav items configuration
  const desktopItems = useMemo(
    () =>
      navItems.map((item) => ({
        label: (
          <div className="flex items-center gap-2">
            <item.icon size={18} />
            <span className="block">{item.name}</span>
          </div>
        ),
        href: item.path,
        ariaLabel: item.name,
      })),
    []
  );

  return (
    <>
      {/* =========================================
          DESKTOP NAVBAR (Screens >= 768px)
          Preserves original PillNav with GSAP hover effect
         ========================================= */}
      <nav className="hidden md:flex justify-center items-center h-20 px-4 bg-transparent w-full shrink-0">
        <PillNav
          items={desktopItems}
          activeHref={location.pathname}
          baseColor="#c5ff41"
          hoverColor="#1a1817"
          pillTextColor="#151312"
          hoveredPillTextColor="#c5ff41"
          initialLoadAnimation={true}
        />
      </nav>

      {/* =========================================
          MOBILE NAVBAR (Screens < 768px)
          Modern Glassmorphism Dock + Auto-Hide Header
         ========================================= */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsMenuOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
          />
        )}
      </AnimatePresence>

      <motion.header
        variants={{
          visible: { y: 0, opacity: 1 },
          hidden: { y: -80, opacity: 0 },
        }}
        animate={hidden ? 'hidden' : 'visible'}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden={hidden}
        className={`sticky top-0 z-50 w-full px-4 pt-3 pb-1 md:hidden ${hidden ? 'pointer-events-none' : ''}`}
      >
        {/* Floating Top Capsule Bar */}
        <div className="flex items-center justify-between px-3 py-2 rounded-full bg-[#1a1817]/90 backdrop-blur-xl border border-white/10 shadow-lg shadow-black/50">
          {/* Brand Identity */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group"
            onClick={() => setIsMenuOpen(false)}
          >
            <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-[#c5ff41] text-black font-extrabold text-xs tracking-tighter shadow-md shadow-[#c5ff41]/20">
              NP
              {/* Online / Active Indicator Dot */}
              <span className="absolute -bottom-0.5 -right-0.5 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c5ff41] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#c5ff41] border-2 border-[#151312]"></span>
              </span>
            </div>
            <div className="flex flex-col text-left">
              <span className="text-xs font-bold text-white tracking-tight leading-tight group-hover:text-[#c5ff41] transition-colors">
                Nishant Patil
              </span>
              <span className="text-[10px] text-[#998f8f] font-mono leading-tight">
                Software Engineer
              </span>
            </div>
          </Link>

          {/* Action Area: Quick Contact + Menu Button */}
          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="p-2 rounded-full bg-white/5 border border-white/10 text-[#998f8f] hover:text-[#c5ff41] hover:border-[#c5ff41]/40 transition-all active:scale-95"
              aria-label="Contact"
            >
              <Mail size={15} />
            </Link>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 active:scale-95 ${
                isMenuOpen
                  ? 'bg-[#c5ff41] text-black border border-[#c5ff41] shadow-md shadow-[#c5ff41]/25'
                  : 'bg-white/5 text-white border border-white/10 hover:bg-white/10 hover:border-white/20'
              }`}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
            >
              <span>{isMenuOpen ? 'Close' : 'Menu'}</span>
              <div className="w-4 h-4 flex items-center justify-center">
                {isMenuOpen ? <X size={15} /> : <Menu size={15} />}
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu Popover Card with AnimatePresence */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mt-2.5 rounded-3xl bg-[#1a1817]/95 backdrop-blur-2xl border border-white/10 p-4 shadow-2xl shadow-black/80 flex flex-col gap-3.5 overflow-hidden"
            >
                {/* Status Bar */}
                <div className="flex items-center justify-between px-3 py-2 rounded-2xl bg-white/[0.03] border border-white/5 text-xs text-[#998f8f]">
                  <span className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c5ff41] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#c5ff41]"></span>
                    </span>
                    <span className="text-white font-medium text-[11px]">Available for Internships</span>
                  </span>
                  <span className="text-[10px] font-mono text-[#998f8f]/70">2026-2027</span>
                </div>

                {/* Navigation Links */}
                <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
                  {navItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setIsMenuOpen(false)}
                        className={`group flex items-center justify-between p-3 rounded-2xl transition-all duration-200 ${
                          isActive
                            ? 'bg-[#c5ff41]/10 border border-[#c5ff41]/35 text-white shadow-sm shadow-[#c5ff41]/5'
                            : 'bg-white/[0.02] border border-white/5 text-[#998f8f] hover:text-white hover:bg-white/[0.07] hover:border-white/10'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                              isActive
                                ? 'bg-[#c5ff41] text-black shadow-md shadow-[#c5ff41]/20'
                                : 'bg-white/5 text-[#998f8f] group-hover:text-[#c5ff41] group-hover:bg-white/10'
                            }`}
                          >
                            <item.icon size={18} />
                          </div>
                          <div className="flex flex-col text-left">
                            <div className="flex items-center gap-2">
                              <span
                                className={`font-semibold text-sm tracking-tight ${
                                  isActive ? 'text-white' : 'text-white/90 group-hover:text-white'
                                }`}
                              >
                                {item.name}
                              </span>
                              {isActive && (
                                <span className="px-1.5 py-0.5 rounded-md bg-[#c5ff41]/20 text-[#c5ff41] text-[10px] font-mono font-medium">
                                  Current
                                </span>
                              )}
                            </div>
                            <span className="text-[11px] text-[#998f8f] font-normal leading-tight">
                              {item.description}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono text-[#998f8f]/50">
                            {item.badge}
                          </span>
                          <ChevronRight
                            size={16}
                            className={`transition-transform duration-200 ${
                              isActive
                                ? 'text-[#c5ff41] translate-x-0.5'
                                : 'text-[#998f8f]/40 group-hover:text-white group-hover:translate-x-1'
                            }`}
                          />
                        </div>
                      </Link>
                    );
                  })}
                </nav>

                {/* Footer Actions */}
                <div className="pt-2 border-t border-white/10 flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <a
                      href={personalInfo.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-medium text-[#998f8f] hover:text-white hover:bg-white/10 transition-colors"
                    >
                      <FolderGit2 size={14} className="text-[#c5ff41]" />
                      <span>GitHub</span>
                    </a>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-medium text-[#998f8f] hover:text-white hover:bg-white/10 transition-colors"
                    >
                      <Mail size={14} className="text-[#c5ff41]" />
                      <span>Email</span>
                    </a>
                    <Link
                      to="/contact"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex-1 flex items-center justify-center gap-1 py-2.5 px-3 rounded-xl bg-[#c5ff41] text-black text-xs font-bold hover:bg-[#b0f030] transition-colors shadow-sm shadow-[#c5ff41]/20"
                    >
                      <span>Hire Me</span>
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>

                  <div className="flex items-center justify-between px-1 text-[11px] text-[#998f8f]/70 font-mono">
                    <span className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#c5ff41]"></span>
                      {personalInfo.location}
                    </span>
                    <span>{personalInfo.websiteLabel}</span>
                  </div>
                </div>
              </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
