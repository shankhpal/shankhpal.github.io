import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";

const skillCategories = [
  {
    category: "Frontend",
    color: "from-violet-500 to-purple-600",
    dotColor: "bg-violet-400",
    skills: ["React.js", "Next.js", "Angular 10", "Redux", "Context API", "HTML5", "CSS3", "SCSS", "Bootstrap 5", "Material UI"],
  },
  {
    category: "Backend",
    color: "from-blue-500 to-cyan-600",
    dotColor: "bg-blue-400",
    skills: ["Node.js", "NestJS", "Express.js", "REST APIs", "Microservices"],
  },
  {
    category: "Databases",
    color: "from-emerald-500 to-teal-600",
    dotColor: "bg-emerald-400",
    skills: ["MongoDB", "PostgreSQL", "DynamoDB"],
  },
  {
    category: "Cloud & DevOps",
    color: "from-amber-500 to-orange-600",
    dotColor: "bg-amber-400",
    skills: ["AWS Lambda", "AWS S3", "GitHub", "GitLab", "Bitbucket"],
  },
  {
    category: "Languages",
    color: "from-pink-500 to-rose-600",
    dotColor: "bg-pink-400",
    skills: ["TypeScript", "JavaScript"],
  },
  {
    category: "Testing",
    color: "from-indigo-500 to-violet-600",
    dotColor: "bg-indigo-400",
    skills: ["Jest", "RTL", "Mocha", "Jasmine"],
  },
  {
    category: "Practices",
    color: "from-teal-500 to-green-600",
    dotColor: "bg-teal-400",
    skills: ["Agile", "TDD", "Clean Code", "DRY", "Scrum", "Sprint Planning"],
  },
  {
    category: "AI Tools",
    color: "from-fuchsia-500 to-pink-600",
    dotColor: "bg-fuchsia-400",
    skills: ["GitHub Copilot", "Claude AI", "OpenCode AI", "Gemini"],
  },
];

const coreSkillLevels = [
  { name: "React.js / Next.js", level: 95, color: "from-violet-500 to-purple-400" },
  { name: "TypeScript / JavaScript", level: 92, color: "from-blue-500 to-cyan-400" },
  { name: "Node.js / NestJS", level: 88, color: "from-emerald-500 to-teal-400" },
  { name: "MongoDB / PostgreSQL", level: 82, color: "from-amber-500 to-yellow-400" },
  { name: "AWS (Lambda, S3)", level: 78, color: "from-orange-500 to-red-400" },
  { name: "Unit Testing (Jest/RTL)", level: 90, color: "from-indigo-500 to-violet-400" },
];

function SkillBar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="mb-5">
      <div className="flex justify-between items-center mb-2">
        <span className="text-gray-300 text-sm font-medium">{name}</span>
        <span className="text-gray-500 text-xs">{level}%</span>
      </div>
      <div className="h-2 bg-white/8 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay, ease: "easeOut" }}
          className={`h-full rounded-full bg-gradient-to-r ${color}`}
        />
      </div>
    </div>
  );
}

export function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 bg-[#0d0d1c]" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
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
            // skills & expertise
          </span>
          <h2 className="text-4xl font-bold text-white mt-3">Technical Arsenal</h2>
          <div className="mt-4 w-16 h-1 bg-gradient-to-r from-violet-500 to-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Skill Bars */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-white font-semibold mb-6 text-lg">Core Proficiency</h3>
            {coreSkillLevels.map((skill, i) => (
              <SkillBar key={skill.name} {...skill} delay={0.3 + i * 0.1} />
            ))}
          </motion.div>

          {/* Skill Tags */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-white font-semibold mb-6 text-lg">Full Stack</h3>
            <div className="space-y-5">
              {skillCategories.map((cat, i) => (
                <motion.div
                  key={cat.category}
                  initial={{ opacity: 0, y: 15 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-2 h-2 rounded-full ${cat.dotColor}`} />
                    <span className="text-gray-400 text-xs font-medium tracking-wide uppercase">
                      {cat.category}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 text-xs rounded-lg bg-white/6 border border-white/10 text-gray-300 hover:bg-white/12 hover:text-white hover:border-white/20 transition-all duration-200 cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
