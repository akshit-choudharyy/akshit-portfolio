import React, { useEffect, useState, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Mail, Terminal } from "lucide-react";

// Floating Particles Component
const FloatingParticles = () => {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const particles = [];
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Create particles
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.2
      });
    }
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(particle => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        
        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;
        
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(59, 130, 246, ${particle.opacity})`;
        ctx.fill();
      });
      
      requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);
  
  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />;
};

// Matrix Rain Effect
const MatrixRain = () => {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const matrix = "ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*()*&^%+-/~{[|`]}";
    const matrixArray = matrix.split("");
    
    let font_size = 10;
    let columns = 0;
    let drops = [];
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      columns = canvas.width / font_size;
      drops = Array(Math.floor(columns)).fill(1);
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.fillStyle = '#0ff';
      ctx.font = font_size + 'px arial';
      
      for (let i = 0; i < drops.length; i++) {
        const text = matrixArray[Math.floor(Math.random() * matrixArray.length)];
        ctx.fillStyle = `rgba(0, 255, 255, ${Math.random() * 0.5 + 0.1})`;
        ctx.fillText(text, i * font_size, drops[i] * font_size);
        
        if (drops[i] * font_size > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };
    
    const interval = setInterval(draw, 35);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);
  
  return <canvas ref={canvasRef} className="absolute inset-0 opacity-20 pointer-events-none" />;
};

// Glitch Text Component
const GlitchText = ({ children, className = "" }) => {
  const [glitch, setGlitch] = useState(false);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 150);
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div className={`relative ${className}`}>
      <div className={`${glitch ? 'animate-glitch' : ''}`}>
        {children}
      </div>
      {glitch && (
        <>
          <div className="absolute top-0 left-0 animate-glitch-1 text-red-500 opacity-80">
            {children}
          </div>
          <div className="absolute top-0 left-0 animate-glitch-2 text-blue-500 opacity-80">
            {children}
          </div>
        </>
      )}
    </div>
  );
};

// Typing Effect Component
const TypingEffect = ({ text, speed = 100 }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  
  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, speed);
      
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text, speed]);
  
  return (
    <span>
      {displayedText}
      <span className="animate-pulse">|</span>
    </span>
  );
};

export const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800">
        {/* Animated Background Elements */}
        <FloatingParticles />
        <MatrixRain />
        
        {/* Interactive Cursor Light */}
        <div 
          className="fixed w-96 h-96 rounded-full bg-blue-500/10 blur-3xl pointer-events-none transition-all duration-300 ease-out z-10"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
          }}
        />
        
        {/* Geometric Shapes */}
        <div className="absolute top-20 left-20 w-20 h-20 border border-cyan-500/30 rotate-45 animate-spin-slow" />
        <div className="absolute bottom-20 right-20 w-16 h-16 border-2 border-purple-500/40 animate-bounce" />
        <div className="absolute top-1/4 right-1/4 w-24 h-24 border border-pink-500/20 rounded-full animate-pulse" />
        
        {/* Content */}
        <div className="container relative z-20 text-center">
          <div className="animate-fade-in">
            <div className="mb-8">
              <Terminal className="w-16 h-16 mx-auto mb-4 text-cyan-400 animate-bounce" />
            </div>
            
            <GlitchText className="text-5xl md:text-7xl font-bold mb-6">
              <span className="block">Hi, I'm</span>
              <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient">
                Akshit Choudhary
              </span>
            </GlitchText>
            
            <div className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              <TypingEffect 
                text="Full Stack Developer crafting beautiful, functional web experiences with 1+ years of passion-driven development"
                speed={50}
              />
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button 
                size="lg" 
                className="relative bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 transform hover:scale-110 transition-all duration-300 shadow-2xl hover:shadow-cyan-500/50 group overflow-hidden"
                onClick={() => scrollToSection('contact')}
              >
                <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                <Mail className="mr-2 h-5 w-5 relative z-10" />
                <span className="relative z-10">Get In Touch</span>
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                className="border-2 border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/10 hover:border-cyan-400 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-cyan-400/20"
                onClick={() => scrollToSection('skills')}
              >
                View My Work
                <ArrowDown className="ml-2 h-5 w-5 animate-bounce" />
              </Button>
            </div>
            
            {/* Enhanced Social Links */}
            <div className="flex justify-center gap-6">
              {[
                { icon: Github, href: "https://github.com", color: "hover:text-white hover:shadow-white/20" },
                { icon: Linkedin, href: "https://linkedin.com", color: "hover:text-blue-400 hover:shadow-blue-400/20" },
                { icon: Mail, href: "mailto:akshit@example.com", color: "hover:text-red-400 hover:shadow-red-400/20" }
              ].map(({ icon: Icon, href, color }, index) => (
                <a 
                  key={index}
                  href={href}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={`relative p-4 rounded-full border-2 border-gray-600 bg-gray-900/50 backdrop-blur-sm hover:border-transparent transition-all duration-300 hover:scale-125 hover:rotate-12 group ${color}`}
                >
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500/0 to-purple-500/0 group-hover:from-cyan-500/20 group-hover:to-purple-500/20 transition-all duration-300" />
                  <Icon className="h-6 w-6 relative z-10" />
                </a>
              ))}
            </div>
          </div>
        </div>
        
        {/* Enhanced Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
          <div className="flex flex-col items-center animate-bounce">
            <div className="w-6 h-10 border-2 border-cyan-400 rounded-full p-1">
              <div className="w-1 h-3 bg-cyan-400 rounded-full animate-scroll" />
            </div>
            <ArrowDown className="h-4 w-4 text-cyan-400 mt-2" />
          </div>
        </div>
      </section>
      
      {/* Custom Styles */}
      <style>{`
        @keyframes glitch {
          0% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(-2px, -2px); }
          60% { transform: translate(2px, 2px); }
          80% { transform: translate(2px, -2px); }
          100% { transform: translate(0); }
        }
        @keyframes glitch-1 {
          0% { clip-path: inset(40% 0 61% 0); }
          20% { clip-path: inset(92% 0 1% 0); }
          40% { clip-path: inset(43% 0 1% 0); }
          60% { clip-path: inset(25% 0 58% 0); }
          80% { clip-path: inset(54% 0 7% 0); }
          100% { clip-path: inset(58% 0 43% 0); }
        }
        @keyframes glitch-2 {
          0% { clip-path: inset(25% 0 58% 0); }
          20% { clip-path: inset(54% 0 7% 0); }
          40% { clip-path: inset(58% 0 43% 0); }
          60% { clip-path: inset(40% 0 61% 0); }
          80% { clip-path: inset(92% 0 1% 0); }
          100% { clip-path: inset(43% 0 1% 0); }
        }
        @keyframes scroll {
          0% { transform: translateY(-100%); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(300%); opacity: 0; }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-glitch { animation: glitch 0.3s; }
        .animate-glitch-1 { animation: glitch-1 0.3s; }
        .animate-glitch-2 { animation: glitch-2 0.3s; }
        .animate-scroll { animation: scroll 2s infinite; }
        .animate-spin-slow { animation: spin-slow 8s linear infinite; }
        .animate-gradient { animation: gradient 3s ease infinite; background-size: 400% 400%; }
        .animate-fade-in { animation: fade-in 0.6s ease-out forwards; }
      `}</style>
    </>
  );
};