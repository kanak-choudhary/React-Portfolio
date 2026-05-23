import React, { useState, useEffect } from 'react';
import kanakProfile from './assets/kanak profile pic with blaser.png';
import technoskillAwsImg from './assets/technoskillAws.png';
import footbollAppImg from './assets/footbollApp.png';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, Download, Menu, Rocket, Briefcase, Target, Code, User, Layout, Server, Wrench, ExternalLink, HelpCircle, Lightbulb, AlertTriangle, Trophy, Quote, Star, ChevronLeft, ChevronRight, Check, Globe, Cpu, Zap, Terminal, Shield, Send, MapPin, Phone, MessageSquare, Clock, Smartphone } from 'lucide-react';

const Github = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
    <path d="M9 18c-4.51 2-5-2-7-2"></path>
  </svg>
);

const Linkedin = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const Twitter = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
  </svg>
);

const Instagram = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
  </svg>
);

const Youtube = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
  </svg>
);

// Tech Icons
const ReactIcon = () => <svg width="14" height="14" viewBox="-11.5 -10.23174 23 20.46348" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="0" cy="0" r="2.05" fill="#61DAFB"/><g stroke="#61DAFB" strokeWidth="1" fill="none"><ellipse rx="11" ry="4.2"/><ellipse rx="11" ry="4.2" transform="rotate(60)"/><ellipse rx="11" ry="4.2" transform="rotate(120)"/></g></svg>;
const JSIcon = () => <div className="w-3.5 h-3.5 bg-[#F7DF1E] flex items-center justify-center rounded-[2px] font-bold text-[8px] text-black">JS</div>;
const TailwindIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.001 6.353c-1.39-2.317-3.561-3.476-6.512-3.476-4.426 0-7.376 3.476-5.488 10.428 1.888-6.952 4.059-10.428 6.512-10.428 2.453 0 3.323.869 3.518 2.607.195 1.738-1.042 3.826-3.712 6.26-2.67 2.434-3.323 4.606-1.956 6.513 1.368 1.906 3.539 2.859 6.512 2.859 4.426 0 7.376-3.476 5.488-10.428-1.888 6.952-4.059 10.428-6.512 10.428-2.453 0-3.323-.869-3.518-2.607-.195-1.738 1.042-3.826 3.712-6.26 2.67-2.434 3.323-4.606 1.955-6.513z" fill="#06B6D4"/></svg>;
const NodeIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.999 0l-10.392 6v12l10.392 6 10.392-6v-12l-10.392-6zm7.392 16.5l-7.392 4.268-7.392-4.268v-9l7.392-4.268 7.392 4.268v9z" fill="#339933"/></svg>;
const MongoDBIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M17.193 9.555c-.273-1.127-.723-2.155-1.31-3.036-.375-.56-.81-1.077-1.29-1.543-.075-.075-.165-.135-.255-.18a3.28 3.28 0 00-.585-.3c-1.14-.42-2.34-.45-3.495-.12-2.07.63-3.75 2.58-4.47 5.16-.72 2.58-.27 5.25 1.17 7.08.315.39.69.75 1.11 1.05.51.36 1.08.645 1.68.84.195.06.39.105.585.15v2.895h1.23v-2.88c.285-.045.57-.105.855-.18 2.01-.585 3.51-2.28 4.245-4.47.735-2.19.465-4.56-.48-6.39zm-5.745 5.865c-.27.135-.555.24-.855.33-.42.12-.87.18-1.32.18-.75 0-1.455-.165-2.04-.45 1.305-.75 2.19-2.055 2.52-3.87.27-1.485.015-2.835-.615-3.84-.255-.39-.585-.72-.945-.96.48-.39 1.05-.66 1.68-.78.78-.15 1.575-.075 2.295.195 1.065.405 1.95 1.32 2.535 2.625.42.93.63 1.965.63 3.015-.015 1.335-.45 2.565-1.14 3.57a4.91 4.91 0 01-2.745.99z" fill="#47A248"/></svg>;
const FirebaseIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3.89 15.672L6.255.461a.545.545 0 011.018-.112l2.365 4.417zM19.035 19l-2.058-12.721a.545.545 0 00-.934-.334L3.481 19zM19.673 19.34L18.423 11.6l-2.613-2.601a.545.545 0 00-.916.323L12.564 19.34a.78.78 0 001.272.846L16.14 18.2l2.302 1.986a.78.78 0 001.231-.846z" fill="#FFCA28"/></svg>;
const GitIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M23.546 10.93L13.067.452a1.491 1.491 0 00-2.112 0l-2.111 2.111 3.036 3.037a1.5 1.5 0 012.11 2.112l-3.044 3.044a1.5 1.5 0 11-2.112-2.112l-2.887-2.887-1.921 1.92a1.491 1.491 0 000 2.112l10.479 10.48a1.491 1.491 0 002.112 0l10.48-10.48a1.491 1.491 0 000-2.111z" fill="#F05032"/></svg>;
const VSCodeIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M23.15 2.587L18.21.21a1.494 1.494 0 00-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 00-1.276.057L.327 7.261A1 1 0 00.327 8.65l3.67 2.775L.327 14.2a1 1 0 000 1.388l1.322 1.201a1 1 0 001.276.057l4.12-3.128 9.46 8.63a1.494 1.494 0 001.705.29l4.94-2.377A1.5 1.5 0 0024 18.914V5.086a1.5 1.5 0 00-.85-1.35zM18 16.525L11.51 12 18 7.475v9.05z" fill="#007ACC"/></svg>;
const FigmaIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 0a6 6 0 00-6 6 6 6 0 00.17 1.41A6 6 0 003 12a6 6 0 006 6 6 6 0 003-3V12a6 6 0 006-6 6 6 0 00-6-6z" fill="#F24E1E"/><path d="M9 18a6 6 0 01-6-6 6 6 0 016-6v12z" fill="#A259FF"/><path d="M12 12a6 6 0 016 6 6 6 0 01-6 6 6 6 0 01-6-6h6z" fill="#1ABCFE"/><path d="M12 12a6 6 0 016-6 6 6 0 01-6-6v12z" fill="#0ACF83"/><path d="M12 18a6 6 0 016-6 6 6 0 01-6 6h6z" fill="#FF7262"/></svg>;
const JWTIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 24c6.627 0 12-5.373 12-12S18.627 0 12 0 0 5.373 0 12s5.373 12 12 12z" fill="#FB015B"/><path d="M12 24c6.627 0 12-5.373 12-12S18.627 0 12 0 0 5.373 0 12s5.373 12 12 12z" fill="url(#jwt-grad)"/><defs><linearGradient id="jwt-grad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse"><stop stopColor="#FB015B"/><stop offset="1" stopColor="#D63AFF"/></linearGradient></defs></svg>;

const DotPattern = ({ className }) => (
  <svg width="80" height="80" viewBox="0 0 80 80" className={`absolute ${className}`} fill="none" xmlns="http://www.w3.org/2000/svg">
    <pattern id="dots" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="2" fill="#E2E8F0"/>
    </pattern>
    <rect width="80" height="80" fill="url(#dots)"/>
  </svg>
);

