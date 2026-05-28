import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Code2, Users, Zap, Brain } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code Advocate",
    desc: "Strong believer in TDD, DRY principles, and maintainable architecture.",
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: Users,
    title: "Team Leader",
    desc: "Led 8-developer teams, driving Agile sprints & mentoring engineers.",
    color: "from-blue-500 to-cyan-600",
  },
  {
    icon: Zap,
    title: "Performance Focused",
    desc: "Delivered solutions that reduce implementation time by 70–80% using AI tools.",
    color: "from-amber-500 to-orange-600",
  },
  {
    icon: Brain,
    title: "AI-Augmented Dev",
    desc: "Leverages GitHub Copilot, Claude AI & OpenCode AI to accelerate delivery.",
    color: "from-emerald-500 to-teal-600",
  },
];

export function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 bg-[#0a0a14]" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Label */}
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
            // about me
          </span>
          <h2 className="text-4xl font-bold text-white mt-3">
            Who I Am
          </h2>
          <div className="mt-4 w-16 h-1 bg-gradient-to-r from-violet-500 to-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-gray-300 leading-relaxed mb-5">
              I'm a <span className="text-violet-400 font-semibold">Senior Software Engineer & Team Lead</span> with{" "}
              <span className="text-white font-semibold">5+ years</span> of experience building scalable, production-grade web applications.
              I specialize in the modern JavaScript/TypeScript ecosystem — from crafting pixel-perfect React frontends to designing robust Node.js microservices.
            </p>
            <p className="text-gray-300 leading-relaxed mb-5">
              Currently at <span className="text-white font-semibold">Rahi Platform Technologies</span>, I lead a team of 8 engineers,
              architecting a schema-driven UI configurator for the banking domain — a solution that outperforms existing alternatives in both
              performance and extensibility.
            </p>
            <p className="text-gray-300 leading-relaxed">
              I'm a strong advocate of <span className="text-violet-400 font-semibold">clean code, TDD, and Agile methodologies</span>,
              and I actively integrate AI-assisted development tools to accelerate delivery and improve code quality across my teams.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-8">
              {[
                { value: "5+", label: "Years Experience" },
                { value: "3", label: "Companies" },
                { value: "8x", label: "Team Size Led" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl font-black text-violet-400">{stat.value}</div>
                  <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Highlights Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                className="p-5 rounded-2xl bg-white/5 border border-white/8 hover:border-white/15 hover:bg-white/8 transition-all duration-300 group"
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                  <item.icon size={18} className="text-white" />
                </div>
                <h3 className="text-white text-sm font-semibold mb-1">{item.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
