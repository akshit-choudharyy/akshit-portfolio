import { Code, Coffee, Lightbulb } from "lucide-react";
import techBg from "@/assets/tech-bg.jpg";

export const About = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Passionate developer with a keen eye for detail and a love for creating 
            innovative solutions that make a difference.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <p className="text-lg leading-relaxed text-muted-foreground">
              I'm a dedicated full stack developer with over a year of experience building 
              modern web applications. My journey started with a curiosity about how websites 
              work, and it has evolved into a passion for creating exceptional digital experiences.
            </p>
            
            <p className="text-lg leading-relaxed text-muted-foreground">
              I specialize in React, Node.js, and modern JavaScript frameworks, always staying 
              up-to-date with the latest technologies and best practices. I believe in writing 
              clean, maintainable code and creating user-centric solutions.
            </p>
            
            <div className="flex flex-wrap gap-4 mt-8">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-accent/50 border border-primary/20">
                <Code className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">Clean Code</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-accent/50 border border-primary/20">
                <Lightbulb className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">Problem Solver</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-accent/50 border border-primary/20">
                <Coffee className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">Coffee Enthusiast</span>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-square rounded-2xl gradient-secondary p-8 shadow-card">
              <div 
                className="w-full h-full rounded-xl bg-accent/20 flex items-center justify-center relative overflow-hidden"
                style={{
                  backgroundImage: `url(${techBg})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                <div className="absolute inset-0 bg-background/80 backdrop-blur-sm"></div>
                <div className="text-center relative z-10">
                  <div className="text-6xl font-bold text-gradient mb-4">1+</div>
                  <div className="text-xl font-semibold mb-2">Years Experience</div>
                  <div className="text-muted-foreground">Building Amazing Things</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};