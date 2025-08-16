import { Badge } from "@/components/ui/badge";

export const Skills = () => {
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

  const SkillCategory = ({ title, skills, gradient }: { 
    title: string; 
    skills: string[]; 
    gradient: string; 
  }) => (
    <div className="group">
      <div className="p-8 rounded-2xl border border-primary/20 gradient-secondary shadow-card hover:shadow-glow transition-all duration-300 hover:scale-105 h-full">
        <div className={`w-12 h-12 rounded-lg ${gradient} mb-6 flex items-center justify-center`}>
          <div className="w-6 h-6 bg-foreground rounded-sm" />
        </div>
        
        <h3 className="text-2xl font-bold mb-6 text-gradient">{title}</h3>
        
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <Badge 
              key={skill} 
              variant="secondary" 
              className="bg-accent/50 hover:bg-primary/20 border border-primary/20 transition-colors duration-200 text-foreground"
            >
              {skill}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <section id="skills" className="py-20 relative">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            My <span className="text-gradient">Skills</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A comprehensive toolkit for building modern, scalable web applications 
            from concept to deployment.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <SkillCategory 
            title="Frontend" 
            skills={frontendSkills} 
            gradient="gradient-primary"
          />
          <SkillCategory 
            title="Backend" 
            skills={backendSkills} 
            gradient="gradient-primary"
          />
          <SkillCategory 
            title="Tools & More" 
            skills={tools} 
            gradient="gradient-primary"
          />
        </div>
      </div>
    </section>
  );
};