import { Github, Linkedin, Mail, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-10 bg-[#070710] border-t border-white/5">
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div
          className="text-white font-bold text-lg"
          style={{ fontFamily: "'Fira Code', monospace" }}
        >
          <span className="text-violet-400">&lt;</span>HS
          <span className="text-violet-400">/&gt;</span>
        </div>

        <p className="text-gray-600 text-sm flex items-center gap-1.5">
          Built with <Heart size={12} className="text-violet-400" fill="currentColor" /> by Hrishikesh Shankhapal · {new Date().getFullYear()}
        </p>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/shankhpal"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-white transition-colors"
          >
            <Github size={18} />
          </a>
          <a
            href="https://linkedin.com/in/hrishikesh-shankhapal"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-blue-400 transition-colors"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="mailto:shankhpalh@gmail.com"
            className="text-gray-500 hover:text-violet-400 transition-colors"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
