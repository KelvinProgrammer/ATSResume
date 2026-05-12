import { motion } from "motion/react";
import { type ReactNode, useState } from "react";
import { EXPERIENCE, PROJECTS, TECH_STACK, EDUCATION, PROFILE_IMAGE } from "../constants";
import { ArrowRight, History, Mail, PersonStanding, Settings, Terminal, GraduationCap, Zap, BarChart, Bot, Monitor, Rocket, Search, MailCheck, Code, CheckCircle2, Clock, PieChart, Globe, MailPlus } from "lucide-react";

export const Sidebar = () => {
  return (
    <aside className="hidden lg:flex flex-col justify-between py-6 w-64 fixed left-[calc(50%-550px)] h-[calc(100vh-6rem)] border-r border-primary/5">
      <div className="flex flex-col gap-12">
        <div className="px-4">
          <h1 className="text-2xl font-bold text-primary">Kelvin Irungu</h1>
          <p className="text-on-surface-variant font-medium mt-1">Software Engineer & AI Systems Builder</p>
          <div className="mt-6 pt-6 border-t border-primary/5">
            <p className="text-sm font-mono italic text-on-surface-variant opacity-60">"Quiet Competence"</p>
          </div>
        </div>
        
        <nav className="flex flex-col gap-2">
          <SidebarLink icon={<PersonStanding size={18} />} label="Overview" active />
          <SidebarLink icon={<History size={18} />} label="Career" href="#experience" />
          <SidebarLink icon={<Terminal size={18} />} label="Technical" href="#stack" />
          <SidebarLink icon={<Mail size={18} />} label="Contact" href="#contact" />
        </nav>
        
        <div className="px-8 flex flex-col gap-1 opacity-100 transition-opacity duration-300">
          <a href="mailto:mwangikelvin3@gmail.com" className="text-[10px] font-mono hover:text-bronze transition-colors flex items-center gap-2">
            <Mail size={10} /> mwangikelvin3@gmail.com
          </a>
          <span className="text-[10px] font-mono flex items-center gap-2">
             <span className="w-2.5 h-2.5 flex items-center justify-center">📞</span> +254 0721630653
          </span>
        </div>
      </div>

      <div className="px-4 flex flex-col gap-4">
        <button className="w-full border border-primary py-3 text-sm font-mono uppercase tracking-wider hover:bg-primary hover:text-white transition-all duration-300">
          Download CV
        </button>
        <div className="flex items-center gap-3 text-on-surface-variant/60 text-sm font-mono pl-4 cursor-pointer hover:text-primary transition-colors">
          <Settings size={16} />
          <span>Settings</span>
        </div>
      </div>
    </aside>
  );
};

const SidebarLink = ({ icon, label, active = false, href = "#" }: { icon: ReactNode, label: string, active?: boolean, href?: string }) => (
  <a 
    href={href}
    className={`flex items-center gap-3 pl-4 py-2 transition-all duration-300 group ${
      active ? "text-primary border-l-2 border-bronze font-semibold bg-surface-container-low" : "text-on-surface-variant hover:text-primary hover:bg-surface-container"
    }`}
  >
    <span className={`${active ? "text-bronze" : "text-on-surface-variant group-hover:text-primary"}`}>
      {icon}
    </span>
    <span className="text-sm font-medium">{label}</span>
  </a>
);

export const TopNav = () => (
  <nav className="fixed top-0 w-full z-100 bg-surface/80 backdrop-blur-md border-b border-primary/5">
    <div className="flex justify-between items-center px-8 py-4 max-w-container-max mx-auto">
      <span className="font-mono text-sm tracking-widest font-bold text-primary">KELVIN_IRUNGU.DEV</span>
      <div className="hidden md:flex gap-8">
        {["Experience", "Projects", "Stack", "Education"].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors uppercase tracking-wider">
            {item}
          </a>
        ))}
      </div>
      <a href="#contact" className="bg-primary text-white px-6 py-2 text-xs font-mono font-bold tracking-widest hover:bg-bronze transition-all duration-300">
        CONTACT ME
      </a>
    </div>
  </nav>
);

