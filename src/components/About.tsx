import React, { useEffect, useState, useRef } from 'react';
import { Code, Coffee, Lightbulb, Cpu, Zap } from "lucide-react";
import techBg from "@/assets/tech-bg.jpg";

export const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const aboutRef = useRef(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    
    if (aboutRef.current) {
      observer.observe(aboutRef.current);
    }
    
    return () => observer.disconnect();
  }, []);
  
  return (
    <>
      <section id="about" className="py-20 relative bg-gradient-to-b from-slate-900 to-gray-900" ref={aboutRef}>
        <div className="container">
          <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'animate-fade-in' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Me</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Passionate developer with a keen eye for detail and a love for creating 
              innovative solutions that make a difference.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className={`space-y-6 transition-all duration-1000 delay-300 ${isVisible ? 'animate-fade-in' : 'opacity-0 translate-x-[-50px]'}`}>
              <p className="text-lg leading-relaxed text-gray-300">
                I'm a dedicated full stack developer with over a year of experience building 
                modern web applications. My journey started with a curiosity about how websites 
                work, and it has evolved into a passion for creating exceptional digital experiences.
              </p>
              
              <p className="text-lg leading-relaxed text-gray-300">
                I specialize in React, Node.js, and modern JavaScript frameworks, always staying 
                up-to-date with the latest technologies and best practices. I believe in writing 
                clean, maintainable code and creating user-centric solutions.
              </p>
              
              <div className="flex flex-wrap gap-4 mt-8">
                {[
                  { icon: Code, label: "Clean Code", color: "cyan" },
                  { icon: Lightbulb, label: "Problem Solver", color: "yellow" },
                  { icon: Coffee, label: "Coffee Enthusiast", color: "orange" }
                ].map(({ icon: Icon, label, color }, index) => (
                  <div 
                    key={index}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-gray-800 to-gray-700 border border-${color}-400/30 hover:border-${color}-400 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-${color}-400/20 group cursor-pointer`}
                  >
                    <Icon className={`h-5 w-5 text-${color}-400 group-hover:animate-pulse`} />
                    <span className="text-sm font-medium text-gray-300">{label}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className={`relative transition-all duration-1000 delay-500 ${isVisible ? 'animate-fade-in' : 'opacity-0 translate-x-[50px]'}`}>
              <div className="relative p-8 rounded-2xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-500 group">
                {/* Floating Tech Icons */}
                <div className="absolute -top-4 -left-4 w-8 h-8 bg-cyan-500/20 rounded-lg flex items-center justify-center animate-float">
                  <Cpu className="w-4 h-4 text-cyan-400" />
                </div>
                <div className="absolute -top-2 -right-6 w-6 h-6 bg-purple-500/20 rounded-full flex items-center justify-center animate-bounce delay-1000">
                  <Zap className="w-3 h-3 text-purple-400" />
                </div>
                
                <div 
                  className="w-full h-full rounded-xl bg-accent/20 flex items-center justify-center relative overflow-hidden aspect-square"
                  style={{
                    backgroundImage: `url(${techBg})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                >
                  <div className="absolute inset-0 bg-gray-900/80 backdrop-blur-sm group-hover:bg-gray-900/60 transition-all duration-500"></div>
                  <div className="text-center relative z-10 group-hover:scale-105 transition-transform duration-300">
                    <div className="text-6xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4 animate-pulse">
                      1+
                    </div>
                    <div className="text-xl font-semibold mb-2 text-gray-200">Years Experience</div>
                    <div className="text-gray-400">Building Amazing Things</div>
                  </div>
                </div>
                
                {/* Animated Border */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500/0 via-purple-500/50 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-gradient" />
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <style >{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-fade-in { animation: fade-in 0.6s ease-out forwards; }
        .animate-gradient { animation: gradient 3s ease infinite; background-size: 400% 400%; }
      `}</style>
    </>
  );
};