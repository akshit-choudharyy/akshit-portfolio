import React, { useState, useEffect, useRef } from "react";
import { Code2, Server, Wrench, Sparkles } from "lucide-react";

export const Skills = () => {
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const sectionRef = useRef(null);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.skill-item');
    elements?.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const frontendSkills = [
    "React.js", "TypeScript", "JavaScript", "HTML5", "CSS3", 
    "Tailwind CSS", "Shadcn", "Material UI", "DaisyUI", "MagicUI"
  ];
  
  const backendSkills = [
    "Node.js", "Express.js", "MongoDB", "PostgreSQL", "MySQL", 
    "REST APIs", "WebSocket", "JWT", "bcrypt"
  ];
  
  const tools = [
    "Git", "GitHub", "VS Code", "Docker", "Jenkins", 
    "Vercel", "Netlify", "Cloudinary", "Razorpay", "Stripe"
  ];

  const SkillCategory = ({ title, skills, gradient, icon, index }) => (
    <div 
      className="group skill-item opacity-0 translate-y-8"
      style={{ animationDelay: `${index * 0.2}s` }}
      onMouseEnter={() => setHoveredCategory(index)}
      onMouseLeave={() => setHoveredCategory(null)}
    >
      <div className="relative p-8 rounded-2xl border border-primary/20 bg-gradient-to-br from-background/80 to-secondary/30 backdrop-blur-sm shadow-lg hover:shadow-xl hover:shadow-primary/10 transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1 h-full overflow-hidden">
        
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Floating particles effect */}
        {hoveredCategory === index && (
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-primary/30 rounded-full animate-float-up"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${i * 0.2}s`
                }}
              />
            ))}
          </div>
        )}
        
        <div className="relative z-10">
          {/* Icon and title */}
          <div className="flex items-center gap-4 mb-6">
            <div className={`w-12 h-12 rounded-lg ${gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
              {icon}
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gradient group-hover:scale-105 transition-transform duration-300">{title}</h3>
              <div className="w-0 group-hover:w-full h-0.5 bg-gradient-to-r from-primary to-transparent transition-all duration-500 mt-1" />
            </div>
          </div>
          
          {/* Skills badges */}
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, skillIndex) => (
              <span
                key={skill}
                className="inline-block px-3 py-1.5 text-sm font-medium rounded-full bg-accent/50 hover:bg-primary/20 border border-primary/20 text-foreground transition-all duration-300 hover:scale-105 hover:shadow-md cursor-default skill-badge"
                style={{ animationDelay: `${skillIndex * 0.1}s` }}
                onMouseEnter={() => setHoveredSkill(skill)}
                onMouseLeave={() => setHoveredSkill(null)}
              >
                {skill}
                {hoveredSkill === skill && (
                  <Sparkles className="inline ml-1 w-3 h-3 animate-pulse" />
                )}
              </span>
            ))}
          </div>
        </div>

        {/* Subtle border glow effect */}
        <div className="absolute inset-0 rounded-2xl border-2 border-primary/0 group-hover:border-primary/20 transition-all duration-500 pointer-events-none" />
      </div>
    </div>
  );

  return (
    <div className="relative">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <section ref={sectionRef} id="skills" className="py-20 relative">
        <div className="container mx-auto px-6">
          {/* Section header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6 skill-item opacity-0 translate-y-4">
              <Code2 className="w-4 h-4 text-primary animate-pulse" />
              <span className="text-sm font-medium text-primary">Technical Expertise</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6 skill-item opacity-0 translate-y-4">
              My <span className="text-gradient">Skills</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto skill-item opacity-0 translate-y-4">
              A comprehensive toolkit for building modern, scalable web applications 
              from concept to deployment.
            </p>
          </div>
          
          {/* Skills grid */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <SkillCategory 
              title="Frontend" 
              skills={frontendSkills} 
              gradient="bg-gradient-to-br from-blue-500/20 to-cyan-500/20"
              icon={<Code2 className="w-6 h-6 text-blue-600" />}
              index={0}
            />
            <SkillCategory 
              title="Backend" 
              skills={backendSkills} 
              gradient="bg-gradient-to-br from-green-500/20 to-emerald-500/20"
              icon={<Server className="w-6 h-6 text-green-600" />}
              index={1}
            />
            <SkillCategory 
              title="Tools & More" 
              skills={tools} 
              gradient="bg-gradient-to-br from-purple-500/20 to-pink-500/20"
              icon={<Wrench className="w-6 h-6 text-purple-600" />}
              index={2}
            />
          </div>

          {/* Bottom decoration */}
          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-4 px-6 py-3 rounded-xl bg-gradient-to-r from-primary/10 via-secondary/20 to-primary/10 border border-primary/20">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm text-muted-foreground font-medium">Always learning & evolving</span>
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" style={{ animationDelay: '0.5s' }} />
            </div>
          </div>
        </div>
      </section>

      <style >{`
        .text-gradient {
          background: linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--primary)) 50%, hsl(var(--foreground)) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        @keyframes float-up {
          0% {
            opacity: 1;
            transform: translateY(0px);
          }
          100% {
            opacity: 0;
            transform: translateY(-100px);
          }
        }

        .animate-float-up {
          animation: float-up 3s ease-out infinite;
        }

        .animate-in {
          opacity: 1 !important;
          transform: translateY(0) !important;
          transition: all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .skill-badge {
          opacity: 0;
          transform: translateY(10px);
          animation: slideInUp 0.6s ease-out forwards;
        }

        @keyframes slideInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Hover effects for badges */
        .skill-badge:hover {
          background: linear-gradient(135deg, hsl(var(--primary))/20 0%, hsl(var(--primary))/10 100%);
          border-color: hsl(var(--primary))/40;
          box-shadow: 0 4px 12px hsl(var(--primary))/20;
        }
      `}</style>
    </div>
  );
};