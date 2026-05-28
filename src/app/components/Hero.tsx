import { motion } from "motion/react";
import { Github, Linkedin, Mail, Phone, MapPin, ArrowDown } from "lucide-react";

const bgImage =
  "https://images.unsplash.com/photo-1761599821310-da0d6356b4f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRhcmslMjB0ZWNoJTIwYmFja2dyb3VuZCUyMGNvZGV8ZW58MXx8fHwxNzc4MjIxOTA0fDA&ixlib=rb-4.1.0&q=80&w=1080";

export function Hero() {
  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a14]/80 via-[#0a0a14]/70 to-[#0a0a14]" />

      {/* Animated orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-violet-600/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <span
            className="inline-block px-4 py-1.5 mb-6 text-sm text-violet-300 border border-violet-500/40 rounded-full bg-violet-500/10"
            style={{ fontFamily: "'Fira Code', monospace" }}
          >
            👋 Hello, I'm
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="text-5xl md:text-7xl font-black text-white tracking-tight mb-4"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Hrishikesh
          <br />
          <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
            Shankhapal
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-xl md:text-2xl text-gray-300 mb-4 font-medium"
        >
          Senior Software Engineer & Team Lead
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="text-gray-400 max-w-2xl mx-auto mb-8 leading-relaxed"
        >
          5+ years building scalable full-stack applications with React, Next.js, Node.js & TypeScript.
          Passionate about clean code, TDD, and leveraging AI to ship faster.
        </motion.p>

        {/* Contact Info Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-10 text-sm text-gray-400"
        >
          <div className="flex items-center gap-1.5">
            <MapPin size={14} className="text-violet-400" />
            <span>Pune, India</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Phone size={14} className="text-violet-400" />
            <span>+91-8007109264</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Mail size={14} className="text-violet-400" />
            <span>shankhpalh@gmail.com</span>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          <a
            href="mailto:shankhpalh@gmail.com"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-violet-500/30 hover:-translate-y-0.5"
          >
            <Mail size={16} />
            Get In Touch
          </a>
          <a
            href="https://github.com/shankhpal"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 hover:border-white/40 text-white font-semibold transition-all duration-200 hover:bg-white/5 hover:-translate-y-0.5"
          >
            <Github size={16} />
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/hrishikesh-shankhapal"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 hover:border-white/40 text-white font-semibold transition-all duration-200 hover:bg-white/5 hover:-translate-y-0.5"
          >
            <Linkedin size={16} />
            LinkedIn
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.button
          onClick={scrollToAbout}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex flex-col items-center gap-2 text-gray-500 hover:text-gray-300 transition-colors mx-auto"
        >
          <span className="text-xs tracking-widest uppercase">Scroll Down</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <ArrowDown size={16} />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
}
