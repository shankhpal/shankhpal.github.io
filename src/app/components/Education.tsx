import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { GraduationCap, Award, Globe } from "lucide-react";

export function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-24 bg-[#0d0d1c]" ref={ref}>
      <div className="max-w-5xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span
            className="text-sm text-violet-400 tracking-widest uppercase font-medium"
            style={{ fontFamily: "'Fira Code', monospace" }}
          >
            // education & more
          </span>
          <h2 className="text-4xl font-bold text-white mt-3">Background</h2>
          <div className="mt-4 w-16 h-1 bg-gradient-to-r from-violet-500 to-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-1"
          >
            <div className="p-6 rounded-2xl bg-white/4 border border-white/8 h-full hover:border-violet-500/30 hover:bg-white/6 transition-all duration-300">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center mb-5">
                <GraduationCap size={22} className="text-white" />
              </div>
              <h3 className="text-white font-bold text-lg mb-1">Education</h3>
              <div className="w-8 h-0.5 bg-violet-500 mb-4" />
              <div>
                <p className="text-white font-semibold text-sm mb-1">Bachelor of Engineering</p>
                <p className="text-violet-400 text-sm mb-1">Computer Engineering</p>
                <p className="text-gray-300 text-sm font-medium mb-1">Amrutvahini College of Engineering</p>
                <p className="text-gray-500 text-xs mb-3">2016 – 2020</p>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-500/30">
                  <span className="text-violet-300 text-xs font-semibold">CGPA: 7.35 / 10</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Languages */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="p-6 rounded-2xl bg-white/4 border border-white/8 h-full hover:border-blue-500/30 hover:bg-white/6 transition-all duration-300">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center mb-5">
                <Globe size={22} className="text-white" />
              </div>
              <h3 className="text-white font-bold text-lg mb-1">Languages</h3>
              <div className="w-8 h-0.5 bg-blue-500 mb-4" />
              <div className="space-y-3">
                {[
                  { lang: "English", level: "Professional", pct: 90 },
                  { lang: "Hindi", level: "Native", pct: 100 },
                  { lang: "Marathi", level: "Native", pct: 100 },
                ].map((l) => (
                  <div key={l.lang}>
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-300 text-sm">{l.lang}</span>
                      <span className="text-gray-500 text-xs">{l.level}</span>
                    </div>
                    <div className="h-1.5 bg-white/8 rounded-full">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                        style={{ width: `${l.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-white/8">
                <h4 className="text-white font-semibold text-sm mb-3">Interests</h4>
                <div className="flex flex-wrap gap-2">
                  {["⚽ Sports", "🏔️ Trekking"].map((interest) => (
                    <span
                      key={interest}
                      className="px-3 py-1.5 text-xs rounded-xl bg-white/6 border border-white/10 text-gray-300"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* AI Tools */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="p-6 rounded-2xl bg-white/4 border border-white/8 h-full hover:border-fuchsia-500/30 hover:bg-white/6 transition-all duration-300">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-fuchsia-500 to-pink-600 flex items-center justify-center mb-5">
                <Award size={22} className="text-white" />
              </div>
              <h3 className="text-white font-bold text-lg mb-1">AI-Augmented Dev</h3>
              <div className="w-8 h-0.5 bg-fuchsia-500 mb-4" />
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Actively leverages cutting-edge AI tools to accelerate development velocity and improve code quality.
              </p>
              <div className="space-y-2">
                {[
                  { name: "GitHub Copilot", desc: "Code completion & generation" },
                  { name: "Claude AI", desc: "Architecture & complex reasoning" },
                  { name: "OpenCode AI", desc: "Open-source AI assistance" },
                  { name: "Gemini", desc: "Research & documentation" },
                ].map((tool) => (
                  <div key={tool.name} className="flex items-start gap-2 p-2.5 rounded-xl bg-white/4 border border-white/6">
                    <div className="w-1.5 h-1.5 rounded-full bg-fuchsia-400 mt-1.5 flex-shrink-0" />
                    <div>
                      <p className="text-white text-xs font-semibold">{tool.name}</p>
                      <p className="text-gray-500 text-xs">{tool.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
