import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink } from "lucide-react";

const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: "shankhpalh@gmail.com",
    href: "mailto:shankhpalh@gmail.com",
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91-8007109264",
    href: "tel:+918007109264",
    color: "from-blue-500 to-cyan-600",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Pune, India",
    href: "https://maps.google.com/?q=Pune,India",
    color: "from-emerald-500 to-teal-600",
  },
];

const socialLinks = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/shankhpal",
    username: "github.com/shankhpal",
    color: "hover:border-white/30",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com/in/hrishikesh-shankhapal",
    username: "hrishikesh-shankhapal",
    color: "hover:border-blue-500/50",
  },
];

export function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-24 bg-[#0d0d1c]" ref={ref}>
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
            // get in touch
          </span>
          <h2 className="text-4xl font-bold text-white mt-3">Contact Me</h2>
          <div className="mt-4 w-16 h-1 bg-gradient-to-r from-violet-500 to-blue-500 mx-auto rounded-full" />
          <p className="text-gray-400 max-w-xl mx-auto mt-6">
            I'm open to new opportunities, collaborations, and interesting conversations. Feel free to reach out!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            <h3 className="text-white font-semibold text-lg mb-6">Get In Touch</h3>
            {contactItems.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.label === "Location" ? "_blank" : undefined}
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/4 border border-white/8 hover:border-white/15 hover:bg-white/6 transition-all duration-300 group"
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0`}>
                  <item.icon size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-gray-500 text-xs">{item.label}</p>
                  <p className="text-white text-sm font-medium">{item.value}</p>
                </div>
                <ExternalLink size={14} className="text-gray-600 group-hover:text-gray-400 ml-auto transition-colors" />
              </motion.a>
            ))}

            {/* Social Links */}
            <div className="pt-2 space-y-3">
              {socialLinks.map((social, i) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                  className={`flex items-center gap-4 p-4 rounded-2xl bg-white/4 border border-white/8 ${social.color} hover:bg-white/6 transition-all duration-300 group`}
                >
                  <div className="w-10 h-10 rounded-xl bg-white/8 flex items-center justify-center flex-shrink-0">
                    <social.icon size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">{social.label}</p>
                    <p className="text-white text-sm font-medium">{social.username}</p>
                  </div>
                  <ExternalLink size={14} className="text-gray-600 group-hover:text-gray-400 ml-auto transition-colors" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* CTA Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="p-8 rounded-2xl bg-gradient-to-br from-violet-600/20 to-blue-600/10 border border-violet-500/20 h-full flex flex-col justify-between">
              <div>
                <h3 className="text-white font-bold text-2xl mb-3">Let's build something great together</h3>
                <p className="text-gray-400 leading-relaxed mb-6">
                  Whether you have a project in mind, want to discuss a role, or just want to connect — I'd love to hear from you.
                </p>
                <div className="space-y-3 mb-8">
                  {[
                    "✅ Open to Senior / Lead roles",
                    "✅ Full-stack React + Node.js projects",
                    "✅ Architecture & technical consulting",
                    "✅ AI-augmented development workflows",
                  ].map((point) => (
                    <p key={point} className="text-gray-300 text-sm">{point}</p>
                  ))}
                </div>
              </div>
              <a
                href="mailto:shankhpalh@gmail.com"
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-violet-500/25"
              >
                <Mail size={16} />
                Send Me an Email
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
