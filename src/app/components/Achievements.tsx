import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Trophy, Star, Sparkles } from "lucide-react";

const achievements = [
  {
    icon: Trophy,
    title: "Spot Award",
    subtitle: "Rocket Software",
    color: "from-amber-500 to-yellow-500",
    bgColor: "bg-amber-500/10 border-amber-500/20",
    iconBg: "from-amber-500 to-yellow-600",
    year: "2022–2024",
    description:
      "Certificate of Appreciation for implementing and testing Material UI upgrade to EDX6 FE UX standards, increasing unit test coverage across FE microservices from 60% to over 95%.",
  },
  {
    icon: Star,
    title: "Hero of the Month",
    subtitle: "May 2025",
    color: "from-violet-500 to-purple-500",
    bgColor: "bg-violet-500/10 border-violet-500/20",
    iconBg: "from-violet-500 to-purple-600",
    year: "May 2025",
    description:
      "Certificate of Achievement for consistently delivering excellence, driving impactful solutions, and going the extra mile to make a difference.",
  },
  {
    icon: Sparkles,
    title: "The Synergy Champion",
    subtitle: "October 2025",
    color: "from-emerald-500 to-teal-500",
    bgColor: "bg-emerald-500/10 border-emerald-500/20",
    iconBg: "from-emerald-500 to-teal-600",
    year: "Oct 2025",
    description:
      "Recognized for exceptional creativity, innovative thinking, and a unique approach to learning — setting a benchmark as a true trailblazer within the organization.",
  },
];

const impactStats = [
  { value: "70–80%", label: "Faster delivery with AI tools", color: "text-violet-400" },
  { value: "80%", label: "Reduced manual data handling (CSV export)", color: "text-blue-400" },
  { value: "65→98%", label: "Unit test coverage improvement", color: "text-emerald-400" },
  { value: "8", label: "Engineers led simultaneously", color: "text-amber-400" },
];

export function Achievements() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="achievements" className="py-24 bg-[#0a0a14]" ref={ref}>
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
            // awards & impact
          </span>
          <h2 className="text-4xl font-bold text-white mt-3">Achievements</h2>
          <div className="mt-4 w-16 h-1 bg-gradient-to-r from-violet-500 to-blue-500 mx-auto rounded-full" />
        </motion.div>

        {/* Award Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {achievements.map((ach, i) => (
            <motion.div
              key={ach.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.12 }}
              className={`p-6 rounded-2xl border ${ach.bgColor} hover:scale-105 transition-all duration-300 group`}
            >
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${ach.iconBg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                <ach.icon size={22} className="text-white" />
              </div>
              <div className="flex items-center justify-between mb-2">
                <h3 className={`font-bold text-transparent bg-clip-text bg-gradient-to-r ${ach.color}`}>
                  {ach.title}
                </h3>
              </div>
              <p className="text-gray-400 text-xs mb-1">{ach.subtitle}</p>
              <div className="w-6 h-0.5 bg-gradient-to-r from-white/30 to-transparent mb-3" />
              <p className="text-gray-400 text-sm leading-relaxed">{ach.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Impact Numbers */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="rounded-2xl bg-gradient-to-br from-white/4 to-white/2 border border-white/8 p-8"
        >
          <h3 className="text-white font-bold text-lg text-center mb-8">Measurable Impact</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {impactStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.6 + i * 0.1 }}
                className="text-center"
              >
                <div className={`text-3xl font-black ${stat.color} mb-2`}>{stat.value}</div>
                <div className="text-gray-500 text-xs leading-relaxed">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