export const Hero = () => (
  <section className="flex flex-col md:flex-row gap-12 items-center mb-section-gap">
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="w-full md:w-1/2"
    >
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-bronze mb-4 block font-bold">Based in Nairobi, Kenya</span>
      <h2 className="text-4xl lg:text-4xl font-extrabold text-primary mb-6 leading-tight tracking-tight text-balance">
        Automating Client Acquisition & Growth
      </h2>
      <p className="text-lg text-on-surface-variant max-w-xl leading-relaxed">
        I help businesses generate more paying clients, increase qualified inquiries, and improve lead conversion by increasing email campaign response rates from 0% to 5% through optimized email sequences, lead nurturing systems, portfolio integration, and conversion-focused web platforms. My SEO strategies consistently improve online visibility and achieve first-page Google rankings for targeted keywords, driving measurable business growth and customer acquisition.
      </p>
    </motion.div>
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="w-full md:w-1/2 aspect-square bg-surface-container-highest relative overflow-hidden rounded-full group shadow-lg"
    >
      <img 
        alt="Kelvin Irungu Portrait" 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
        src={PROFILE_IMAGE} 
      />
    </motion.div>
  </section>
);

export const ExperienceItems = () => (
  <section className="mb-section-gap" id="experience">
    <h3 className="text-3xl font-bold text-primary mb-12 flex items-center gap-4">
      Experience <span className="h-[1px] flex-1 bg-primary/10"></span>
    </h3>
    <div className="space-y-16 relative timeline-line pl-8">
      {EXPERIENCE.map((exp, idx) => (
        <motion.div 
          key={idx}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.1 }}
          className="relative group"
        >
          <div className={`absolute -left-[35px] top-1.5 w-3 h-3 rounded-full ring-4 ring-surface transition-colors duration-300 ${exp.current ? "bg-bronze ring-bronze/10" : "bg-primary/20"}`} />
          
          <div className="flex flex-col md:flex-row md:justify-between items-start mb-3">
            <div>
              <h4 className="text-xl font-bold text-primary">{exp.title}</h4>
              <p className={`font-semibold ${exp.current ? "text-bronze" : "text-on-surface-variant/80"}`}>{exp.company}</p>
            </div>
            <span className="font-mono text-sm text-on-surface-variant/60 bg-surface-container-low px-3 py-1 rounded mt-2 md:mt-0 font-bold">
              {exp.period}
            </span>
          </div>
          
          <ul className="space-y-4 mb-6">
            {exp.highlights.map((highlight, hIdx) => {
              const icons = [CheckCircle2, Zap, BarChart, Rocket, Clock, PieChart, Search, MailCheck, Globe, MailPlus];
              const IconComponent = icons[hIdx % icons.length];
              return (
                <li key={hIdx} className="flex gap-4 group/item">
                  <div className="mt-1 flex-shrink-0 text-bronze opacity-40 group-hover/item:opacity-100 transition-opacity">
                    <IconComponent size={18} />
                  </div>
                  <p className="text-on-surface-variant leading-relaxed max-w-2xl text-sm">
                    {highlight}
                  </p>
                </li>
              );
            })}
          </ul>
          
          <div className="flex flex-wrap gap-2">
            {exp.tags.map(tag => (
              <span key={tag} className="bg-surface-container-high text-on-surface-variant/80 px-3 py-1 rounded-full text-xs font-medium font-mono">
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

export const ProjectCards = () => (
  <section className="mb-section-gap" id="projects">
    <h3 className="text-3xl font-bold text-primary mb-12 flex items-center gap-4">
      Selected Projects <span className="h-[1px] flex-1 bg-primary/10"></span>
    </h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {PROJECTS.map((project, idx) => (
        <motion.div 
          key={idx}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.1 }}
          className="group bg-white p-6 rounded-lg shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer border border-primary/5"
        >
          <div className="aspect-video bg-surface-container mb-6 overflow-hidden rounded">
            <img 
              alt={project.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" 
              src={project.image} 
            />
          </div>
          <div className="flex justify-between items-center mb-3">
            <h5 className="text-2xl font-bold text-primary">{project.title}</h5>
            <ArrowRight size={24} className="text-primary group-hover:translate-x-2 transition-transform duration-300" />
          </div>
          <p className="text-on-surface-variant mb-6 leading-relaxed">
            {project.description}
          </p>
          <div className="flex gap-2">
            <span className="text-xs font-mono font-bold text-on-surface-variant/40 uppercase tracking-tighter">
              {project.meta}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

export const Education = () => (
  <section className="mb-section-gap" id="education">
    <h3 className="text-3xl font-bold text-primary mb-12 flex items-center gap-4">
      Education <span className="h-[1px] flex-1 bg-primary/10"></span>
    </h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {EDUCATION.map((edu, idx) => (
        <motion.div 
          key={idx}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.1 }}
          className="p-6 rounded-lg bg-surface-container-low border border-primary/5 flex items-start gap-4"
        >
          <div className="p-3 bg-white rounded-lg text-bronze shadow-sm">
            <GraduationCap size={24} />
          </div>
          <div>
            <h4 className="text-lg font-bold text-primary">{edu.degree}</h4>
            <p className="text-on-surface-variant font-medium">{edu.institution}</p>
            <span className="text-xs font-mono font-bold text-on-surface-variant/40 uppercase tracking-widest mt-2 block">
              {edu.period}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

export const TechStack = () => (
  <section className="mb-section-gap" id="stack">
    <h3 className="text-3xl font-bold text-primary mb-12 flex items-center gap-4">
      Core Stack <span className="h-[1px] flex-1 bg-primary/10"></span>
    </h3>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
      {TECH_STACK.map((group, idx) => (
        <motion.div 
          key={idx}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.1 }}
        >
          <h6 className="font-mono text-xs text-bronze uppercase mb-6 tracking-widest font-bold">
            {group.category}
          </h6>
          <ul className="space-y-4">
            {group.items.map(item => (
              <li key={item} className="flex items-center gap-4 group">
                <div className="w-1.5 h-1.5 rounded-full bg-bronze transition-transform duration-300 group-hover:scale-150" />
                <span className="text-on-surface-variant group-hover:text-primary transition-colors font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  </section>
);

export const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <section className="bg-primary p-8 md:p-12 rounded-xl text-white overflow-hidden relative" id="contact">
      <div className="max-w-2xl relative z-10">
        <h3 className="text-4xl font-bold mb-4 tracking-tight">Let's build something substantial.</h3>
        <p className="text-white/60 mb-10 text-lg">I am currently open to consulting for high-growth teams or speaking at technical conferences.</p>
        
        <form className="space-y-8" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="group border-b border-white/10 pb-2 focus-within:border-white transition-colors duration-300">
              <label className="font-mono text-[10px] uppercase tracking-widest text-white/40 block mb-1">Full Name</label>
              <input 
                required
                className="bg-transparent border-none p-0 w-full focus:ring-0 placeholder:text-white/10 text-white font-medium" 
                placeholder="John Doe" 
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="group border-b border-white/10 pb-2 focus-within:border-white transition-colors duration-300">
              <label className="font-mono text-[10px] uppercase tracking-widest text-white/40 block mb-1">Email Address</label>
              <input 
                required
                className="bg-transparent border-none p-0 w-full focus:ring-0 placeholder:text-white/10 text-white font-medium" 
                placeholder="john@company.com" 
                type="email" 
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>
          <div className="group border-b border-white/10 pb-4 focus-within:border-white transition-colors duration-300">
            <label className="font-mono text-[10px] uppercase tracking-widest text-white/40 block mb-1">Project Message</label>
            <textarea 
              required
              className="bg-transparent border-none p-0 w-full focus:ring-0 placeholder:text-white/10 text-white font-medium resize-none" 
              placeholder="Tell me about your architectural challenge..." 
              rows={3}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            />
          </div>
          <div className="flex items-center gap-6">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={status === "loading"}
              className="bg-white text-primary px-10 py-4 text-sm font-mono font-bold tracking-widest hover:bg-bronze hover:text-white transition-all duration-300 disabled:opacity-50"
            >
              {status === "loading" ? "SENDING..." : "SEND INQUIRY"}
            </motion.button>
            
            {status === "success" && <span className="text-green-400 font-mono text-xs font-bold uppercase tracking-widest">Message Sent!</span>}
            {status === "error" && <span className="text-red-400 font-mono text-xs font-bold uppercase tracking-widest">Error. Try again.</span>}
          </div>
        </form>
      </div>
      
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
         <Terminal size={400} className="rotate-12 translate-x-1/2 -translate-y-1/2" />
      </div>
    </section>
  );
};

export const Footer = () => (
  <footer className="w-full py-12 mt-section-gap border-t border-primary/5">
    <div className="max-w-container-max mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6">
      <span className="font-mono text-sm tracking-tighter text-primary font-bold">KELVIN_IRUNGU.DEV</span>
      <span className="text-sm text-on-surface-variant/60 font-medium">© 2026 Kelvin Irungu. Built with precision.</span>
      <div className="flex gap-8">
        {["LinkedIn", "GitHub", "Twitter", "Email"].map(platform => (
          <a key={platform} href="#" className="text-on-surface-variant/60 hover:text-primary transition-colors text-xs font-mono font-bold uppercase tracking-widest">
            {platform}
          </a>
        ))}
      </div>
    </div>
  </footer>
);
