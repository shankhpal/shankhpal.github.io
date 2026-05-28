import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Briefcase, ChevronRight } from "lucide-react";

const experiences = [
  {
    company: "Rahi Platform Technologies",
    role: "Senior Software Engineer",
    period: "Dec 2024 – Present",
    type: "Current",
    color: "from-violet-500 to-purple-600",
    dotColor: "bg-violet-500",
    highlights: [
      "Led an 8-developer engineering team to build a full-stack product from scratch using React.js, Next.js, TypeScript, Node.js, NestJS, MongoDB, and PostgreSQL.",
      "Architected a schema-driven UI configurator and web renderer for the banking domain — outperforming existing alternatives in performance and extensibility.",
      "Designed scalable NestJS-based REST APIs enabling modular microservices architecture.",
      "Implemented secure authentication with JWT, refresh token rotation, and 2FA.",
      "Drove Agile execution via sprint planning, backlog refinement, and retrospectives.",
      "Leveraged GitHub Copilot and Claude AI to reduce implementation time by 70–80%.",
      "Wrote unit test cases for ReactJS and NextJS using Jest and RTL.",
    ],
    stack: ["React.js", "Next.js", "TypeScript", "NestJS", "Node.js", "MongoDB", "PostgreSQL", "JWT", "Jest", "RTL"],
  },
  {
    company: "Rocket Software",
    role: "Software Engineer II",
    period: "July 2022 – Dec 2024",
    type: "2.5 yrs",
    color: "from-blue-500 to-cyan-600",
    dotColor: "bg-blue-500",
    highlights: [
      "Built scalable full-stack features using MERN stack for an eCommerce EDI platform.",
      "Spearheaded MaterialUI v4 to v5 migration, reducing UI defects and improving performance.",
      "Engineered backend REST APIs into microservices and AWS Lambda functions.",
      "Built a reusable CSV export service, reducing manual data handling effort by 80%.",
      "Earned Spot Award — increased unit test coverage from 65% to 98% across all microservices.",
      "Developed Lambda functions for CRUD operations on S3 buckets.",
      "Implemented MongoDB schemas, triggers, and optimized queries.",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "AWS Lambda", "AWS S3", "Material UI", "Mocha", "Jasmine"],
  },
  {
    company: "Cognizant Technology Solutions",
    role: "Programmer Analyst",
    period: "Feb 2021 – July 2022",
    type: "1.5 yrs",
    color: "from-emerald-500 to-teal-600",
    dotColor: "bg-emerald-500",
    highlights: [
      "Worked as a full-stack developer using ReactJs, NodeJs, and AWS.",
      "Expert in React.js and Angular 10 as frontend technologies.",
      "Contributed to REST API design and implementation using NestJS and ExpressJS.",
      "Used databases like MongoDB and DynamoDB.",
      "Collaborated with cross-functional teams to design and implement new features.",
      "Refactored APIs resulting in measurable performance improvements.",
    ],
    stack: ["React.js", "Angular 10", "Node.js", "NestJS", "ExpressJS", "MongoDB", "DynamoDB", "AWS"],
  },
];

export function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 bg-[#0a0a14]" ref={ref}>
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
            // work experience
          </span>
          <h2 className="text-4xl font-bold text-white mt-3">Career Journey</h2>
          <div className="mt-4 w-16 h-1 bg-gradient-to-r from-violet-500 to-blue-500 mx-auto rounded-full" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/50 via-blue-500/30 to-transparent" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
                className="relative pl-16 md:pl-20"
              >
                {/* Timeline dot */}
                <div className={`absolute left-3.5 md:left-5 top-5 w-5 h-5 rounded-full ${exp.dotColor} border-2 border-[#0a0a14] shadow-lg`} />

                {/* Card */}
                <div className="rounded-2xl bg-white/4 border border-white/8 hover:border-white/15 hover:bg-white/6 transition-all duration-300 p-6 md:p-8 group">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                    <div className="flex items-start gap-4">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${exp.color} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                        <Briefcase size={18} className="text-white" />
                      </div>
                      <div>
                        <h3 className="text-white font-bold text-lg leading-tight">{exp.role}</h3>
                        <p className={`bg-gradient-to-r ${exp.color} bg-clip-text text-transparent font-semibold`}>
                          {exp.company}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {exp.type === "Current" && (
                        <span className="px-2 py-0.5 text-xs rounded-full bg-green-500/20 text-green-400 border border-green-500/30">
                          Current
                        </span>
                      )}
                      <span className="text-gray-400 text-sm whitespace-nowrap">{exp.period}</span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-2 mb-5">
                    {exp.highlights.map((h, j) => (
                      <li key={j} className="flex items-start gap-2 text-gray-400 text-sm leading-relaxed">
                        <ChevronRight size={14} className="text-violet-400 flex-shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Stack Tags */}
                  <div className="flex flex-wrap gap-2">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs rounded-lg bg-white/6 border border-white/10 text-gray-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
