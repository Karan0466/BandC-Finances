import React, { useEffect } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Github, Twitter, Linkedin, Mail, Download, ExternalLink } from "lucide-react";

import project1 from "@assets/project-1.png";
import project2 from "@assets/project-2.png";
import project3 from "@assets/project-3.png";
import project4 from "@assets/project-4.png";

const queryClient = new QueryClient();

// --- Components ---

const Grain = () => <div className="grain-overlay" />;

const Cursor = () => {
  const [position, setPosition] = React.useState({ x: 0, y: 0 });
  const [hidden, setHidden] = React.useState(true);

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setHidden(false);
    };
    const handleMouseLeave = () => setHidden(true);
    
    window.addEventListener("mousemove", updatePosition);
    window.addEventListener("mouseleave", handleMouseLeave);
    
    return () => {
      window.removeEventListener("mousemove", updatePosition);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 rounded-full border border-primary pointer-events-none z-[100] mix-blend-difference hidden md:block"
      animate={{
        x: position.x - 16,
        y: position.y - 16,
        opacity: hidden ? 0 : 1,
        scale: hidden ? 0.5 : 1,
      }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.5 }}
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-primary rounded-full" />
    </motion.div>
  );
};

// --- Sections ---

const Hero = () => {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden px-6 pt-20">
      {/* Abstract background element */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-30 pointer-events-none">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] rounded-full blur-[120px] bg-primary/20 mix-blend-screen"
        />
      </div>

      <div className="z-10 w-full max-w-7xl mx-auto flex flex-col items-start">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="font-mono text-primary uppercase tracking-widest text-sm mb-6 block">
            J. Doe — Digital Architect
          </span>
        </motion.div>

        <motion.h1 
          className="text-6xl md:text-8xl lg:text-9xl font-bold uppercase tracking-tighter leading-[0.9] mb-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          Building <br/>
          <span className="text-primary italic font-serif normal-case tracking-normal pr-4">experiences</span> <br/>
          that last.
        </motion.h1>

        <motion.p 
          className="text-xl md:text-2xl text-muted-foreground max-w-2xl font-light leading-relaxed mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          I engineer digital spaces that refuse to be ignored. Bridging the gap between relentless aesthetics and bulletproof engineering.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <a href="#work" className="group flex items-center gap-4 text-sm font-mono uppercase tracking-widest text-foreground hover:text-primary transition-colors">
            <span className="w-12 h-[1px] bg-foreground group-hover:bg-primary transition-colors duration-300" />
            Explore the archive
          </a>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-10 right-10 hidden md:block text-muted-foreground font-mono text-xs uppercase tracking-widest"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="rotate-90 origin-right inline-block">Scroll Down</span>
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-32 px-6 bg-background relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-4">
            <h2 className="text-sm font-mono text-muted-foreground uppercase tracking-widest sticky top-32">
              (01) The Story
            </h2>
          </div>
          
          <div className="md:col-span-8">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 0.8 }}
              className="prose prose-invert prose-lg max-w-none"
            >
              <h3 className="text-4xl md:text-5xl font-bold font-display uppercase tracking-tight text-foreground mb-10 leading-tight">
                Design is not just what it looks like. It's how it <span className="text-primary italic font-serif normal-case">feels.</span>
              </h3>
              
              <p className="text-xl text-muted-foreground leading-relaxed mb-6">
                Most digital products are forgettable. They blend into a sea of templates and safe choices. I build for the ones who want to stand out.
              </p>
              
              <p className="text-xl text-muted-foreground leading-relaxed mb-12">
                With a background spanning both meticulous interface design and complex system architecture, I don't just draw pretty pictures. I build production-ready applications that demand attention from the first pixel.
              </p>

              <div className="flex items-center gap-6">
                <img src="https://ui-avatars.com/api/?name=John+Doe&background=ccff00&color=09090b&size=128" alt="Portrait" className="w-16 h-16 rounded-full grayscale hover:grayscale-0 transition-all duration-500" />
                <div>
                  <h4 className="font-bold text-foreground">John Doe</h4>
                  <p className="text-sm text-muted-foreground font-mono">Based in San Francisco, CA</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const skills = [
    "Creative Direction",
    "React / Next.js",
    "Framer Motion",
    "WebGL / Three.js",
    "System Architecture",
    "Typography",
    "Interaction Design"
  ];

  return (
    <section className="py-32 px-6 bg-secondary/30 border-y border-border">
      <div className="max-w-7xl mx-auto overflow-hidden">
        <h2 className="text-sm font-mono text-muted-foreground uppercase tracking-widest mb-16">
          (02) Arsenal
        </h2>
        
        <div className="flex flex-wrap gap-4 md:gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-3xl md:text-6xl font-display font-bold uppercase tracking-tighter text-muted-foreground hover:text-primary transition-colors cursor-default"
            >
              {skill}
              {index < skills.length - 1 && <span className="ml-4 md:ml-8 text-border">/</span>}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "Nebula",
      category: "E-Commerce",
      description: "A dark-mode first luxury fashion platform rethinking the checkout experience with fluid WebGL transitions.",
      image: project1,
      tech: ["React", "Three.js", "Tailwind"]
    },
    {
      title: "Aura",
      category: "Fintech",
      description: "Financial dashboard that strips away the noise. High contrast data visualization with zero latency.",
      image: project2,
      tech: ["Next.js", "Framer Motion", "D3.js"]
    },
    {
      title: "Onyx",
      category: "Web3",
      description: "Decentralized exchange interface built for speed. Cinematic reveals and brutally efficient typography.",
      image: project3,
      tech: ["TypeScript", "Ethers.js", "Radix UI"]
    },
    {
      title: "Void",
      category: "Editorial",
      description: "Digital magazine pushing the boundaries of web typography and scroll-based storytelling.",
      image: project4,
      tech: ["Astro", "GSAP", "CSS Grid"]
    }
  ];

  return (
    <section id="work" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-sm font-mono text-muted-foreground uppercase tracking-widest mb-24">
          (03) Selected Work
        </h2>

        <div className="flex flex-col gap-32">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8 }}
              className={`grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className={`md:col-span-7 ${index % 2 !== 0 ? 'md:order-2' : ''}`}>
                <div className="relative overflow-hidden group">
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="aspect-[4/3] w-full"
                  >
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover filter brightness-75 group-hover:brightness-100 transition-all duration-500"
                    />
                  </motion.div>
                  <div className="absolute inset-0 border border-primary/0 group-hover:border-primary/50 transition-colors duration-500 pointer-events-none mix-blend-overlay" />
                </div>
              </div>

              <div className={`md:col-span-5 flex flex-col items-start ${index % 2 !== 0 ? 'md:order-1' : ''}`}>
                <span className="text-primary font-mono text-xs uppercase tracking-widest mb-4">
                  {project.category}
                </span>
                <h3 className="text-5xl md:text-7xl font-bold font-display uppercase tracking-tighter mb-6 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-3 mb-10">
                  {project.tech.map((t, i) => (
                    <span key={i} className="px-3 py-1 border border-border text-xs font-mono text-muted-foreground uppercase">
                      {t}
                    </span>
                  ))}
                </div>

                <button className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors group">
                  View Case Study
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Experience = () => {
  const roles = [
    { year: "2023 - Present", role: "Design Engineer", company: "Starlight Labs" },
    { year: "2021 - 2023", role: "Senior Frontend Developer", company: "Nexus Agency" },
    { year: "2019 - 2021", role: "UI/UX Designer", company: "Freelance" },
  ];

  return (
    <section className="py-32 px-6 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-sm font-mono text-muted-foreground uppercase tracking-widest mb-16">
          (04) Timeline
        </h2>

        <div className="flex flex-col border-t border-border">
          {roles.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 py-10 border-b border-border hover:bg-background/50 transition-colors group px-4 -mx-4"
            >
              <div className="md:col-span-3 text-muted-foreground font-mono text-sm pt-2">
                {item.year}
              </div>
              <div className="md:col-span-5">
                <h3 className="text-2xl md:text-4xl font-bold font-display uppercase tracking-tight group-hover:text-primary transition-colors">
                  {item.role}
                </h3>
              </div>
              <div className="md:col-span-4 text-right md:pt-2">
                <span className="text-lg text-muted-foreground font-light">
                  {item.company}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const quotes = [
    {
      text: "The rare hybrid who can architect a robust system and simultaneously obsess over the easing curve of a button hover.",
      author: "Sarah J.",
      title: "CTO, Vanguard"
    },
    {
      text: "Working with them feels like cheating. They deliver what agencies promise but rarely execute.",
      author: "Marcus T.",
      title: "Founder, Obelisk"
    },
    {
      text: "Our conversion rate doubled not because of a new feature, but because the interface finally felt trustworthy and premium.",
      author: "Elena R.",
      title: "Director of Product"
    }
  ];

  return (
    <section className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-sm font-mono text-muted-foreground uppercase tracking-widest mb-16">
          (05) Words
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {quotes.map((quote, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="flex flex-col justify-between"
            >
              <div className="text-primary text-6xl font-serif leading-none mb-4">"</div>
              <p className="text-xl md:text-2xl font-light text-foreground leading-snug mb-8">
                {quote.text}
              </p>
              <div>
                <p className="font-bold uppercase tracking-widest text-sm font-mono">{quote.author}</p>
                <p className="text-muted-foreground text-xs font-mono uppercase tracking-widest mt-1">{quote.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section className="py-40 px-6 bg-primary text-primary-foreground selection:bg-background selection:text-foreground">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-9xl font-bold font-display uppercase tracking-tighter mb-12"
        >
          Let's <br/> <span className="italic font-serif normal-case">Talk.</span>
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl max-w-2xl font-medium leading-relaxed mb-16"
        >
          Currently accepting new projects for Q4. If you have an idea that needs brutal execution, send a signal.
        </motion.p>

        <motion.a 
          href="mailto:hello@example.com"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="px-10 py-5 bg-background text-foreground text-sm font-bold uppercase tracking-widest hover:bg-foreground hover:text-background transition-colors duration-300 rounded-none border border-transparent flex items-center gap-3 group"
        >
          <Mail className="w-5 h-5" />
          hello@example.com
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </motion.a>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-border">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
          <span className="font-mono text-sm uppercase tracking-widest text-muted-foreground">
            Available for Work
          </span>
        </div>

        <div className="flex gap-6">
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
            <Github className="w-5 h-5" />
          </a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
            <Twitter className="w-5 h-5" />
          </a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
            <Linkedin className="w-5 h-5" />
          </a>
        </div>

        <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest text-center md:text-right">
          © {new Date().getFullYear()} John Doe. <br className="md:hidden"/> All rights reserved.
        </div>
      </div>
    </footer>
  );
};

function Home() {
  return (
    <div className="min-h-[100dvh] w-full bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-primary-foreground">
      <Grain />
      <Cursor />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={Home} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL?.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