export default function App() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("div[id]");
      let current = 'home';
      
      if (window.scrollY < 150) {
        current = 'home';
      } else {
        sections.forEach((section) => {
          const sectionTop = section.offsetTop;
          if (window.scrollY >= sectionTop - 250) {
            current = section.getAttribute("id");
          }
        });
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Create FormData from the form
    const formData = new FormData(e.target);
    
    // IMPORTANT: Get your free Access Key at https://web3forms.com/
    // and paste it below to receive emails.
    formData.append("access_key", "YOUR_ACCESS_KEY_HERE");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setIsSubmitted(true);
        e.target.reset(); // Clear form
        setTimeout(() => setIsSubmitted(false), 5000);
      } else {
        console.error("Submission Error:", data);
        alert("Failed to send message. Please check your Access Key.");
      }
    } catch (error) {
      console.error("Network Error:", error);
      alert("Something went wrong. Please try again later.");
    }
  };
  return (
    <div className="min-h-screen bg-[#f8fafc] pt-24 md:pt-28 pb-12 md:pb-20 px-4 md:px-8 flex flex-col items-center gap-16 relative overflow-x-hidden font-sans">

      {/* Sticky Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 bg-white/80 backdrop-blur-xl border-b border-white/60 shadow-[0_2px_20px_rgba(0,0,0,0.06)]">
        {/* Left: Brand */}
        <div className="flex items-center">
          <a href="#" className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-blue-500 shadow-sm shrink-0">
              <img src={kanakProfile} alt="Kanak" className="w-full h-full object-cover object-top" />
            </div>
            <span className="font-extrabold text-sm md:text-base tracking-tight text-slate-800 hover:text-blue-500 transition-colors">
              KANAK<span className="text-blue-500">.dev</span>
            </span>
          </a>
        </div>

        {/* Center: Navigation Links */}
        <div className="hidden md:flex items-center space-x-6 lg:space-x-8 absolute left-1/2 -translate-x-1/2">
          {['Home', 'About', 'Skills', 'Projects', 'Services', 'Testimonials', 'Contact'].map((item) => {
            const sectionId = item.toLowerCase();
            const isActive = activeSection === sectionId || (sectionId === 'projects' && activeSection === 'case-studies');
            return (
              <a 
                key={item}
                href={item === 'Home' ? '#' : `#${sectionId}`} 
                className={`font-semibold text-xs border-b-2 pb-1 transition-all ${isActive ? 'text-blue-500 border-blue-500' : 'text-slate-500 hover:text-blue-500 border-transparent hover:border-blue-500'}`}
              >
                {item}
              </a>
            )
          })}
        </div>

        {/* Right: CTA / Mobile Menu */}
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })} 
            className="hidden md:block bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-full text-xs font-semibold transition-colors shadow-lg shadow-blue-500/20"
          >
            Hire Me
          </button>
          
          <button className="md:hidden text-slate-800 hover:text-blue-500 transition-colors">
            <Menu />
          </button>
        </div>
      </nav>
      {/* Subtle Background Decorations exactly like the latest screenshot */}
      <div className="absolute top-[5%] left-[5%] w-[300px] h-[300px] bg-blue-400/5 rounded-full blur-[80px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[5%] right-[5%] w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none z-0"></div>
      
      <DotPattern className="top-10 right-10 opacity-40" />
      <DotPattern className="bottom-10 left-10 opacity-40" />

      {/* Main Container Card */}
      <div className="w-[94%] max-w-5xl bg-white/85 backdrop-blur-2xl rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] relative z-10 p-8 md:p-12 pb-14 md:pb-16 overflow-hidden border border-white">
        
        {/* Inner floating decorative blobs for Hero Card */}
        <div className="absolute top-[-10%] right-[10%] w-64 h-64 bg-blue-200/40 rounded-full filter blur-[40px] pointer-events-none -z-10"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-80 h-80 bg-blue-300/30 rounded-full filter blur-[50px] pointer-events-none -z-10"></div>
        <div className="absolute top-[40%] left-[-10%] w-48 h-48 bg-blue-100/50 rounded-full filter blur-[30px] pointer-events-none -z-10"></div>
        

        {/* Hero Content */}
        <div className="flex flex-col lg:flex-row lg:items-stretch lg:justify-center gap-10 lg:gap-16 xl:gap-24 relative z-20">
          
          {/* Left Side */}
          <div className="flex-1 relative pt-2 max-w-lg flex flex-col justify-between">
            <div className="flex-1 flex flex-col justify-center">
              <motion.p 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
                className="text-slate-400 text-sm mb-2 font-light tracking-wide"
              >
                Hello, I'm
              </motion.p>
              <motion.h1 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
                className="text-3xl md:text-[42px] font-semibold text-slate-800 mb-2 tracking-tight leading-tight"
              >
               Kanak Choudhary
              </motion.h1>
              <motion.h2 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
                className="text-base md:text-lg font-medium text-slate-600 mb-4"
              >
                Full Stack <span className="text-blue-500">Developer</span>
              </motion.h2>
              
              <motion.p 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
                className="text-slate-400 text-xs md:text-sm mb-8 max-w-xs leading-relaxed font-light"
              >
                I specialize in building scalable web applications, bridging the gap between elegant front-end design and robust back-end architecture.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}
                className="flex items-center gap-3 mb-10"
              >
                <a 
                  href="https://github.com/kanak-choudhary" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2.5 rounded-lg text-xs font-medium transition-all shadow-md shadow-blue-500/20 inline-flex items-center justify-center"
                >
                  View My Work
                </a>
                <a 
                  href="https://drive.google.com/file/d/1AaZbNq3MYjJ5Ry-EgK0hOSzaAY7I3EGX/view?usp=sharing" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="border border-blue-200 text-blue-500 hover:bg-blue-50 px-5 py-2.5 rounded-lg text-xs font-medium transition-all flex items-center gap-2"
                >
                  Download CV <Download className="w-3 h-3" />
                </a>
              </motion.div>
            </div>
            
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.6 }}>
              <p className="text-slate-400 text-xs font-medium mb-4">Find me on</p>
              <div className="flex gap-3">
                <a 
                  href="https://github.com/kanak-choudhary" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-full bg-white border border-slate-100 shadow-[0_4px_15px_rgba(0,0,0,0.05)] flex items-center justify-center text-[#333] hover:text-white hover:bg-slate-900 hover:border-slate-900 hover:scale-110 hover:shadow-md transition-all duration-300"
                >
                  <Github />
                </a>
                <a 
                  href="https://www.linkedin.com/in/kanak-choudhary-dev" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-full bg-white border border-slate-100 shadow-[0_4px_15px_rgba(0,0,0,0.05)] flex items-center justify-center text-[#0A66C2] hover:text-white hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:scale-110 hover:shadow-md transition-all duration-300"
                >
                  <Linkedin />
                </a>
                <a 
                  href="mailto:kanak25.choudhary@gmail.com" 
                  className="w-10 h-10 rounded-full bg-white border border-slate-100 shadow-[0_4px_15px_rgba(0,0,0,0.05)] flex items-center justify-center text-[#EA4335] hover:text-white hover:bg-[#EA4335] hover:border-[#EA4335] hover:scale-110 hover:shadow-md transition-all duration-300"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>
          
          {/* Right Side */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }}
            className="flex-1 flex flex-col justify-between relative max-w-md"
          >
            <div className="flex-1 flex items-center justify-center lg:justify-end py-6 lg:py-0">
              <DotPattern className="-bottom-6 -right-6 -z-10" />
              
              <div className="relative w-[260px] h-[260px] md:w-[320px] md:h-[320px] flex items-center justify-center">
                {/* Spinning Outer Dashed Ring and Dots */}
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0"
                >
                  {/* Outer Dashed Ring */}
                  <div className="absolute inset-0 rounded-full border border-blue-200 border-dashed"></div>
                  
                  {/* Blue dots on the ring */}
                  <div className="absolute top-[14.6%] left-[14.6%] -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-blue-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.6)]"></div>
                  <div className="absolute top-[85.4%] left-[85.4%] -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-blue-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.6)]"></div>
                </motion.div>
                
                {/* Large light blue accent circle behind image */}
                <div className="absolute top-6 right-8 bottom-8 left-6 rounded-full bg-blue-50"></div>

                {/* Profile Image Container */}
                <div className="absolute inset-4 rounded-full overflow-hidden bg-slate-100 border-4 border-white hover:border-blue-400/60 hover:shadow-[0_0_25px_rgba(59,130,246,0.6)] z-10 shadow-xl transition-all duration-300 cursor-pointer group/img">
                  <img 
                    src={kanakProfile} 
                    alt="Profile" 
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover/img:scale-105" 
                  />
                </div>
              </div>
            </div>

            {/* Available for work badge */}
            <motion.div 
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-0 right-4 lg:bottom-0 lg:right-12 bg-white px-5 py-3 rounded-full shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)] flex items-center gap-3 z-30 border border-slate-100 transition-transform hover:scale-105"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
              <span className="text-xs font-bold text-slate-700 tracking-wide">Available for work</span>
            </motion.div>
          </motion.div>
          
        </div>
      </div>

      {/* About Me Section */}
      <motion.div 
        id="about"
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.5 }} viewport={{ once: true }}
        className="w-[94%] max-w-5xl bg-white/85 backdrop-blur-2xl rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] relative z-10 p-8 overflow-hidden border border-white"
      >
        {/* Inner floating decorative blobs for About Card */}
        <div className="absolute top-[-10%] right-[10%] w-64 h-64 bg-blue-200/40 rounded-full filter blur-[40px] pointer-events-none -z-10"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-80 h-80 bg-blue-300/30 rounded-full filter blur-[50px] pointer-events-none -z-10"></div>
        <div className="absolute top-[40%] left-[-10%] w-48 h-48 bg-blue-100/50 rounded-full filter blur-[30px] pointer-events-none -z-10"></div>
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 relative z-20">
          
          {/* Left Side: Timeline */}
          <div className="flex-1 relative pt-2">
            <span className="text-blue-500 font-semibold text-xs tracking-wider mb-4 inline-block">About Me</span>
            
            <h2 className="text-3xl md:text-[40px] font-bold text-slate-800 mb-2 tracking-tight leading-tight">
              My Story. My Drive.<br/>
              <span className="text-blue-500">My Vision.</span>
            </h2>
            
            <p className="text-slate-500 text-xs md:text-sm mb-10 max-w-sm leading-relaxed font-light">
              I don't just write code — I build digital experiences, empower people, and create impact through technology and education.
            </p>
            
            {/* Timeline */}
            <div className="space-y-6">
              {/* Item 1 */}
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center shrink-0 shadow-sm"><Rocket size={14} /></div>
                  <div className="w-px h-full bg-slate-200 my-2 min-h-[30px]"></div>
                </div>
                <div className="pb-2">
                  <h3 className="text-sm font-semibold text-slate-800 mb-1 flex items-center gap-2"><span className="text-blue-500">01</span> The Beginning</h3>
                  <p className="text-xs text-slate-400 font-light max-w-[280px] leading-relaxed">Everything started with curiosity and tiny experiments. YouTube tutorials, late nights, and a lot of passion turned into my first lines of code.</p>
                </div>
              </div>
              
              {/* Item 2 */}
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center shrink-0 shadow-sm"><Briefcase size={14} /></div>
                  <div className="w-px h-full bg-slate-200 my-2 min-h-[30px]"></div>
                </div>
                <div className="pb-2">
                  <h3 className="text-sm font-semibold text-slate-800 mb-1 flex items-center gap-2"><span className="text-blue-500">02</span> Where I Am Now</h3>
                  <p className="text-xs text-slate-400 font-light max-w-[280px] leading-relaxed">I have successfully completed my Full Stack Developer training. I am actively building complex projects and eager to bring my skills to a professional team.</p>
                </div>
              </div>
              
              {/* Item 3 */}
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center shrink-0 shadow-sm"><Target size={14} /></div>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-800 mb-1 flex items-center gap-2"><span className="text-blue-500">03</span> Where I'm Going</h3>
                  <p className="text-xs text-slate-400 font-light max-w-[280px] leading-relaxed">My vision is to build impactful tech products and a strong learning ecosystem that helps people grow and achieve their dreams.</p>
                </div>
              </div>
            </div>
            
          </div>
          
          {/* Right Side: Image and Badges */}
          <div className="flex-1 flex flex-col items-center justify-center relative mt-10 lg:mt-0">
            <DotPattern className="-top-10 -right-4 -z-10" />
            
            <div className="relative w-[280px] h-[280px] md:w-[320px] md:h-[320px] flex items-center justify-center mb-8">
              {/* Outer Dashed Ring (Static) */}
              <div className="absolute inset-0 rounded-full border border-blue-200 border-dashed"></div>
              
              {/* Profile Image Container */}
              <div className="absolute inset-4 rounded-full overflow-hidden bg-slate-100 border-4 border-white hover:border-blue-400/60 hover:shadow-[0_0_25px_rgba(59,130,246,0.6)] z-10 shadow-xl transition-all duration-300 cursor-pointer group/aboutimg">
                <img 
                  src={kanakProfile} 
                  alt="Profile" 
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover/aboutimg:scale-105" 
                />
              </div>

              {/* Static Orbit Badges Wrapper */}
              <div className="absolute inset-0 pointer-events-none z-20">
                {/* Floating Badge 1 (Top Center - 90°) */}
                <motion.div 
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-[8%] left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/90 backdrop-blur px-4 py-2.5 rounded-2xl shadow-[0_8px_20px_rgba(0,0,0,0.08)] hover:shadow-[0_0_25px_rgba(59,130,246,0.6)] hover:bg-blue-500 hover:border-blue-500 border border-slate-50 p-2.5 flex items-center gap-3 transition-all duration-300 pointer-events-auto cursor-pointer group/badge whitespace-nowrap"
                >
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-500 group-hover/badge:bg-white/20 group-hover/badge:text-white flex items-center justify-center shrink-0 transition-all duration-300">
                    <Target size={14} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800 group-hover/badge:text-white transition-colors duration-300 leading-none">Passionate</p>
                    <p className="text-[9px] text-slate-500 group-hover/badge:text-blue-100 transition-colors duration-300 mt-1">Developer</p>
                  </div>
                </motion.div>

                {/* Floating Badge 2 (Bottom Left - 210°) */}
                <motion.div 
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                  className="absolute top-[71%] left-[13.6%] -translate-x-1/2 -translate-y-1/2 bg-white/90 backdrop-blur px-4 py-2.5 rounded-2xl shadow-[0_8px_20px_rgba(0,0,0,0.08)] hover:shadow-[0_0_25px_rgba(59,130,246,0.6)] hover:bg-blue-500 hover:border-blue-500 border border-slate-50 p-2.5 flex items-center gap-3 transition-all duration-300 pointer-events-auto cursor-pointer group/badge whitespace-nowrap"
                >
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-500 group-hover/badge:bg-white/20 group-hover/badge:text-white flex items-center justify-center shrink-0 transition-all duration-300">
                    <Code size={14} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800 group-hover/badge:text-white transition-colors duration-300 leading-none">10+</p>
                    <p className="text-[9px] text-slate-500 group-hover/badge:text-blue-100 transition-colors duration-300 mt-1">Projects Delivered</p>
                  </div>
                </motion.div>

                {/* Floating Badge 3 (Bottom Right - 330°) */}
                <motion.div 
                  animate={{ y: [0, -7, 0] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                  className="absolute top-[71%] left-[86.4%] -translate-x-1/2 -translate-y-1/2 bg-white/90 backdrop-blur px-4 py-2.5 rounded-2xl shadow-[0_8px_20px_rgba(0,0,0,0.08)] hover:shadow-[0_0_25px_rgba(59,130,246,0.6)] hover:bg-blue-500 hover:border-blue-500 border border-slate-50 p-2.5 flex items-center gap-3 transition-all duration-300 pointer-events-auto cursor-pointer group/badge whitespace-nowrap"
                >
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-500 group-hover/badge:bg-white/20 group-hover/badge:text-white flex items-center justify-center shrink-0 transition-all duration-300">
                    <Rocket size={14} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800 group-hover/badge:text-white transition-colors duration-300 leading-none">Fast</p>
                    <p className="text-[9px] text-slate-500 group-hover/badge:text-blue-100 transition-colors duration-300 mt-1">Learner</p>
                  </div>
                </motion.div>
              </div>
            </div>
            
            {/* Multiple Hats */}
            <div className="flex flex-col items-center">
              <p className="text-xs text-slate-500 mb-3">I wear <span className="text-blue-500 font-medium">multiple</span> hats</p>
              <div className="flex gap-4">
                <div className="bg-white px-4 py-2 rounded-full shadow-sm text-[10px] font-semibold text-slate-600 flex items-center gap-1.5 border border-slate-100"><User size={12} className="text-blue-500"/> Developer</div>
                <div className="bg-white px-4 py-2 rounded-full shadow-sm text-[10px] font-semibold text-slate-600 flex items-center gap-1.5 border border-slate-100"><Code size={12} className="text-blue-500"/> Frontend</div>
                <div className="bg-white px-4 py-2 rounded-full shadow-sm text-[10px] font-semibold text-slate-600 flex items-center gap-1.5 border border-slate-100"><Briefcase size={12} className="text-blue-500"/> Backend</div>
              </div>
            </div>

          </div>
          
        </div>
      </motion.div>

      {/* Skills Section */}
      <motion.div 
        id="skills"
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.5 }} viewport={{ once: true }}
        className="w-[94%] max-w-5xl bg-white/85 backdrop-blur-2xl rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] relative z-10 p-8 overflow-hidden border border-white"
      >
        {/* Decorative background blobs */}
        <div className="absolute top-[-20%] left-[20%] w-64 h-64 bg-blue-100/50 rounded-full filter blur-[40px] pointer-events-none -z-10"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-80 h-80 bg-blue-200/30 rounded-full filter blur-[50px] pointer-events-none -z-10"></div>
        
        {/* Header */}
        <div className="text-center mb-12">
          <span className="bg-blue-50 text-blue-500 font-semibold text-[10px] uppercase tracking-widest px-3 py-1 rounded-full inline-block mb-4">My Skills</span>
          <h2 className="text-3xl md:text-[38px] font-bold text-slate-800 mb-4 tracking-tight">
            Skills & <span className="text-blue-500">Technologies</span>
          </h2>
          <p className="text-slate-500 text-xs md:text-sm max-w-lg mx-auto font-light">
            Technologies I use to build scalable, modern and efficient applications.
          </p>
        </div>

        {/* 3 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          
          {/* Frontend Card */}
          <div className="bg-white/90 rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-50 relative overflow-hidden group hover:shadow-[0_8px_30px_rgb(59,130,246,0.1)] transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center shrink-0"><Layout size={18} /></div>
              <h3 className="text-base font-bold text-slate-800">Frontend</h3>
            </div>
            <p className="text-[10px] text-slate-500 mb-6 leading-relaxed">Building responsive and interactive user interfaces.</p>
            
            <div className="grid grid-cols-2 gap-2.5">
              <div className="flex items-center gap-2 bg-slate-50/80 px-2.5 py-2 rounded-lg border border-slate-100"><ReactIcon/><span className="text-[10px] font-semibold text-slate-700">React</span></div>
              <div className="flex items-center gap-2 bg-slate-50/80 px-2.5 py-2 rounded-lg border border-slate-100"><JSIcon/><span className="text-[10px] font-semibold text-slate-700">JavaScript</span></div>
              <div className="flex items-center gap-2 bg-slate-50/80 px-2.5 py-2 rounded-lg border border-slate-100"><TailwindIcon/><span className="text-[10px] font-semibold text-slate-700">Tailwind</span></div>
              <div className="flex items-center gap-2 bg-slate-50/80 px-2.5 py-2 rounded-lg border border-slate-100"><div className="w-3.5 h-3.5 bg-[#E34F26] rounded-[2px] flex items-center justify-center font-bold text-[7px] text-white">H5</div><span className="text-[10px] font-semibold text-slate-700">HTML5</span></div>
              <div className="flex items-center gap-2 bg-slate-50/80 px-2.5 py-2 rounded-lg border border-slate-100"><div className="w-3.5 h-3.5 bg-[#1572B6] rounded-[2px] flex items-center justify-center font-bold text-[7px] text-white">C3</div><span className="text-[10px] font-semibold text-slate-700">CSS3</span></div>
              <div className="flex items-center gap-2 bg-slate-50/80 px-2.5 py-2 rounded-lg border border-slate-100"><div className="w-3.5 h-3.5 bg-[#7952B3] rounded-[2px] flex items-center justify-center font-bold text-[7px] text-white">B</div><span className="text-[10px] font-semibold text-slate-700">Bootstrap</span></div>
            </div>
            {/* Bottom Accent Line */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-blue-500 rounded-t-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>

          {/* Backend Card */}
          <div className="bg-white/90 rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-50 relative overflow-hidden group hover:shadow-[0_8px_30px_rgb(59,130,246,0.1)] transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center shrink-0"><Server size={18} /></div>
              <h3 className="text-base font-bold text-slate-800">Backend</h3>
            </div>
            <p className="text-[10px] text-slate-500 mb-6 leading-relaxed">Building robust APIs and scalable backend systems.</p>
            
            <div className="grid grid-cols-2 gap-2.5">
              <div className="flex items-center gap-2 bg-slate-50/80 px-2.5 py-2 rounded-lg border border-slate-100"><NodeIcon/><span className="text-[10px] font-semibold text-slate-700">Node.js</span></div>
              <div className="flex items-center gap-2 bg-slate-50/80 px-2.5 py-2 rounded-lg border border-slate-100"><div className="w-3.5 h-3.5 bg-slate-400 rounded-[2px] flex items-center justify-center font-bold text-[6px] text-white">EX</div><span className="text-[10px] font-semibold text-slate-700">Express.js</span></div>
              <div className="flex items-center gap-2 bg-slate-50/80 px-2.5 py-2 rounded-lg border border-slate-100"><MongoDBIcon/><span className="text-[10px] font-semibold text-slate-700">MongoDB</span></div>
              <div className="flex items-center gap-2 bg-slate-50/80 px-2.5 py-2 rounded-lg border border-slate-100"><FirebaseIcon/><span className="text-[10px] font-semibold text-slate-700">Firebase</span></div>
              <div className="flex items-center gap-2 bg-slate-50/80 px-2.5 py-2 rounded-lg border border-slate-100"><div className="w-3.5 h-3.5 bg-[#007ACC] rounded-full flex items-center justify-center font-bold text-[5px] text-white">API</div><span className="text-[10px] font-semibold text-slate-700">REST API</span></div>
              <div className="flex items-center gap-2 bg-slate-50/80 px-2.5 py-2 rounded-lg border border-slate-100"><JWTIcon/><span className="text-[10px] font-semibold text-slate-700">JWT</span></div>
            </div>
            {/* Bottom Accent Line */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-blue-500 rounded-t-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>

          {/* Tools & Platforms Card */}
          <div className="bg-white/90 rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-50 relative overflow-hidden group hover:shadow-[0_8px_30px_rgb(59,130,246,0.1)] transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center shrink-0"><Wrench size={18} /></div>
              <h3 className="text-base font-bold text-slate-800">Tools & Platforms</h3>
            </div>
            <p className="text-[10px] text-slate-500 mb-6 leading-relaxed">Tools and platforms that help me build faster and better.</p>
            
            <div className="grid grid-cols-2 gap-2.5">
              <div className="flex items-center gap-2 bg-slate-50/80 px-2.5 py-2 rounded-lg border border-slate-100"><GitIcon/><span className="text-[10px] font-semibold text-slate-700">Git</span></div>
              <div className="flex items-center gap-2 bg-slate-50/80 px-2.5 py-2 rounded-lg border border-slate-100"><Github size={14}/><span className="text-[10px] font-semibold text-slate-700">GitHub</span></div>
              <div className="flex items-center gap-2 bg-slate-50/80 px-2.5 py-2 rounded-lg border border-slate-100"><VSCodeIcon/><span className="text-[10px] font-semibold text-slate-700">VS Code</span></div>
              <div className="flex items-center gap-2 bg-slate-50/80 px-2.5 py-2 rounded-lg border border-slate-100"><div className="w-3.5 h-3.5 bg-black rounded-[2px] flex items-center justify-center"><svg width="8" height="8" viewBox="0 0 24 24" fill="white"><path d="M24 22.525H0l12-21.05 12 21.05z"/></svg></div><span className="text-[10px] font-semibold text-slate-700">Vercel</span></div>
              <div className="flex items-center gap-2 bg-slate-50/80 px-2.5 py-2 rounded-lg border border-slate-100"><div className="w-3.5 h-3.5 bg-[#FF9900] rounded-[2px] flex items-center justify-center font-bold text-[6px] text-white">AWS</div><span className="text-[10px] font-semibold text-slate-700">AWS</span></div>
              <div className="flex items-center gap-2 bg-slate-50/80 px-2.5 py-2 rounded-lg border border-slate-100"><FigmaIcon/><span className="text-[10px] font-semibold text-slate-700">Figma</span></div>
            </div>
            {/* Bottom Accent Line */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-blue-500 rounded-t-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>

        </div>

        {/* Other Technologies */}
        <div className="text-center mt-8 relative">
          <div className="flex items-center justify-center mb-5 gap-2">
            <div className="w-12 h-px bg-slate-100 rotate-[20deg]"></div>
            <h4 className="text-[11px] font-bold text-slate-800 bg-white px-4">Other Technologies</h4>
            <div className="w-12 h-px bg-slate-100 -rotate-[20deg]"></div>
          </div>
          <div className="overflow-hidden w-full relative">
            <style>{`
              @keyframes marquee-scroll {
                0%   { transform: translateX(0); }
                100% { transform: translateX(-50%); }
              }
              .marquee-track {
                display: flex;
                width: max-content;
                animation: marquee-scroll 18s linear infinite;
              }
              .marquee-track:hover {
                animation-play-state: paused;
              }
            `}</style>
            <div className="marquee-track">
              {[...['Sass', 'EmailJS', 'Postman', 'Netlify', 'Railway', 'Cloudinary', 'ES6+', 'MUI', 'Framer Motion'], ...['Sass', 'EmailJS', 'Postman', 'Netlify', 'Railway', 'Cloudinary', 'ES6+', 'MUI', 'Framer Motion']].map((tech, i) => (
                <span key={i} className="mx-2 px-5 py-2 bg-white text-blue-500 text-[10px] font-semibold rounded-full border border-slate-100 shadow-sm hover:border-blue-200 hover:shadow-md transition-all cursor-pointer whitespace-nowrap">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

      </motion.div>

      {/* Featured Projects Section */}
      <motion.div 
        id="projects"
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.5 }} viewport={{ once: true }}
        className="w-[94%] max-w-5xl bg-white/85 backdrop-blur-2xl rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] relative z-10 p-8 overflow-hidden border border-white"
      >
        {/* Header */}
        <div className="text-center mb-12">
          <span className="bg-blue-50 text-blue-500 font-semibold text-[10px] uppercase tracking-widest px-3 py-1 rounded-full inline-block mb-4">My Work</span>
          <h2 className="text-3xl md:text-[38px] font-bold text-slate-800 mb-4 tracking-tight">
            Featured <span className="text-blue-500 relative">
              Projects
              <div className="absolute -bottom-1 left-0 w-full h-1 bg-blue-500/20 rounded-full"></div>
            </span>
          </h2>
          <p className="text-slate-500 text-xs md:text-sm max-w-lg mx-auto font-light">
            A collection of my best work that solves real-world problems.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {[
            { id: '01', title: 'TechnoSkill AWS', desc: 'A Modern Attendance management system for Student, Mentors and Admin.', img: technoskillAwsImg, link: 'https://techno-ams.vercel.app/', tech: [<ReactIcon key="r"/>, <JSIcon key="j"/>, <NodeIcon key="n"/>] },
            { id: '02', title: 'Football Match API', desc: 'A responsive application to track football matches and stats using external API.', img: footbollAppImg, link: 'https://match-football-api.vercel.app/', tech: [<ReactIcon key="r"/>, <JSIcon key="j"/>, <TailwindIcon key="t"/>] },
            { id: '03', title: 'Dashboard Pro', desc: 'Analytics dashboard for businesses with real-time data and reports.', img: '/dashboard.png', link: '#', tech: [<ReactIcon key="r"/>, <NodeIcon key="n"/>, <MongoDBIcon key="m"/>] },
            { id: '04', title: 'Personal Portfolio', desc: 'My personal portfolio built with modern UI/UX and animations.', img: '/technoskill.png', link: '#', tech: [<ReactIcon key="r"/>, <TailwindIcon key="t"/>, <Rocket key="ro" size={14} className="text-blue-400"/>] }
          ].map((proj) => (
            <div key={proj.id} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
              <div className="text-[10px] font-bold text-blue-500 mb-2">{proj.id}</div>
              <div className="aspect-video bg-slate-50 rounded-xl mb-4 overflow-hidden border border-slate-100 relative">
                <img src={proj.img} alt={proj.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-2 left-2 w-2 h-2 rounded-full bg-red-400/20 border border-red-400/30"></div>
                <div className="absolute top-2 left-5 w-2 h-2 rounded-full bg-yellow-400/20 border border-yellow-400/30"></div>
                <div className="absolute top-2 left-8 w-2 h-2 rounded-full bg-green-400/20 border border-green-400/30"></div>
              </div>
              <h3 className="text-xs font-bold text-slate-800 mb-1.5 flex items-center gap-1.5">{proj.title} <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div></h3>
              <p className="text-[9px] text-slate-400 mb-4 leading-relaxed line-clamp-2">{proj.desc}</p>
              
              <div className="flex items-center gap-1.5 mb-4">
                {proj.tech.map((Icon, i) => <div key={i} className="w-6 h-6 rounded-md bg-slate-50 border border-slate-100 flex items-center justify-center">{Icon}</div>)}
              </div>

              <div className="flex items-center gap-2">
                <a href={proj.link || '#'} target="_blank" rel="noopener noreferrer" className="flex-1 bg-blue-500 text-white py-2 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1.5 shadow-sm shadow-blue-500/20 hover:bg-blue-600 transition-colors">
                  Live Demo <ExternalLink size={10} />
                </a>
                <button className="w-8 h-8 rounded-lg border border-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors">
                  <Github size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Case Study Card (Bottom) */}
        <div className="bg-slate-50/50 rounded-3xl border border-slate-100 overflow-hidden flex flex-col md:flex-row">
          <div className="w-full md:w-[30%] bg-blue-500 p-8 text-white relative">
            <div className="absolute top-4 right-4 text-[10px] font-bold opacity-50">CASE STUDY</div>
            <h3 className="text-xl font-bold mb-4 mt-4">TechnoSkill Platform</h3>
            <p className="text-[10px] opacity-80 mb-8 leading-relaxed">An online learning platform to teach coding in a structured and project-based way.</p>
            <button className="bg-white text-blue-500 px-6 py-2.5 rounded-xl text-xs font-bold shadow-xl flex items-center gap-2 hover:bg-slate-50 transition-colors">
              View Live <ArrowRight size={14} />
            </button>
          </div>
          
          <div className="flex-1 p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 bg-white">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-blue-500"><Rocket size={16}/><h4 className="text-[11px] font-bold text-slate-800">Problem</h4></div>
              <p className="text-[10px] text-slate-400 leading-relaxed">Many students struggle to find quality coding resources and hands-on projects in one place.</p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-blue-500"><Target size={16}/><h4 className="text-[11px] font-bold text-slate-800">Solution</h4></div>
              <p className="text-[10px] text-slate-400 leading-relaxed">Built an interactive platform with courses, projects, quizzes and progress tracking.</p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-blue-500"><Code size={16}/><h4 className="text-[11px] font-bold text-slate-800">Tech Used</h4></div>
              <div className="flex flex-wrap gap-2">
                <div className="w-6 h-6 rounded-md bg-slate-50 border border-slate-100 flex items-center justify-center"><ReactIcon/></div>
                <div className="w-6 h-6 rounded-md bg-slate-50 border border-slate-100 flex items-center justify-center"><JSIcon/></div>
                <div className="w-6 h-6 rounded-md bg-slate-50 border border-slate-100 flex items-center justify-center"><NodeIcon/></div>
                <div className="w-6 h-6 rounded-md bg-slate-50 border border-slate-100 flex items-center justify-center"><div className="w-3 h-3 bg-slate-400 rounded-[2px] flex items-center justify-center font-bold text-[5px] text-white">EX</div></div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-blue-500"><Layout size={16}/><h4 className="text-[11px] font-bold text-slate-800">Impact</h4></div>
              <ul className="text-[10px] text-slate-400 space-y-1">
                <li>• 50+ Active Students</li>
                <li>• 10+ Projects Published</li>
                <li>• 95% Positive Feedback</li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Projects Case Studies Section */}
      <motion.div 
        id="case-studies"
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.5 }} viewport={{ once: true }}
        className="w-[94%] max-w-5xl bg-white/85 backdrop-blur-2xl rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] relative z-10 p-8 overflow-hidden border border-white"
      >
        {/* Header */}
        <div className="text-center mb-12">
          <span className="bg-blue-50 text-blue-500 font-semibold text-[10px] uppercase tracking-widest px-3 py-1 rounded-full inline-block mb-4">Case Studies</span>
          <h2 className="text-3xl md:text-[38px] font-bold text-slate-800 mb-4 tracking-tight">
            Projects <span className="text-blue-500">Case Studies</span>
          </h2>
          <p className="text-slate-500 text-xs md:text-sm max-w-lg mx-auto font-light">
            Real problems. Thoughtful solutions. Impact that matters.
          </p>
        </div>

        {/* Case Study Cards */}
        <div className="space-y-12">
          {[
            {
              id: '01',
              title: 'Dashboard Pro',
              desc: 'A real-time analytics dashboard for businesses to monitor key metrics and performance.',
              img: '/dashboard.png',
              link: '#',
              problem: 'Businesses struggle to track real-time metrics in a single place. Existing tools were either complex or too expensive.',
              approach: 'Built a clean & intuitive UI. Integrated real-time data using REST APIs. Focused on performance & scalability.',
              challenges: 'Handling large real-time data updates. Creating reusable & scalable components. Ensuring cross-device compatibility.',
              outcome: '40% faster data insights. Improved decision-making for businesses. 95% positive feedback from early users.'
            },
            {
              id: '02',
              title: 'TechnoSkill AWS',
              desc: 'A modern, role-based attendance management system designed for coaching institutes to manage students and mentors efficiently.',
              img: technoskillAwsImg,
              link: 'https://techno-ams.vercel.app/',
              problem: 'Manual attendance tracking is error-prone and time-consuming. Institutes lacked a unified system for students, mentors, and admins.',
              approach: 'Developed a responsive web app with dedicated panels for Admins, Mentors, and Students. Implemented secure check-in/out workflows.',
              challenges: 'Handling complex role-based access control and ensuring real-time data consistency across different user dashboards.',
              outcome: 'Streamlined the entire attendance process, saving hours of manual work weekly and providing clear, real-time analytics.'
            }
          ].map((study) => (
            <div key={study.id} className="bg-slate-50/50 rounded-3xl border border-slate-100 p-6 md:p-7">
              <div className="flex flex-col lg:flex-row gap-6 mb-8">
                {/* Left: Image */}
                <div className="lg:w-1/2 aspect-video bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm relative group">
                  <img src={study.img} alt={study.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-4 left-4 w-2 h-2 rounded-full bg-red-400"></div>
                  <div className="absolute top-4 left-8 w-2 h-2 rounded-full bg-yellow-400"></div>
                  <div className="absolute top-4 left-12 w-2 h-2 rounded-full bg-green-400"></div>
                </div>
                
                {/* Right: Info */}
                <div className="lg:w-1/2 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-8 h-8 rounded-lg bg-blue-500 text-white flex items-center justify-center font-bold text-xs">{study.id}</span>
                    <h3 className="text-xl font-bold text-slate-800">{study.title}</h3>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed mb-6">{study.desc}</p>
                  
                  <div className="flex items-center gap-3">
                    <a href={study.link || '#'} target="_blank" rel="noopener noreferrer" className="bg-blue-500 text-white px-6 py-2 rounded-full text-xs font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-600 transition-colors flex items-center gap-2">
                      Live Demo <ExternalLink size={12} />
                    </a>
                    <button className="border border-slate-200 text-slate-600 px-6 py-2 rounded-full text-xs font-bold hover:bg-slate-100 transition-colors flex items-center gap-2">
                      <Github size={14} /> GitHub
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-slate-200/60">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-blue-500"><HelpCircle size={16}/><h4 className="text-[11px] font-bold text-slate-800">Problem</h4></div>
                  <p className="text-[10px] text-slate-400 leading-relaxed">{study.problem}</p>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-blue-500"><Lightbulb size={16}/><h4 className="text-[11px] font-bold text-slate-800">My Approach</h4></div>
                  <p className="text-[10px] text-slate-400 leading-relaxed">{study.approach}</p>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-blue-500"><AlertTriangle size={16}/><h4 className="text-[11px] font-bold text-slate-800">Challenges</h4></div>
                  <p className="text-[10px] text-slate-400 leading-relaxed">{study.challenges}</p>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-blue-500"><Trophy size={16}/><h4 className="text-[11px] font-bold text-slate-800">Final Outcome</h4></div>
                  <p className="text-[10px] text-slate-400 leading-relaxed">{study.outcome}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Services Section */}
      <motion.div 
        id="services"
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.5 }} viewport={{ once: true }}
        className="w-[94%] max-w-5xl bg-white/85 backdrop-blur-2xl rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] relative z-10 p-8 overflow-hidden border border-white"
      >
        {/* Header */}
        <div className="text-center mb-12">
          <span className="bg-blue-50 text-blue-500 font-semibold text-[10px] uppercase tracking-widest px-3 py-1 rounded-full inline-block mb-4">Services</span>
          <h2 className="text-3xl md:text-[38px] font-bold text-slate-800 mb-4 tracking-tight">
            Solutions I <span className="text-blue-500">Provide</span>
          </h2>
          <p className="text-slate-500 text-xs md:text-sm max-w-lg mx-auto font-light">
            High-quality services to help businesses grow, scale and succeed in the digital world.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {[
            {
              title: 'Frontend Dev',
              desc: 'Building responsive, fast, and interactive user interfaces using React and Tailwind.',
              icon: <Layout className="w-6 h-6" />,
              color: 'blue',
              points: ['Custom Websites', 'Responsive Design', 'Performance Optimized']
            },
            {
              title: 'Backend Dev',
              desc: 'Creating secure and scalable server-side logic and robust APIs using Node.js.',
              icon: <Server className="w-6 h-6" />,
              color: 'green',
              points: ['REST API Design', 'Server Security', 'Fast Execution']
            },
            {
              title: 'Fullstack Solutions',
              desc: 'End-to-end web application development from database to final deployment.',
              icon: <Code className="w-6 h-6" />,
              color: 'purple',
              points: ['MERN Stack', 'State Management', 'Cloud Deployment']
            },
            {
              title: 'Database Design',
              desc: 'Architecting efficient and scalable database structures for optimal performance.',
              icon: <Target className="w-6 h-6" />,
              color: 'amber',
              points: ['MongoDB Expert', 'Data Integrity', 'Query Optimization']
            }
          ].map((service, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-all group relative overflow-hidden">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center mb-6 group-hover:bg-blue-500 group-hover:text-white transition-colors duration-500">
                {service.icon}
              </div>
              <h3 className="text-sm font-bold text-slate-800 mb-3">{service.title}</h3>
              <p className="text-[10px] text-slate-400 leading-relaxed mb-6">{service.desc}</p>
              
              <ul className="space-y-2 mb-6">
                {service.points.map((p, i) => (
                  <li key={i} className="flex items-center gap-2 text-[9px] text-slate-500 font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500/20 flex items-center justify-center"><div className="w-0.5 h-0.5 rounded-full bg-blue-500"></div></div>
                    {p}
                  </li>
                ))}
              </ul>
              
              <button className="text-[10px] font-bold text-blue-500 flex items-center gap-1 group-hover:gap-2 transition-all">
                Learn More <ArrowRight size={12} />
              </button>
              
              {/* Bottom blue line */}
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-blue-500 group-hover:w-full transition-all duration-500"></div>
            </div>
          ))}
        </div>

        {/* Bottom Banner & Stats */}
        <div className="bg-slate-50/80 rounded-[2rem] border border-slate-100 p-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="flex-1 text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
                  <Rocket size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-800 leading-tight">
                  From Idea to Impact, <br />
                  <span className="text-blue-500">We Build & Grow</span> Together.
                </h3>
              </div>
              <p className="text-[10px] text-slate-400 max-w-sm">
                Whether you're a startup or an individual - I provide end-to-end digital solutions tailored to your goals.
              </p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
              {[
                { label: 'Happy Clients', value: '10+', icon: <User size={16}/> },
                { label: 'Projects Built', value: '15+', icon: <Briefcase size={16}/> },
                { label: 'MERN Stack', value: 'Expert', icon: <Code size={16}/> },
                { label: 'Support', value: '24/7', icon: <Mail size={16}/> }
              ].map((stat, i) => (
                <div key={i} className="text-center space-y-2">
                  <div className="w-8 h-8 rounded-lg bg-white border border-slate-100 flex items-center justify-center mx-auto text-blue-500 shadow-sm">
                    {stat.icon}
                  </div>
                  <div className="text-lg font-bold text-slate-800 tracking-tight">{stat.value}</div>
                  <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Testimonials Section */}
      <motion.div 
        id="testimonials"
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.5 }} viewport={{ once: true }}
        className="w-[94%] max-w-5xl bg-white/85 backdrop-blur-2xl rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] relative z-10 p-8 overflow-hidden border border-white"
      >
        {/* Header */}
        <div className="text-center mb-12">
          <span className="bg-blue-50 text-blue-500 font-semibold text-[10px] uppercase tracking-widest px-3 py-1 rounded-full inline-block mb-4">Testimonials</span>
          <h2 className="text-3xl md:text-[38px] font-bold text-slate-800 mb-4 tracking-tight">
            What <span className="text-blue-500">People Say</span>
          </h2>
          <p className="text-slate-500 text-xs md:text-sm max-w-lg mx-auto font-light">
            Real feedback from collaborators and mentors who've worked with me on various projects.
          </p>
        </div>

        {/* Testimonial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            {
              name: 'Aman Verma',
              role: 'Full Stack Mentor',
              img: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=150&h=150&auto=format&fit=crop',
              text: 'Pratima is an exceptional developer. She built our platform from scratch with amazing attention to detail. The performance and UX exceeded our expectations!',
              type: 'Verified Mentor'
            },
            {
              name: 'Priya Sharma',
              role: 'Frontend Lead',
              img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&h=150&auto=format&fit=crop',
              text: 'The way she implements React components is practical and industry-focused. Her dedication to clean code is highly recommended for any aspiring team!',
              type: 'Verified Collaborator'
            },
            {
              name: 'Rohit Kaushik',
              role: 'Project Manager',
              img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&h=150&auto=format&fit=crop',
              text: 'Delivered a beautiful, fast and scalable website for our internal tool. Communication was smooth and deadlines were met on time. Truly understands needs.',
              type: 'Verified Peer'
            }
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm relative group hover:border-blue-100 transition-all">
              <div className="text-blue-500 mb-4 flex justify-between items-start">
                <Quote size={24} className="opacity-20" />
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} size={10} fill="#3b82f6" className="text-blue-500" />)}
                </div>
              </div>
              
              <p className="text-[10px] text-slate-500 leading-relaxed mb-8 min-h-[60px]">
                "{item.text}"
              </p>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden border border-blue-100 shadow-sm">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="text-[11px] font-bold text-slate-800">{item.name}</h4>
                  <p className="text-[9px] text-slate-400 mb-1">{item.role}</p>
                  <div className="flex items-center gap-1 text-blue-500">
                    <div className="w-3 h-3 rounded-full bg-blue-500 flex items-center justify-center"><Check size={6} className="text-white" strokeWidth={4} /></div>
                    <span className="text-[8px] font-bold uppercase tracking-wider">{item.type}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Logo Carousel Section */}
        <div className="text-center pt-8 border-t border-slate-100">
          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-8">Trusted by Collaborators & Mentors Worldwide</p>
          
          <div className="flex items-center justify-between gap-4 max-w-3xl mx-auto">
            <button className="w-8 h-8 rounded-full border border-slate-100 flex items-center justify-center text-slate-400 hover:text-blue-500 hover:border-blue-100 transition-all">
              <ChevronLeft size={16} />
            </button>
            
            <div className="flex-1 flex items-center justify-around opacity-30 grayscale group">
              {[
                { name: 'Learnify', icon: <Globe size={14}/> },
                { name: 'BuildCraft', icon: <Cpu size={14}/> },
                { name: 'DevBoost', icon: <Zap size={14}/> },
                { name: 'CodeMentor', icon: <Terminal size={14}/> },
                { name: 'StartX', icon: <Shield size={14}/> }
              ].map((logo) => (
                <div key={logo.name} className="flex items-center gap-2 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer">
                  <div className="w-5 h-5 rounded bg-blue-500/10 flex items-center justify-center text-blue-500">
                    {logo.icon}
                  </div>
                  <span className="text-[10px] font-bold text-slate-700 tracking-tight">{logo.name}</span>
                </div>
              ))}
            </div>
            
            <button className="w-8 h-8 rounded-full border border-slate-100 flex items-center justify-center text-slate-400 hover:text-blue-500 hover:border-blue-100 transition-all">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Contact Section */}
      <motion.div 
        id="contact"
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.5 }} viewport={{ once: true }}
        className="w-[94%] max-w-5xl bg-[#f8fafc]/95 backdrop-blur-3xl rounded-[3rem] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.1)] relative z-10 p-8 md:p-10 mt-10 overflow-hidden border border-white"
      >
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-5 h-5 bg-blue-500 rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-500/30 -rotate-12">
              <Send size={10} />
            </div>
            <span className="bg-blue-50 text-blue-500 font-bold text-[8px] uppercase tracking-[0.2em] px-3 py-1 rounded-full border border-blue-100">Get In Touch</span>
          </div>
          <h2 className="text-2xl md:text-[40px] font-extrabold text-slate-800 mb-4 tracking-tight leading-[1.1]">
            Let's Build Something <br /> <span className="text-blue-500 relative">Amazing Together
              <div className="absolute -bottom-2 left-0 w-full h-1 bg-blue-500/10 rounded-full"></div>
            </span>
          </h2>
          <p className="text-slate-500 text-[10px] md:text-xs max-w-xs mx-auto font-light leading-relaxed">
            Have a project in mind or want to collaborate? <br /> I'd love to hear from you!
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          
          {/* Card 1: Let's Connect */}
          <div className="lg:col-span-1 bg-white rounded-[2.5rem] p-8 shadow-[0_15px_40px_-15px_rgba(0,0,0,0.05)] border border-slate-100 flex flex-col h-full min-h-[480px] group hover:shadow-[0_20px_50px_-20px_rgba(59,130,246,0.15)] transition-all duration-500">
            <h3 className="text-sm font-bold text-slate-800 mb-8 flex items-center gap-2">Let's Connect <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div></h3>
            <div className="space-y-7 flex-1">
              {[
                { label: 'Email', value: 'kanak25.choudhary@gmail.com', link: 'mailto:kanak25.choudhary@gmail.com', icon: <Mail size={16}/> },
                { label: 'WhatsApp', value: '+91 83192 39280', link: 'https://wa.me/918319239280', icon: <MessageSquare size={16}/> },
                { label: 'Location', value: 'Balaghat, MP, India', icon: <MapPin size={16}/> },
                { label: 'Response Time', value: 'Within 24 Hours', icon: <Clock size={16}/> }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-5 group/item">
                  <div className="w-10 h-10 shrink-0 rounded-2xl bg-blue-500 text-white flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover/item:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-2">{item.label}</h4>
                    {item.link ? (
                      <a href={item.link} target="_blank" rel="noopener noreferrer" className="text-[10px] md:text-[11px] font-bold text-slate-700 hover:text-blue-500 transition-colors break-all block">{item.value}</a>
                    ) : (
                      <p className="text-[10px] md:text-[11px] font-bold text-slate-700">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            <a 
              href="https://wa.me/918319239280" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="mt-auto w-full bg-white border-2 border-blue-50 text-blue-500 py-4 rounded-2xl text-[11px] font-bold flex items-center justify-center gap-3 shadow-sm hover:border-blue-500 hover:bg-blue-500 hover:text-white transition-all duration-300"
            >
              <div className="w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center group-hover:bg-white group-hover:text-blue-500"><Smartphone size={12}/></div>
              Chat on WhatsApp
            </a>
          </div>

          {/* Card 2: Send Me a Message */}
          <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-8 shadow-[0_15px_40px_-15px_rgba(0,0,0,0.05)] border border-slate-100 flex flex-col h-full min-h-[480px] hover:shadow-[0_20px_50px_-20px_rgba(59,130,246,0.15)] transition-all duration-500">
            <h3 className="text-sm font-bold text-slate-800 mb-8 flex items-center gap-2">Send Me a Message <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div></h3>
            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }}
                className="flex-1 flex flex-col items-center justify-center text-center p-6"
              >
                <div className="w-32 h-32 bg-blue-50 rounded-full flex items-center justify-center mb-6 relative">
                  <div className="absolute inset-0 bg-blue-500/10 rounded-full animate-ping"></div>
                  <Check size={48} className="text-blue-500 relative z-10" strokeWidth={3} />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">Message Sent Directly!</h3>
                <p className="text-xs text-slate-500 leading-relaxed max-w-[240px]">
                  Thank you for reaching out! I've received your message and will get back to you shortly.
                </p>
                <div className="mt-8 flex gap-2">
                   {[1,2,3].map(i => <div key={i} className="w-1.5 h-1.5 rounded-full bg-blue-500/20"></div>)}
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 flex-1 flex flex-col">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="relative">
                    <User size={14} className="absolute left-6 top-1/2 -translate-y-1/2 text-blue-500/40" />
                    <input required name="name" type="text" placeholder="Enter the Name" className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-14 pr-6 py-4 text-xs outline-none focus:border-blue-500 focus:bg-white transition-all shadow-sm" />
                  </div>
                  <div className="relative">
                    <Mail size={14} className="absolute left-6 top-1/2 -translate-y-1/2 text-blue-500/40" />
                    <input required name="email" type="email" placeholder="Enter the Email" className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-14 pr-6 py-4 text-xs outline-none focus:border-blue-500 focus:bg-white transition-all shadow-sm" />
                  </div>
                </div>
                <div className="relative">
                  <Target size={14} className="absolute left-6 top-1/2 -translate-y-1/2 text-blue-500/40" />
                  <input required name="subject" type="text" placeholder="Enter the Subject" className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-14 pr-6 py-4 text-xs outline-none focus:border-blue-500 focus:bg-white transition-all shadow-sm" />
                </div>
                <div className="relative flex-1">
                  <MessageSquare size={14} className="absolute left-6 top-6 text-blue-500/40" />
                  <textarea required name="message" rows="6" placeholder="Enter the Message" className="w-full h-full bg-slate-50 border border-slate-100 rounded-2xl pl-14 pr-6 py-5 text-xs outline-none focus:border-blue-500 focus:bg-white transition-all resize-none shadow-sm"></textarea>
                </div>
                <button type="submit" className="mt-6 w-full bg-blue-500 text-white py-5 rounded-2xl shadow-xl shadow-blue-500/30 hover:bg-blue-600 hover:-translate-y-1 transition-all duration-300">
                  <div className="flex flex-col items-center">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
                      <Send size={14} /> Send Message
                    </div>
                    <span className="text-[9px] opacity-70 mt-1 font-medium italic">I'll get back to you as soon as possible!</span>
                  </div>
                </button>
              </form>
            )}
          </div>
        </div>
      </motion.div>

      {/* Premium Dark Footer */}
      <footer className="w-full bg-[#030712] mt-20 pt-20 pb-10 relative overflow-hidden">
        {/* Subtle Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[300px] bg-blue-500/5 blur-[120px] rounded-full"></div>
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
            
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-600/20">
                  <Code size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white tracking-tight">Kanak Choudhary</h2>
                  <p className="text-blue-500 text-xs font-medium uppercase tracking-widest">Full Stack Developer</p>
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-8 max-w-sm">
                Building modern, scalable and impactful digital solutions that help businesses grow and succeed in the digital age.
              </p>
              
              {/* Social Links */}
              <div className="flex gap-4 mb-8">
                {[
                  { icon: <Github size={18} />, url: 'https://github.com/kanak-choudhary' },
                  { icon: <Linkedin size={18} />, url: 'https://www.linkedin.com/in/kanak-choudhary-dev' },
                  { icon: <Twitter size={18} />, url: '#' },
                  { icon: <Instagram size={18} />, url: '#' },
                  { icon: <Mail size={18} />, url: 'mailto:kanak25.choudhary@gmail.com' }
                ].map((social, i) => (
                  <a key={i} href={social.url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300">
                    {social.icon}
                  </a>
                ))}
              </div>
              
              <a href="https://wa.me/918319239280" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-transparent border border-blue-500/30 text-blue-400 text-sm font-bold hover:bg-blue-500 hover:text-white transition-all duration-300 group">
                <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                  <Smartphone size={12} />
                </div>
                Chat on WhatsApp
              </a>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-6">Quick Links</h4>
              <ul className="space-y-4">
                {['Home', 'About Me', 'Skills', 'Projects', 'Services', 'Blog', 'Contact'].map((link) => (
                  <li key={link}>
                    <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-slate-400 text-sm hover:text-blue-500 transition-colors flex items-center gap-2 group">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500/0 group-hover:bg-blue-500 transition-all"></span>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources/Services */}
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-6">Services</h4>
              <ul className="space-y-4">
                {['Web Development', 'App Development', 'UI/UX Design', 'Mentorship', 'SEO Optimization'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-slate-400 text-sm hover:text-blue-500 transition-colors flex items-center gap-2 group">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500/0 group-hover:bg-blue-500 transition-all"></span>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Let's Connect */}
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-6">Let's Connect</h4>
              <p className="text-slate-400 text-xs mb-6 leading-relaxed">
                Let's build something <span className="text-blue-500 italic">amazing together.</span>
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-slate-400">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-blue-500">
                    <Mail size={14} />
                  </div>
                  <span className="text-xs break-all">kanak25.choudhary@gmail.com</span>
                </li>
                <li className="flex items-center gap-3 text-slate-400">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-blue-500">
                    <Smartphone size={14} />
                  </div>
                  <span className="text-xs">+91 83192 39280</span>
                </li>
                <li className="flex items-center gap-3 text-slate-400">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-blue-500">
                    <MapPin size={14} />
                  </div>
                  <span className="text-xs">Balaghat, MP, India</span>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}
